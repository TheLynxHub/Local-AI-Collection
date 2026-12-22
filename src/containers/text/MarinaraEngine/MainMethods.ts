import {exec} from 'node:child_process';
import path from 'node:path';
import {promisify} from 'node:util';

import fs from 'graceful-fs';

import {CardMainMethodsInitial, ChosenArgument, MainModuleUtils} from '../../../../../src/common/types/plugins/modules';
import {MARINARA_ENGINE_ID} from '../../../constants';
import {isWin} from '../../../utils/crossUtils';
import {
  checkWhich,
  ensureScriptExecutable,
  initBatchFile,
  isGitTypeInstalled,
  utilRunCommands,
} from '../../../utils/mainUtils';
import {
  MARINARA_REPO_URL,
  mergeEnvContent,
  NodeCheckResult,
  parseArgsToFiles,
  parseFilesToArgs,
} from './RendererMethods';

const execAsync = promisify(exec);

const BAT_FILE_NAME = isWin ? 'lynx-user.bat' : 'lynx-user.sh';
const ENV_FILE_NAME = '.env';
const DEFAULT_BATCH_DATA = isWin
  ? '@echo off\n\nset AUTO_OPEN_BROWSER=false\ncall start.bat --skip-update'
  : '#!/bin/bash\n\nexport AUTO_OPEN_BROWSER="false"\nbash ./start.sh --skip-update';

async function checkNodeVersion(): Promise<NodeCheckResult> {
  try {
    const {stdout} = await execAsync('node -v');
    const version = stdout.trim();
    const match = version.match(/^v?(\d+)/);
    return {installed: true, major: match ? parseInt(match[1], 10) : 0, version};
  } catch {
    return {installed: false, major: 0, version: ''};
  }
}

async function getPnpmRunner(): Promise<'corepack' | 'pnpm' | 'npx'> {
  if (await checkWhich('corepack')) return 'corepack';
  if (await checkWhich('pnpm')) return 'pnpm';
  return 'npx';
}

async function getRunCommands(dir?: string): Promise<string | string[]> {
  return await utilRunCommands(BAT_FILE_NAME, dir, DEFAULT_BATCH_DATA);
}

async function saveArgs(args: ChosenArgument[], dir?: string) {
  if (!dir) return;

  const {commands} = parseArgsToFiles(args);
  const batPath = path.join(dir, BAT_FILE_NAME);
  const envPath = path.join(dir, ENV_FILE_NAME);

  let existingEnv = '';
  try {
    existingEnv = await fs.promises.readFile(envPath, 'utf-8');
  } catch {
    // .env may not exist yet
  }

  const mergedEnv = mergeEnvContent(existingEnv, args);

  await fs.promises.writeFile(batPath, commands);
  if (existingEnv || mergedEnv) {
    await fs.promises.writeFile(envPath, mergedEnv);
  }

  if (!isWin) {
    await ensureScriptExecutable(batPath);
  }
}

async function readArgs(dir?: string) {
  if (!dir) return [];
  const batPath = path.join(dir, BAT_FILE_NAME);
  const envPath = path.join(dir, ENV_FILE_NAME);

  await initBatchFile(batPath, DEFAULT_BATCH_DATA);

  if (!isWin) {
    await ensureScriptExecutable(batPath);
  }

  const batData = await fs.promises.readFile(batPath, 'utf-8');
  let envData = '';
  try {
    envData = await fs.promises.readFile(envPath, 'utf-8');
  } catch {
    // .env may not exist yet
  }

  return parseFilesToArgs(batData, envData);
}

function mainIpc(utils: MainModuleUtils) {
  utils.ipc.handle('is_marinara_nodejs_ready', () => checkNodeVersion());
  utils.ipc.handle('get_marinara_pnpm_runner', () => getPnpmRunner());
}

async function updateAvailable(utils: MainModuleUtils, dir?: string) {
  if (!dir) return false;
  return await utils.isPullAvailable(dir);
}

const MarinaraEngine_MM: CardMainMethodsInitial = utils => {
  const installDir = utils.getInstallDir(MARINARA_ENGINE_ID);

  return {
    getRunCommands: () => getRunCommands(installDir),
    readArgs: () => readArgs(installDir),
    saveArgs: args => saveArgs(args, installDir),
    mainIpc: () => mainIpc(utils),
    updateAvailable: () => updateAvailable(utils, installDir),
    isInstalled: () =>
      isGitTypeInstalled(installDir, MARINARA_REPO_URL, ['package.json', isWin ? 'start.bat' : 'start.sh']),
  };
};

export default MarinaraEngine_MM;
