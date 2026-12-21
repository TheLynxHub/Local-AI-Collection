import path from 'node:path';

import fs from 'graceful-fs';

import {CardMainMethodsInitial, MainModuleUtils} from '../../../../../src/common/types/plugins/modules';
import {TTS_ID} from '../../../constants';
import {isMac, isWin} from '../../../utils/crossUtils';
import {checkDirExist, isGitRoot, LINE_ENDING, utilRunCommands} from '../../../utils/mainUtils';

const REPO_URL = 'https://github.com/rsxdalv/TTS-WebUI';
const LEGACY_BAT_FILE = isWin ? 'start_tts_webui.bat' : 'start_tts_webui.sh';

function findLauncherExecutable(dir: string): string | undefined {
  const arch = process.arch === 'arm64' ? 'arm64' : 'amd64';
  const candidates = isWin
    ? ['tts-webui.exe', `tts-webui-windows-${arch}.exe`]
    : isMac
      ? ['tts-webui', `tts-webui-macos-${arch}`, `tts-webui-darwin-${arch}`, 'start_tts_webui.command']
      : ['tts-webui', `tts-webui-linux-${arch}`];

  return candidates.find(file => fs.existsSync(path.join(dir, file)));
}

export async function isTtsWebuiInstalled(dir?: string): Promise<boolean> {
  if (!dir) return false;
  if (!(await checkDirExist(dir))) return false;
  if (findLauncherExecutable(dir)) return true;
  if (fs.existsSync(path.join(dir, LEGACY_BAT_FILE))) return true;
  return await isGitRoot(dir, REPO_URL);
}

async function getRunCommands(dir?: string): Promise<string | string[]> {
  if (dir) {
    const launcher = findLauncherExecutable(dir);
    if (launcher) {
      if (isWin) {
        return `.\\${launcher} launch --start${LINE_ENDING}`;
      }
      await fs.promises.chmod(path.join(dir, launcher), 0o755).catch(() => undefined);
      if (launcher.endsWith('.command')) {
        return `bash ./${launcher}${LINE_ENDING}`;
      }
      return `./${launcher} launch --start${LINE_ENDING}`;
    }
  }
  return await utilRunCommands(LEGACY_BAT_FILE, dir);
}

function mainIpc(utils: MainModuleUtils) {
  utils.ipc.handle('validate_tts_webui_dir', async (_event, dir: string) => {
    return await isTtsWebuiInstalled(dir);
  });

  utils.ipc.handle('copy_tts_webui_files', async (_event, src: string, dest: string) => {
    await fs.promises.mkdir(dest, {recursive: true});
    const entries = await fs.promises.readdir(src, {withFileTypes: true});
    const actualSrc = entries.length === 1 && entries[0].isDirectory() ? path.join(src, entries[0].name) : src;
    await fs.promises.cp(actualSrc, dest, {recursive: true, force: true});

    if (!isWin) {
      const destEntries = await fs.promises.readdir(dest);
      for (const file of destEntries) {
        if (file.startsWith('tts-webui') || file.endsWith('.command') || file.endsWith('.sh')) {
          await fs.promises.chmod(path.join(dest, file), 0o755).catch(() => undefined);
        }
      }
    }
  });
}

const Rsx_MM: CardMainMethodsInitial = utils => {
  const installDir = utils.getInstallDir(TTS_ID);

  return {
    getRunCommands: () => getRunCommands(installDir),
    mainIpc: () => mainIpc(utils),
    isInstalled: () => isTtsWebuiInstalled(installDir),
  };
};

export default Rsx_MM;
