import type {CustomAlertParams} from '../../../../../src/common/types/plugins/modules';

export type OsPlatform = 'win' | 'linux' | 'mac';

export type PyTorchBackendId =
  | 'nvidia-cu130'
  | 'nvidia-cu132-nightly'
  | 'nvidia-cu126'
  | 'amd-win-rocm10'
  | 'amd-linux-rocm72'
  | 'amd-linux-rocm72-nightly'
  | 'intel-xpu'
  | 'intel-xpu-nightly'
  | 'mac-mps-nightly'
  | 'mac-mps-stable'
  | 'cpu'
  | 'none';

export type PyTorchBackendOption = {
  id: PyTorchBackendId;
  label: string;
  platforms: OsPlatform[];
};

export type AmdRocmTargetOption = {
  extra: string;
  label: string;
};

export type HsaOverrideOption = {
  value: string;
  label: string;
};

export type ComfyInstallChoices = {
  backendId: PyTorchBackendId;
  amdRocm10Extra?: string;
  linuxHsaOverride?: string;
  enableTunableOp?: boolean;
  installManager: boolean;
  enableAutoPreview: boolean;
};

export const COMFYUI_URL = 'https://github.com/Comfy-Org/ComfyUI';
const COMFYUI_INSTALL_DOCS_URL = 'https://github.com/Comfy-Org/ComfyUI/blob/master/docs/installation.md';
const AMD_GFX_TABLE_URL = 'https://github.com/ROCm/TheRock/blob/main/RELEASES.md#gfx-target-lookup-table';
const APPLE_PYTORCH_URL = 'https://developer.apple.com/metal/pytorch/';

export const PYTORCH_BACKENDS: PyTorchBackendOption[] = [
  {
    id: 'nvidia-cu130',
    label: 'NVIDIA — CUDA 13.0 (Stable, RTX 20 series & newer)',
    platforms: ['win', 'linux'],
  },
  {
    id: 'nvidia-cu132-nightly',
    label: 'NVIDIA — CUDA 13.2 (Nightly)',
    platforms: ['win', 'linux'],
  },
  {
    id: 'nvidia-cu126',
    label: 'NVIDIA Legacy — CUDA 12.6 (GTX 10 series & older)',
    platforms: ['win', 'linux'],
  },
  {
    id: 'amd-win-rocm10',
    label: 'AMD — ROCm 10.0 (Windows 11, PyTorch 2.13)',
    platforms: ['win'],
  },
  {
    id: 'amd-linux-rocm72',
    label: 'AMD — ROCm 7.2 (Stable)',
    platforms: ['linux'],
  },
  {
    id: 'amd-linux-rocm72-nightly',
    label: 'AMD — ROCm 7.2 (Nightly)',
    platforms: ['linux'],
  },
  {
    id: 'intel-xpu',
    label: 'Intel Arc — XPU (Stable)',
    platforms: ['win', 'linux'],
  },
  {
    id: 'intel-xpu-nightly',
    label: 'Intel Arc — XPU (Nightly)',
    platforms: ['win', 'linux'],
  },
  {
    id: 'mac-mps-nightly',
    label: 'Apple Silicon — MPS (PyTorch Nightly, Recommended)',
    platforms: ['mac'],
  },
  {
    id: 'mac-mps-stable',
    label: 'Apple Silicon — MPS (PyTorch Stable)',
    platforms: ['mac'],
  },
  {
    id: 'cpu',
    label: 'CPU Only',
    platforms: ['win', 'linux', 'mac'],
  },
  {
    id: 'none',
    label: 'Skip PyTorch (Already installed / Ascend NPU / Cambricon MLU / Iluvatar Corex)',
    platforms: ['win', 'linux', 'mac'],
  },
];

// Full GFX target lookup table from https://github.com/ROCm/TheRock/blob/main/RELEASES.md#gfx-target-lookup-table
export const AMD_ROCM10_TARGETS: AmdRocmTargetOption[] = [
  {
    extra: 'device-all',
    label: 'All Supported GPUs — device-all (Larger download, works on any supported GPU)',
  },
  // RDNA 4
  {extra: 'device-gfx1201', label: 'RDNA 4 — RX 9070 / XT, AI PRO R9700 / R9600D (gfx1201)'},
  {extra: 'device-gfx1200', label: 'RDNA 4 — RX 9060 / XT (gfx1200)'},
  // RDNA 3.5
  {extra: 'device-gfx1153', label: 'RDNA 3.5 — Radeon 820M iGPU (gfx1153)'},
  {extra: 'device-gfx1152', label: 'RDNA 3.5 — Ryzen AI 7 350 (gfx1152)'},
  {extra: 'device-gfx1151', label: 'RDNA 3.5 — Ryzen AI Max / Max+ PRO 395, Strix Halo (gfx1151)'},
  {extra: 'device-gfx1150', label: 'RDNA 3.5 — Ryzen AI 9 HX 375 (gfx1150)'},
  // RDNA 3
  {extra: 'device-gfx1100', label: 'RDNA 3 — RX 7900 XTX / 7900 XT, PRO W7900 / W7800 (gfx1100)'},
  {extra: 'device-gfx1101', label: 'RDNA 3 — RX 7800 XT / 7700 XT, PRO V710 / W7700 (gfx1101)'},
  {extra: 'device-gfx1102', label: 'RDNA 3 — RX 7600 / XT (gfx1102)'},
  {extra: 'device-gfx1103', label: 'RDNA 3 — Ryzen 7 7840U / Ryzen 9 270 (gfx1103)'},
  // RDNA 2
  {extra: 'device-gfx1030', label: 'RDNA 2 — RX 6900 XT / 6800 XT, PRO W6800 / V620 (gfx1030)'},
  {extra: 'device-gfx1031', label: 'RDNA 2 — RX 6750 XT / 6700 XT (gfx1031)'},
  {extra: 'device-gfx1032', label: 'RDNA 2 — RX 6600 XT / 6600, PRO W6600 (gfx1032)'},
  {extra: 'device-gfx1033', label: 'RDNA 2 — Van Gogh iGPU (gfx1033)'},
  {extra: 'device-gfx1034', label: 'RDNA 2 — RX 6500 XT (gfx1034)'},
  {extra: 'device-gfx1035', label: 'RDNA 2 — Radeon 680M iGPU (gfx1035)'},
  {extra: 'device-gfx1036', label: 'RDNA 2 — Raphael iGPU (gfx1036)'},
  // RDNA 1
  {extra: 'device-gfx1010', label: 'RDNA 1 — RX 5700 / XT (gfx1010)'},
  {extra: 'device-gfx1011', label: 'RDNA 1 — Radeon Pro V520 (gfx1011)'},
  {extra: 'device-gfx1012', label: 'RDNA 1 — Radeon Pro W5500 (gfx1012)'},
  // Instinct / CDNA & GCN
  {extra: 'device-gfx950', label: 'CDNA 4 — Instinct MI355X / MI350X (gfx950)'},
  {extra: 'device-gfx942', label: 'CDNA 3 — Instinct MI325X / MI300X / MI300A (gfx942)'},
  {extra: 'device-gfx90a', label: 'CDNA 2 — Instinct MI250X / MI250 / MI210 (gfx90a)'},
  {extra: 'device-gfx908', label: 'CDNA — Instinct MI100 (gfx908)'},
  {extra: 'device-gfx906', label: 'GCN 5.1 — Instinct MI60 / MI50, Radeon Pro VII / VII (gfx906)'},
  {extra: 'device-gfx900', label: 'GCN 5.0 — Instinct MI25 (gfx900)'},
];

export const LINUX_ROCM_HSA_OVERRIDES: HsaOverrideOption[] = [
  {value: '', label: 'None (Officially supported ROCm GPU)'},
  {value: '10.3.0', label: '10.3.0 — RX 6700 / RX 6600 & other RDNA 2 or older cards'},
  {value: '11.0.0', label: '11.0.0 — RX 7600 & other RDNA 3 cards'},
];

export function getPyTorchBackendsForPlatform(platform: OsPlatform): PyTorchBackendOption[] {
  return PYTORCH_BACKENDS.filter(option => option.platforms.includes(platform));
}

export function resolveBackendId(label: string, platform: OsPlatform): PyTorchBackendId {
  const options = getPyTorchBackendsForPlatform(platform);
  return options.find(opt => opt.label === label)?.id ?? options[0].id;
}

export function resolveAmdRocm10Extra(label?: string): string {
  return AMD_ROCM10_TARGETS.find(opt => opt.label === label)?.extra ?? 'device-all';
}

export function resolveLinuxHsaOverride(label?: string): string {
  return LINUX_ROCM_HSA_OVERRIDES.find(opt => opt.label === label)?.value ?? '';
}

export function buildPyTorchCommand(
  backendId: PyTorchBackendId,
  pipCmd: string,
  platform: OsPlatform,
  amdRocm10Extra = 'device-all',
): string | undefined {
  switch (backendId) {
    case 'none':
      return undefined;
    case 'nvidia-cu130':
      return `${pipCmd} install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu130`;
    case 'nvidia-cu132-nightly':
      return (
        `${pipCmd} install --pre torch torchvision torchaudio --index-url ` +
        'https://download.pytorch.org/whl/nightly/cu132'
      );
    case 'nvidia-cu126':
      return `${pipCmd} install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu126`;
    case 'amd-win-rocm10': {
      const target = amdRocm10Extra || 'device-all';
      return (
        `${pipCmd} install --index-url https://stable.repo.amd.com/rocm/whl-next/ ` +
        `"torch[${target}]==2.13.0+rocm10.0.0" "torchvision[${target}]==0.28.0+rocm10.0.0" ` +
        '"torchaudio==2.11.0.2+rocm10.0.0"'
      );
    }
    case 'amd-linux-rocm72':
      return `${pipCmd} install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/rocm7.2`;
    case 'amd-linux-rocm72-nightly':
      return (
        `${pipCmd} install --pre torch torchvision torchaudio --index-url ` +
        'https://download.pytorch.org/whl/nightly/rocm7.2'
      );
    case 'intel-xpu':
      return `${pipCmd} install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/xpu`;
    case 'intel-xpu-nightly':
      return (
        `${pipCmd} install --pre torch torchvision torchaudio --index-url ` +
        'https://download.pytorch.org/whl/nightly/xpu'
      );
    case 'mac-mps-nightly':
      return (
        `${pipCmd} install --pre torch torchvision torchaudio --extra-index-url ` +
        'https://download.pytorch.org/whl/nightly/cpu'
      );
    case 'mac-mps-stable':
      return `${pipCmd} install torch torchvision torchaudio`;
    case 'cpu':
      return platform === 'mac'
        ? `${pipCmd} install torch torchvision torchaudio`
        : `${pipCmd} install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu`;
  }
}

export function buildDependencyCommands(pipCmd: string, installManager: boolean): string[] {
  const commands = [`${pipCmd} install -r requirements.txt`];
  if (installManager) {
    commands.push(`${pipCmd} install -r manager_requirements.txt`);
  }
  return commands;
}

export function buildPostInstallArgs(choices: ComfyInstallChoices): {name: string; value: string}[] {
  const args: {name: string; value: string}[] = [];

  if (choices.installManager) {
    args.push({name: '--enable-manager', value: ''});
  }
  if (choices.enableAutoPreview) {
    args.push({name: '--preview-method', value: 'auto'});
  }
  if (choices.backendId === 'cpu') {
    args.push({name: '--cpu', value: ''});
  }
  if (choices.linuxHsaOverride) {
    args.push({name: 'HSA_OVERRIDE_GFX_VERSION', value: choices.linuxHsaOverride});
  }
  if (choices.enableTunableOp) {
    args.push({name: 'PYTORCH_TUNABLEOP_ENABLED', value: '1'});
  }

  return args;
}

export function getStarterAlerts(platform: OsPlatform): CustomAlertParams[] {
  if (platform === 'win') {
    return [
      {
        type: 'note',
        title: 'Recommended Environment',
        description:
          'Python 3.13 is recommended (3.12 if custom nodes have issues). ' +
          'NVIDIA RTX 20 series+ uses CUDA 13.0+; AMD ROCm 10.0 requires Windows 11, ' +
          'a current AMD Adrenalin driver, and 64-bit Python 3.13.',
        urls: [
          {title: 'ComfyUI Installation Guide', url: COMFYUI_INSTALL_DOCS_URL},
          {title: 'AMD ROCm GFX Target Lookup Table', url: AMD_GFX_TABLE_URL},
        ],
      },
    ];
  }

  if (platform === 'mac') {
    return [
      {
        type: 'note',
        title: 'Recommended Environment',
        description:
          'Apple Silicon (M1–M4) is supported using PyTorch Nightly (MPS). ' +
          'Python 3.13 is recommended (3.12 if custom nodes have issues).',
        urls: [
          {title: 'ComfyUI Installation Guide', url: COMFYUI_INSTALL_DOCS_URL},
          {title: 'Apple Metal PyTorch Guide', url: APPLE_PYTORCH_URL},
        ],
      },
    ];
  }

  return [
    {
      type: 'note',
      title: 'Recommended Environment',
      description:
        'Python 3.13 is recommended (3.12 if custom nodes have issues). ' +
        'NVIDIA RTX 20 series+ uses CUDA 13.0+; AMD uses ROCm 7.2; Intel Arc uses XPU.',
      urls: [{title: 'ComfyUI Installation Guide', url: COMFYUI_INSTALL_DOCS_URL}],
    },
  ];
}
