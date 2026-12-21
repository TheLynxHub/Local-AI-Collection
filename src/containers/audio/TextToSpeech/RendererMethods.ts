import {
  CardInfoApi,
  CardInfoCallback,
  CardRendererMethods,
  InstallationStepper,
  UserInputField,
} from '../../../../../src/common/types/plugins/modules';
import {CardInfo, catchAddress as defaultCatchAddress} from '../../../utils/rendererUtils';

const URL = 'https://github.com/rsxdalv/TTS-WebUI';
const INSTALLER_ZIP_URL = 'https://github.com/rsxdalv/TTS-WebUI/releases/download/v0.0.0/tts-webui-installer.zip';

function catchAddress(input: string): string | undefined {
  const detected = defaultCatchAddress(input);
  if (detected) return detected;
  if (input.toLowerCase().includes('installed packages')) {
    return 'http://127.0.0.1:7770';
  }
  return undefined;
}

function downloadAndExtractInstaller(stepper: InstallationStepper, targetDir: string, onSuccess: () => void) {
  stepper.progressBar(true, 'Downloading TTS WebUI installer archive...');
  stepper
    .downloadFileFromUrl(INSTALLER_ZIP_URL)
    .then(zipPath => {
      stepper.progressBar(true, 'Extracting TTS WebUI files...');
      stepper.utils
        .decompressFile(zipPath)
        .then(extractedDir => {
          stepper.progressBar(true, 'Deploying TTS WebUI files...');
          stepper.ipc
            .invoke('copy_tts_webui_files', extractedDir, targetDir)
            .then(onSuccess)
            .catch(err => {
              stepper.showFinalStep(
                'error',
                'Deployment Failed',
                `Failed to copy TTS WebUI files: ${err?.message || err}`,
              );
            });
        })
        .catch(err => {
          stepper.showFinalStep(
            'error',
            'Extraction Failed',
            `Failed to extract TTS WebUI archive: ${err?.message || err}`,
          );
        });
    })
    .catch(err => {
      stepper.showFinalStep(
        'error',
        'Download Failed',
        `Failed to download TTS WebUI installer: ${err?.message || err}`,
      );
    });
}

function startInstall(stepper: InstallationStepper) {
  stepper.initialSteps(['Text to Speech', 'Choose Folder', 'Download & Extract', 'Finish']);

  stepper.starterStep().then(({targetDirectory, chosen}) => {
    if (chosen === 'install') {
      stepper.nextStep().then(() => {
        const fields: UserInputField[] = [
          {
            id: 'install_dir',
            label: 'Installation Folder',
            type: 'directory',
            isRequired: true,
          },
        ];

        stepper.collectUserInput(fields, 'Select TTS WebUI Installation Folder').then(results => {
          const installDir = (results.find(r => r.id === 'install_dir')?.result as string) || '';
          if (!installDir) {
            stepper.showFinalStep('error', 'Installation Cancelled', 'No installation folder was selected.');
            return;
          }

          stepper.nextStep().then(() => {
            downloadAndExtractInstaller(stepper, installDir, () => {
              stepper.setInstalled(installDir);
              stepper.showFinalStep(
                'success',
                'TTS WebUI installation complete!',
                'TTS WebUI launcher and interface have been installed. ' +
                  'Launch it to install engines from the Extensions page.',
              );
            });
          });
        });
      });
    } else if (targetDirectory) {
      stepper.ipc.invoke('validate_tts_webui_dir', targetDirectory).then((isValid: boolean) => {
        if (isValid) {
          stepper.setInstalled(targetDirectory);
          stepper.showFinalStep(
            'success',
            'TTS WebUI located successfully!',
            'Pre-installed TTS WebUI detected. Installation skipped as your existing setup is ready to use.',
          );
        } else {
          stepper.showFinalStep(
            'error',
            'Unable to locate TTS WebUI!',
            'Please select a valid folder containing the TTS WebUI launcher (tts-webui.exe / tts-webui) or repository.',
          );
        }
      });
    }
  });
}

function startUpdate(stepper: InstallationStepper, dir?: string) {
  if (!dir) {
    stepper.showFinalStep('error', 'Unable to update TTS WebUI', 'Installation folder not found.');
    return;
  }

  stepper.initialSteps(['Checking Installation', 'Updating TTS WebUI', 'Finish']);

  stepper.utils.validateGitRepository(dir, URL).then(isGitRepo => {
    stepper.nextStep().then(() => {
      if (isGitRepo) {
        stepper.executeTerminalCommands('git pull', dir).then(() => {
          stepper.setUpdated();
          stepper.showFinalStep(
            'success',
            'TTS WebUI Updated Successfully!',
            'Pulled the latest TTS WebUI repository changes.',
          );
        });
      } else {
        downloadAndExtractInstaller(stepper, dir, () => {
          stepper.setUpdated();
          stepper.showFinalStep(
            'success',
            'TTS WebUI Updated Successfully!',
            'TTS WebUI launcher and interface have been updated to the latest release.',
          );
        });
      }
    });
  });
}

async function cardInfo(api: CardInfoApi, callback: CardInfoCallback) {
  return CardInfo(URL, '/extensions', api, callback);
}

const TTS_RM: CardRendererMethods = {
  catchAddress,
  cardInfo,
  manager: {startInstall, updater: {updateType: 'stepper', startUpdate}},
};
export default TTS_RM;
