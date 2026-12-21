import {isEmpty} from 'lodash-es';

import {
  ArgType,
  CardInfoApi,
  CardInfoCallback,
  CardRendererMethods,
  ChosenArgument,
  InstallationStepper,
  UserInputResult,
} from '../../../../../src/common/types/plugins/modules';
import {getPythonCommandByOs, isLinux, isMac, isWin, parseCustomArg} from '../../../utils/crossUtils';
import {CardInfo, catchAddress, getArgumentType, isValidArg, removeEscapes} from '../../../utils/rendererUtils';
import comfyArguments from './Arguments';
import {
  AMD_ROCM10_TARGETS,
  buildDependencyCommands,
  buildPostInstallArgs,
  buildPyTorchCommand,
  ComfyInstallChoices,
  COMFYUI_URL,
  getPyTorchBackendsForPlatform,
  getStarterAlerts,
  LINUX_ROCM_HSA_OVERRIDES,
  OsPlatform,
  resolveAmdRocm10Extra,
  resolveBackendId,
  resolveLinuxHsaOverride,
} from './installerConfig';

function getCurrentPlatform(): OsPlatform {
  if (isMac) return 'mac';
  if (isLinux) return 'linux';
  return 'win';
}

function getInputValue<T extends string | boolean>(results: UserInputResult[], id: string, fallback: T): T {
  const match = results.find(item => item.id === id);
  return match !== undefined ? (match.result as T) : fallback;
}

function isEnvironmentVariable(name: string): boolean {
  for (const arg of comfyArguments) {
    if (arg.category === 'Environment Variables') {
      if ('items' in arg) {
        return arg.items.some(item => item.name === name);
      }
    }
  }
  return false;
}

export function parseArgsToString(args: ChosenArgument[]): string {
  let result: string = isWin ? '@echo off\n\n' : '#!/bin/bash\n\n';
  let argResult: string = '';
  let lines: string = '';

  args.forEach(arg => {
    if (arg.custom) {
      const result = parseCustomArg(arg);
      if (!result) return;

      if (result.line) lines += result.line + '\n';
      if (result.commandArg) argResult += result.commandArg + ' ';
    } else {
      if (isEnvironmentVariable(arg.name)) {
        // Handle environment variables
        if (getArgumentType(arg.name, comfyArguments) === 'CheckBox') {
          lines += isWin ? `set ${arg.name}=true\n` : `export ${arg.name}="true"\n`;
        } else {
          lines += isWin ? `set ${arg.name}=${arg.value}\n` : `export ${arg.name}="${arg.value}"\n`;
        }
      } else {
        // Handle command line arguments
        const argType = getArgumentType(arg.name, comfyArguments);
        if (argType === 'CheckBox') {
          argResult += `${arg.name} `;
        } else if (argType === 'File' || argType === 'Directory') {
          argResult += `${arg.name} "${arg.value}" `;
        } else {
          argResult += `${arg.name} ${arg.value} `;
        }
      }
    }
  });

  if (lines) result += lines + '\n';

  const pythonCommand = getPythonCommandByOs().python;
  result += isEmpty(argResult) ? `${pythonCommand} main.py` : `${pythonCommand} main.py ${argResult}`;

  return result;
}

export function parseStringToArgs(args: string): ChosenArgument[] {
  const argResult: ChosenArgument[] = [];
  const lines: string[] = args.split('\n');

  lines.forEach((line: string): void => {
    // Skip comments
    if (line.startsWith('#')) {
      return;
    }

    // Check for environment variables (export on Linux, set on Windows)
    if (line.startsWith('export ') || line.startsWith('set ')) {
      const prefix = line.startsWith('export ') ? 'export ' : 'set ';
      const [rawName, ...rawValueParts] = line.replace(prefix, '').split('=');
      const name = removeEscapes((rawName || '').trim());
      let value = removeEscapes(rawValueParts.join('=').trim());
      if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
        value = value.slice(1, -1);
      }

      if (isValidArg(name, comfyArguments) && isEnvironmentVariable(name)) {
        argResult.push({name, value});
      }
      return;
    }

    const pythonCommand = getPythonCommandByOs().python;
    // Check for command line arguments
    if (!line.startsWith(`${pythonCommand} main.py`)) return;

    // Extract the command line arguments and clear falsy values
    const clArgs: string = line.split(`${pythonCommand} main.py `)[1];

    if (!clArgs) return;

    const args: string[] = clArgs.split('--').filter(Boolean);

    // Map each argument to an object with id and value
    const result: ArgType[] = args.map((arg: string): ArgType => {
      const [id, ...value] = arg.trim().split(' ');
      return {
        name: `--${id}`,
        value: value.join(' ').replace(/"/g, ''),
      };
    });

    // Process each argument
    result.forEach((value: ArgType): void => {
      // Check if the argument exists or valid
      if (isValidArg(value.name, comfyArguments)) {
        if (getArgumentType(value.name, comfyArguments) === 'CheckBox') {
          argResult.push({name: value.name, value: ''});
        } else {
          argResult.push({name: value.name, value: value.value});
        }
      }
    });
  });

  return argResult;
}

async function runInstallFlow(stepper: InstallationStepper): Promise<void> {
  const platform = getCurrentPlatform();
  const {pip: pipCmd} = getPythonCommandByOs();
  const backendOptions = getPyTorchBackendsForPlatform(platform);

  stepper.initialSteps([
    {title: 'ComfyUI', alerts: getStarterAlerts(platform)},
    'Clone',
    'Configure',
    'Install PyTorch',
    'Dependencies',
    'Finish',
  ]);

  const {targetDirectory, chosen} = await stepper.starterStep();

  if (chosen === 'install') {
    await stepper.nextStep();
    const dir = await stepper.cloneRepository(COMFYUI_URL);

    await stepper.nextStep();
    const baseResults = await stepper.collectUserInput(
      [
        {
          id: 'pytorch_backend',
          type: 'select',
          label: 'PyTorch Hardware Backend',
          selectOptions: backendOptions.map(option => option.label),
          defaultValue: backendOptions[0].label,
          isRequired: true,
        },
        {
          id: 'install_manager',
          type: 'checkbox',
          label: 'Install & Enable ComfyUI-Manager (--enable-manager)',
          defaultValue: true,
        },
        {
          id: 'enable_auto_preview',
          type: 'checkbox',
          label: 'Enable Sampler Previews (--preview-method auto)',
          defaultValue: false,
        },
      ],
      'Configure ComfyUI Installation',
    );

    const selectedBackendLabel = getInputValue<string>(baseResults, 'pytorch_backend', backendOptions[0].label);
    const backendId = resolveBackendId(selectedBackendLabel, platform);
    const installManager = getInputValue<boolean>(baseResults, 'install_manager', true);
    const enableAutoPreview = getInputValue<boolean>(baseResults, 'enable_auto_preview', false);

    let amdRocm10Extra: string | undefined;
    let linuxHsaOverride: string | undefined;
    let enableTunableOp = false;

    if (backendId === 'amd-win-rocm10') {
      const amdResults = await stepper.collectUserInput(
        [
          {
            id: 'amd_rocm10_target',
            type: 'select',
            label: 'AMD GPU Target (ROCm 10.0 device extra)',
            selectOptions: AMD_ROCM10_TARGETS.map(target => target.label),
            defaultValue: AMD_ROCM10_TARGETS[0].label,
            isRequired: true,
          },
          {
            id: 'amd_tunableop',
            type: 'checkbox',
            label: 'Enable PYTORCH_TUNABLEOP_ENABLED=1 (faster after slow first run)',
            defaultValue: false,
          },
        ],
        'AMD ROCm 10.0 — Select GPU Target',
      );

      const selectedTargetLabel = getInputValue<string>(amdResults, 'amd_rocm10_target', AMD_ROCM10_TARGETS[0].label);
      amdRocm10Extra = resolveAmdRocm10Extra(selectedTargetLabel);
      enableTunableOp = getInputValue<boolean>(amdResults, 'amd_tunableop', false);
    } else if (backendId === 'amd-linux-rocm72' || backendId === 'amd-linux-rocm72-nightly') {
      const rocmResults = await stepper.collectUserInput(
        [
          {
            id: 'amd_linux_hsa_override',
            type: 'select',
            label: 'HSA_OVERRIDE_GFX_VERSION (Only for officially unsupported AMD GPUs)',
            selectOptions: LINUX_ROCM_HSA_OVERRIDES.map(option => option.label),
            defaultValue: LINUX_ROCM_HSA_OVERRIDES[0].label,
            isRequired: true,
          },
          {
            id: 'amd_tunableop',
            type: 'checkbox',
            label: 'Enable PYTORCH_TUNABLEOP_ENABLED=1 (faster after slow first run)',
            defaultValue: false,
          },
        ],
        'AMD ROCm (Linux) — Optional Settings',
      );

      const selectedHsaLabel = getInputValue<string>(
        rocmResults,
        'amd_linux_hsa_override',
        LINUX_ROCM_HSA_OVERRIDES[0].label,
      );
      linuxHsaOverride = resolveLinuxHsaOverride(selectedHsaLabel);
      enableTunableOp = getInputValue<boolean>(rocmResults, 'amd_tunableop', false);
    }

    const choices: ComfyInstallChoices = {
      backendId,
      amdRocm10Extra,
      linuxHsaOverride,
      enableTunableOp,
      installManager,
      enableAutoPreview,
    };

    const pytorchCommand = buildPyTorchCommand(backendId, pipCmd, platform, amdRocm10Extra);

    await stepper.nextStep();
    if (pytorchCommand) {
      await stepper.executeTerminalCommands(pytorchCommand, dir);
    }

    await stepper.nextStep();
    await stepper.executeTerminalCommands(buildDependencyCommands(pipCmd, installManager), dir);

    stepper.setInstalled(dir);

    const postInstallArgs = buildPostInstallArgs(choices);
    if (postInstallArgs.length > 0) {
      stepper.postInstall.config({
        customArguments: {
          presetName: 'Lynx Config',
          customArguments: postInstallArgs,
        },
      });
    }

    const targetSuffix = amdRocm10Extra ? ` (${amdRocm10Extra})` : '';
    stepper.showFinalStep(
      'success',
      'ComfyUI installation complete!',
      `Configured with ${selectedBackendLabel}${targetSuffix}. ` +
        'Place checkpoints in models/checkpoints and VAEs in models/vae.',
    );
    return;
  }

  if (targetDirectory) {
    const isValidGit = await stepper.utils.validateGitRepository(targetDirectory, COMFYUI_URL);
    if (isValidGit) {
      stepper.setInstalled(targetDirectory);
      stepper.showFinalStep(
        'success',
        'ComfyUI located successfully!',
        'Pre-installed ComfyUI detected. Installation skipped as your existing setup is ready to use.',
      );
      return;
    }

    const filesExist = await stepper.utils.verifyFilesExist(targetDirectory, ['comfy', 'main.py']);
    if (filesExist) {
      stepper.setInstalled(targetDirectory);
      stepper.showFinalStep(
        'success',
        'ComfyUI located successfully!',
        'Detected a manual installation of ComfyUI. Note: Because this is not a Git repository,' +
          ' automatic updates and certain version-dependent features may not work as expected.',
      );
    } else {
      stepper.showFinalStep(
        'error',
        'Unable to locate ComfyUI!',
        'Please ensure you have selected the correct folder containing the ComfyUI installation.',
      );
    }
  }
}

function startInstall(stepper: InstallationStepper) {
  runInstallFlow(stepper).catch(error => {
    const message = error instanceof Error ? error.message : String(error);
    stepper.showFinalStep('error', 'ComfyUI installation failed', message);
  });
}

async function cardInfo(api: CardInfoApi, callback: CardInfoCallback) {
  return CardInfo(COMFYUI_URL, '/custom_nodes', api, callback);
}

const COMFYUI_RM: CardRendererMethods = {
  catchAddress,
  parseArgsToString,
  parseStringToArgs,
  cardInfo,
  manager: {startInstall, updater: {updateType: 'git'}},
};

export default COMFYUI_RM;
