import {isEmpty} from 'lodash-es';

import {
  ArgType,
  CardInfoApi,
  CardInfoCallback,
  CardRendererMethods,
  ChosenArgument,
  InstallationStepper,
} from '../../../../../src/common/types/plugins/modules';
import {isWin, parseCustomArg} from '../../../utils/crossUtils';
import {CardInfo, catchAddress, getArgumentType, isValidArg} from '../../../utils/rendererUtils';
import bmaltaisArguments from './Arguments';

const shellCommand = isWin ? 'call gui-uv.bat' : 'bash ./gui-uv.sh';
const legacyShellCommand = isWin ? 'call gui.bat' : 'bash ./gui.sh';
const URL = 'https://github.com/bmaltais/kohya_ss';

export function parseArgsToString(args: ChosenArgument[]): string {
  let result: string = isWin ? '@echo off\n\n' : '#!/bin/bash\n\n';
  let lines: string = '';
  let argResult: string = '';

  args.forEach(arg => {
    if (arg.custom) {
      const result = parseCustomArg(arg);
      if (!result) return;

      if (result.line) lines += result.line + '\n';
      if (result.commandArg) argResult += result.commandArg + ' ';
    } else {
      const argType = getArgumentType(arg.name, bmaltaisArguments);
      if (argType === 'CheckBox') {
        argResult += `${arg.name} `;
      } else if (argType === 'File' || argType === 'Directory') {
        argResult += `${arg.name} "${arg.value}" `;
      } else {
        argResult += `${arg.name} ${arg.value} `;
      }
    }
  });

  if (lines) {
    result += lines + '\n';
  }

  result += isEmpty(argResult) ? shellCommand : `${shellCommand} ${argResult}`;

  return result;
}

export function parseStringToArgs(args: string): ChosenArgument[] {
  const argResult: ChosenArgument[] = [];
  const lines: string[] = args.split('\n');

  lines.forEach((line: string): void => {
    const matchedCmd = line.startsWith(shellCommand)
      ? shellCommand
      : line.startsWith(legacyShellCommand)
        ? legacyShellCommand
        : undefined;
    if (!matchedCmd) return;

    // Extract the command line arguments and clear falsy values
    const clArgs: string = line.split(`${matchedCmd} `)[1];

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
      if (isValidArg(value.name, bmaltaisArguments)) {
        if (getArgumentType(value.name, bmaltaisArguments) === 'CheckBox') {
          argResult.push({name: value.name, value: ''});
        } else {
          argResult.push({name: value.name, value: value.value});
        }
      }
    });
  });

  return argResult;
}

function startInstall(stepper: InstallationStepper) {
  stepper.initialSteps(["Kohya's GUI", 'Clone', 'Submodules', 'Finish']);

  stepper.starterStep().then(({targetDirectory, chosen}) => {
    if (chosen === 'install') {
      stepper.nextStep().then(() => {
        stepper.cloneRepository(URL).then(dir => {
          stepper.nextStep().then(() => {
            stepper.executeTerminalCommands('git submodule update --init --recursive', dir).then(() => {
              stepper.setInstalled(dir);
              stepper.showFinalStep(
                'success',
                "Kohya's GUI installation complete!",
                "All installation steps completed successfully. Your Kohya's GUI environment is ready for use.",
              );
            });
          });
        });
      });
    } else if (targetDirectory) {
      stepper.utils.validateGitRepository(targetDirectory, URL).then(isValid => {
        if (isValid) {
          stepper.setInstalled(targetDirectory);
          stepper.showFinalStep(
            'success',
            "Kohya's GUI located successfully!",
            "Pre-installed Kohya's GUI detected. Installation skipped as your existing setup is ready to use.",
          );
        } else {
          stepper.utils.verifyFilesExist(targetDirectory, ['kohya_gui.py']).then(filesExist => {
            if (filesExist) {
              stepper.setInstalled(targetDirectory);
              stepper.showFinalStep(
                'success',
                "Kohya's GUI located successfully!",
                "Detected a manual installation of Kohya's GUI. Note: Because this is not a Git repository," +
                  ' automatic updates and certain version-dependent features may not work as expected.',
              );
            } else {
              stepper.showFinalStep(
                'error',
                "Unable to locate Kohya's GUI!",
                "Please ensure you have selected the correct folder containing the Kohya's GUI repository.",
              );
            }
          });
        }
      });
    }
  });
}

function startUpdate(stepper: InstallationStepper, dir?: string) {
  stepper.initialSteps(['Update Repository', 'Update Submodules', 'Finish']);
  if (dir) {
    stepper.executeTerminalCommands('git pull', dir).then(() => {
      stepper.nextStep().then(() => {
        stepper.executeTerminalCommands('git submodule update --init --recursive', dir).then(() => {
          stepper.setUpdated();
          stepper.showFinalStep('success', "Kohya's GUI Updated Successfully!");
        });
      });
    });
  } else {
    stepper.showFinalStep('error', "Unable to update Kohya's GUI");
  }
}

async function cardInfo(api: CardInfoApi, callback: CardInfoCallback) {
  return CardInfo(URL, undefined, api, callback);
}

const KOHYA_GUI_RM: CardRendererMethods = {
  catchAddress,
  parseArgsToString,
  parseStringToArgs,
  cardInfo,
  manager: {startInstall, updater: {updateType: 'stepper', startUpdate}},
};

export default KOHYA_GUI_RM;
