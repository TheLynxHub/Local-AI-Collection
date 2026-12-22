import {isEmpty} from 'lodash-es';

import {
  CardInfoApi,
  CardInfoCallback,
  CardRendererMethods,
  ChosenArgument,
  InstallationStepper,
  ParsedPreview,
} from '../../../../../src/common/types/plugins/modules';
import {isWin, parseCustomArg} from '../../../utils/crossUtils';
import {
  CardInfo,
  catchAddress,
  getArgumentByName,
  isMultiFilePreviewSupported,
  isValidArg,
} from '../../../utils/rendererUtils';
import marinaraEngineArguments from './Arguments';

export const MARINARA_REPO_URL = 'https://github.com/Pasta-Devs/Marinara-Engine';
const SHELL_COMMAND = isWin ? 'call start.bat' : 'bash ./start.sh';
const SHELL_LINE_REGEX = isWin ? /^call\s+start\.bat\b/i : /^bash\s+\.\/start\.sh\b/i;

export type NodeCheckResult = {installed: boolean; major: number; version: string};

const KNOWN_ENV_KEYS = new Set<string>(
  marinaraEngineArguments.flatMap(group =>
    'sections' in group ? group.sections.flatMap(section => section.items.map(item => item.name)) : [],
  ),
);

function isEnvArg(name: string): boolean | undefined {
  if (isEmpty(name)) return undefined;
  if (KNOWN_ENV_KEYS.has(name)) return true;
  if (isValidArg(name, marinaraEngineArguments)) return false;
  return undefined;
}

function formatEnvValue(value: string): string {
  if (/[\s#"']/.test(value)) {
    return `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
  }
  return value;
}

function unquoteEnvValue(value: string): string {
  const trimmed = value.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  }
  return trimmed;
}

function buildEnvEntries(args: ChosenArgument[]): {entries: [string, string][]; hasAutoOpen: boolean} {
  const entries: [string, string][] = [];
  let hasAutoOpen = false;

  for (const arg of args) {
    if (arg.custom || isEnvArg(arg.name) !== true) continue;
    const val = String(arg.value ?? '').trim();
    if (!val) continue;
    if (arg.name === 'AUTO_OPEN_BROWSER') hasAutoOpen = true;
    entries.push([arg.name, val]);
  }

  return {entries, hasAutoOpen};
}

export function parseArgsToFiles(args: ChosenArgument[]): {commands: string; configs: string} {
  let commandArgs = '';
  let lines = '';

  for (const arg of args) {
    if (arg.custom) {
      const result = parseCustomArg(arg);
      if (!result) continue;
      if (result.line) lines += `${result.line}\n`;
      if (result.commandArg) commandArgs += `${result.commandArg} `;
    } else if (isEnvArg(arg.name) === false) {
      const def = getArgumentByName(arg.name, marinaraEngineArguments);
      if (def?.type === 'CheckBox') {
        commandArgs += `${arg.name} `;
      } else if (def?.type === 'File' || def?.type === 'Directory') {
        commandArgs += `${arg.name} "${arg.value}" `;
      } else {
        commandArgs += `${arg.name} ${arg.value} `;
      }
    }
  }

  const {entries, hasAutoOpen} = buildEnvEntries(args);

  let commands = isWin ? '@echo off\n\n' : '#!/bin/bash\n\n';
  if (lines) commands += `${lines}\n`;
  if (!hasAutoOpen) {
    commands += isWin ? 'set AUTO_OPEN_BROWSER=false\n' : 'export AUTO_OPEN_BROWSER="false"\n';
  }
  commands += isEmpty(commandArgs) ? SHELL_COMMAND : `${SHELL_COMMAND} ${commandArgs.trim()}`;

  const configs = isEmpty(entries)
    ? '# No LynxHub-managed .env options selected.'
    : entries.map(([key, val]) => `${key}=${formatEnvValue(val)}`).join('\n');

  return {commands, configs};
}

/**
 * Merges LynxHub-managed .env arguments into an existing .env file so unrelated
 * secrets and comments (e.g. ENCRYPTION_KEY, ADMIN_SECRET) are preserved.
 */
export function mergeEnvContent(existing: string, args: ChosenArgument[]): string {
  const keptLines = existing
    ? existing.split(/\r?\n/).filter(line => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) return true;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx === -1) return true;
        const key = trimmed.slice(0, eqIdx).trim();
        return !KNOWN_ENV_KEYS.has(key);
      })
    : [];

  while (keptLines.length > 0 && keptLines[keptLines.length - 1].trim() === '') {
    keptLines.pop();
  }

  const {entries} = buildEnvEntries(args);
  const managedLines = entries.map(([key, val]) => `${key}=${formatEnvValue(val)}`);

  if (keptLines.length === 0) return managedLines.join('\n');
  if (managedLines.length === 0) return keptLines.join('\n');
  return `${keptLines.join('\n')}\n\n${managedLines.join('\n')}\n`;
}

export function parseArgsToString(args: ChosenArgument[]): ParsedPreview {
  const {commands, configs} = parseArgsToFiles(args);

  const commandTitle = `Script File Preview (${isWin ? '.bat' : '.sh'})`;
  const configTitle = 'Environment File Preview (.env)';

  if (isMultiFilePreviewSupported) {
    return [
      {title: commandTitle, data: commands},
      {title: configTitle, data: configs},
    ];
  }

  return (
    `-------------${commandTitle}-------------\n\n${commands}\n\n` +
    `-------------${configTitle}-------------\n\n${configs}`
  );
}

export function parseFilesToArgs(commands: string, envContent: string): ChosenArgument[] {
  const result: ChosenArgument[] = [];

  if (!isEmpty(commands)) {
    for (const rawLine of commands.split(/\r?\n/)) {
      const line = rawLine.trim();
      const match = line.match(SHELL_LINE_REGEX);
      if (!match) continue;

      const clArgs = line.slice(match[0].length).trim();
      if (!clArgs) continue;

      for (const chunk of clArgs.split('--').filter(Boolean)) {
        const [flag, ...rest] = chunk.trim().split(/\s+/);
        const name = `--${flag}`;
        if (!isValidArg(name, marinaraEngineArguments)) continue;
        const isCheckBox = getArgumentByName(name, marinaraEngineArguments)?.type === 'CheckBox';
        result.push({name, value: isCheckBox ? '' : rest.join(' ').replace(/"/g, '')});
      }
    }
  }

  if (!isEmpty(envContent)) {
    for (const rawLine of envContent.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const eqIdx = line.indexOf('=');
      if (eqIdx === -1) continue;
      const key = line.slice(0, eqIdx).trim();
      if (!KNOWN_ENV_KEYS.has(key)) continue;
      const value = unquoteEnvValue(line.slice(eqIdx + 1));
      if (!value) continue;
      result.push({name: key, value});
    }
  }

  return result;
}

export function parseStringToArgs(args: string): ChosenArgument[] {
  return parseFilesToArgs(args, args);
}

function getPnpmCommandPrefix(runner: 'corepack' | 'pnpm' | 'npx'): string {
  const flags = '--config.trustPolicy=off --config.confirmModulesPurge=false';
  if (runner === 'corepack') return `corepack pnpm ${flags}`;
  if (runner === 'pnpm') return `pnpm ${flags}`;
  return `npx --yes pnpm@12 ${flags}`;
}

function startInstall(stepper: InstallationStepper) {
  stepper.initialSteps(['Start', 'Check Node.js', 'Marinara Engine', 'Setup', 'Done!']);

  stepper.starterStep().then(({targetDirectory, chosen}) => {
    if (chosen === 'install') {
      stepper.nextStep().then(() => {
        stepper.progressBar(true, 'Checking Node.js 24+ availability...');
        stepper.ipc.invoke('is_marinara_nodejs_ready').then((node: NodeCheckResult) => {
          if (!node?.installed) {
            stepper.showFinalStep(
              'error',
              'Node.js is not installed!',
              'Marinara Engine requires Node.js 24 LTS or newer. Please install it from https://nodejs.org' +
                ' and try again.',
            );
            return;
          }
          if (node.major < 24) {
            stepper.showFinalStep(
              'error',
              `Node.js ${node.version} is too old!`,
              'Marinara Engine requires Node.js 24 LTS or newer. Please upgrade Node.js from https://nodejs.org' +
                ' and try again.',
            );
            return;
          }

          stepper.nextStep().then(() => {
            stepper.cloneRepository(MARINARA_REPO_URL).then(dir => {
              stepper.nextStep().then(() => {
                stepper.ipc.invoke('get_marinara_pnpm_runner').then((runner: 'corepack' | 'pnpm' | 'npx') => {
                  const pnpmCmd = getPnpmCommandPrefix(runner);
                  stepper
                    .executeTerminalCommands(
                      [`${pnpmCmd} install --frozen-lockfile --prefer-offline`, `${pnpmCmd} build`],
                      dir,
                    )
                    .then(() => {
                      stepper.setInstalled(dir);
                      stepper.showFinalStep(
                        'success',
                        'Marinara Engine installation complete!',
                        'Marinara Engine is installed and built. You can now launch it directly in LynxHub.',
                      );
                    });
                });
              });
            });
          });
        });
      });
    } else if (targetDirectory) {
      const title = 'Marinara Engine';
      stepper.utils.validateGitRepository(targetDirectory, MARINARA_REPO_URL).then(isValid => {
        if (isValid) {
          stepper.setInstalled(targetDirectory);
          stepper.showFinalStep(
            'success',
            `${title} located successfully!`,
            `Pre-installed ${title} detected. Installation skipped as your existing setup is ready to use.`,
          );
          return;
        }
        stepper.utils.verifyFilesExist(targetDirectory, ['package.json', isWin ? 'start.bat' : 'start.sh']).then(ok => {
          if (ok) {
            stepper.setInstalled(targetDirectory);
            stepper.showFinalStep(
              'success',
              `${title} located successfully!`,
              `Detected a manual installation of ${title}. Note: Because this is not a Git repository,` +
                ' automatic updates and certain version-dependent features may not work as expected.',
            );
          } else {
            stepper.showFinalStep(
              'error',
              `Unable to locate ${title}!`,
              `Please ensure you have selected the correct folder containing the ${title} repository.`,
            );
          }
        });
      });
    }
  });
}

function startUpdate(stepper: InstallationStepper, dir?: string) {
  stepper.initialSteps(['Updating', 'Completed']);
  stepper.ipc.invoke('get_marinara_pnpm_runner').then((runner: 'corepack' | 'pnpm' | 'npx') => {
    const pnpmCmd = getPnpmCommandPrefix(runner);
    stepper
      .executeTerminalCommands(
        ['git pull', `${pnpmCmd} install --frozen-lockfile --prefer-offline`, `${pnpmCmd} build`],
        dir,
      )
      .then(() => {
        stepper.setUpdated();
        stepper.showFinalStep(
          'success',
          'Marinara Engine Updated Successfully!',
          'Marinara Engine has been updated and rebuilt.',
        );
      });
  });
}

async function cardInfo(api: CardInfoApi, callback: CardInfoCallback) {
  return CardInfo(MARINARA_REPO_URL, undefined, api, callback);
}

const MARINARA_ENGINE_RM: CardRendererMethods = {
  catchAddress,
  parseArgsToString,
  parseStringToArgs,
  cardInfo,
  manager: {startInstall, updater: {updateType: 'stepper', startUpdate}},
};

export default MARINARA_ENGINE_RM;
