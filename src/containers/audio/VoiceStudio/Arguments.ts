import {ArgumentsData} from '../../../../../src/common/types/plugins/modules';

const voiceStudioArguments: ArgumentsData = [
  {
    category: 'Environment Variables',
    sections: [
      {
        section: 'General & Server',
        items: [
          {
            name: 'PORT',
            description: 'Server listening port (default: 3900)',
            type: 'Number',
            defaultValue: 3900,
            numberMin: 1,
            numberMax: 65535,
          },
          {
            name: 'OMNIVOICE_PORT',
            description: 'Backend API listening port override',
            type: 'Number',
            numberMin: 1,
            numberMax: 65535,
          },
          {
            name: 'OMNIVOICE_BIND_HOST',
            description: 'Host interface to bind backend server to (default: 127.0.0.1)',
            type: 'Input',
            defaultValue: '127.0.0.1',
          },
          {
            name: 'OMNIVOICE_UI_PORT',
            description: 'Frontend UI port used for CORS and CSRF origin policy',
            type: 'Number',
            numberMin: 1,
            numberMax: 65535,
          },
          {
            name: 'OMNIVOICE_API_KEY',
            description: 'API key required for non-loopback client requests',
            type: 'Input',
          },
          {
            name: 'OMNIVOICE_DATA_DIR',
            description: 'Custom path for models, voices, and projects storage',
            type: 'Directory',
          },
          {
            name: 'OMNIVOICE_SERVER_MODE',
            description: 'Run server in headless/server mode (disables local origin restriction)',
            type: 'CheckBox',
          },
          {
            name: 'OMNIVOICE_PUBLIC_API_BASE',
            description: 'Public API base URL when behind a reverse proxy',
            type: 'Input',
          },
          {
            name: 'OMNIVOICE_ALLOWED_ORIGINS',
            description: 'Comma-separated allowed web origins for cross-origin requests',
            type: 'Input',
          },
          {
            name: 'OMNIVOICE_ALLOWED_HOSTS',
            description: 'Comma-separated allowed HTTP Host headers when behind reverse proxies',
            type: 'Input',
          },
          {
            name: 'OMNIVOICE_ALLOW_PRIVATE_URL_IMPORTS',
            description: 'Allow importing media files from private or local network IP addresses',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'OMNIVOICE_MCP_DISABLE',
            description: 'Disable embedded Model Context Protocol (MCP) server at /mcp',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'OMNIVOICE_MCP_START_TIMEOUT_S',
            description: 'Timeout in seconds to wait for embedded MCP server startup (default: 30)',
            type: 'Number',
            defaultValue: 30,
            numberMin: 1,
          },
          {
            name: 'OMNIVOICE_STARTUP_WATCHDOG_S',
            description: 'Startup watchdog timeout in seconds (0 disables watchdog, default: 300)',
            type: 'Number',
            defaultValue: 300,
            numberMin: 0,
          },
          {
            name: 'OMNIVOICE_JSON_LOGS',
            description: 'Enable single-line JSON log formatting for log shippers',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'OMNIVOICE_DISABLE_FILE_LOG',
            description: 'Disable writing backend logs to files on disk',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'OMNIVOICE_TRUSTED_NETWORKS',
            description: 'Comma-separated trusted network CIDRs for remote access',
            type: 'Input',
          },
          {
            name: 'OMNIVOICE_LOG_LEVEL',
            description: 'Log verbosity level (INFO, DEBUG, WARNING, ERROR)',
            type: 'DropDown',
            defaultValue: 'INFO',
            values: ['INFO', 'DEBUG', 'WARNING', 'ERROR'],
          },
        ],
      },
      {
        section: 'Hardware & Compute',
        items: [
          {
            name: 'TORCH_COMPILE_DISABLE',
            description: 'Disable torch.compile / Triton compilation (fixes Windows OOM issues)',
            type: 'CheckBox',
          },
          {
            name: 'OMNIVOICE_TORCH_VARIANT',
            description: 'PyTorch variant selection (cuda, rocm, cpu)',
            type: 'DropDown',
            defaultValue: 'cuda',
            values: ['cuda', 'rocm', 'cpu'],
          },
          {
            name: 'ASR_COMPUTE_TYPE',
            description: 'Precision for ASR engines (WhisperX, Faster-Whisper)',
            type: 'DropDown',
            defaultValue: 'float16',
            values: ['float16', 'int8', 'float32'],
          },
          {
            name: 'HSA_OVERRIDE_GFX_VERSION',
            description: 'AMD GPU architecture override for ROCm (e.g. 11.0.0 for consumer RDNA3 cards)',
            type: 'Input',
          },
          {
            name: 'OMNIVOICE_PRELOAD_CAPTURE_ASR',
            description: 'Preload capture ASR engine during startup',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'OMNIVOICE_PRELOAD_WATERMARK',
            description: 'Preload audio watermarking model during startup',
            type: 'CheckBox',
            defaultValue: true,
          },
        ],
      },
      {
        section: 'HuggingFace & Downloads',
        items: [
          {
            name: 'HF_TOKEN',
            description: 'HuggingFace user access token for diarization & heavy models',
            type: 'Input',
          },
          {
            name: 'OMNIVOICE_CACHE_DIR',
            description: 'Directory path to route all HF and PyTorch model weight caches',
            type: 'Directory',
          },
          {
            name: 'UV_HTTP_TIMEOUT',
            description: 'HTTP timeout in seconds for uv package downloads (default: 120)',
            type: 'Number',
            defaultValue: 120,
            numberMin: 1,
          },
          {
            name: 'HF_HUB_DOWNLOAD_TIMEOUT',
            description: 'Per-read timeout in seconds for HuggingFace model chunk downloads (default: 30)',
            type: 'Number',
            defaultValue: 30,
            numberMin: 5,
          },
        ],
      },
    ],
  },
  {
    category: 'Command Line Arguments',
    sections: [
      {
        section: 'Backend Flags',
        items: [
          {
            name: '--host',
            description: 'Host interface to bind (e.g. 127.0.0.1 or 0.0.0.0)',
            type: 'Input',
            defaultValue: '127.0.0.1',
          },
          {
            name: '--port',
            description: 'Port number to listen on',
            type: 'Number',
            defaultValue: 3900,
            numberMin: 1,
            numberMax: 65535,
          },
          {
            name: '--diagnose',
            description: 'Run self-check diagnostics on startup',
            type: 'CheckBox',
          },
          {
            name: '--deep',
            description: 'With --diagnose: also load the active TTS engine and synthesize a short test utterance',
            type: 'CheckBox',
          },
          {
            name: '--health-check',
            description: 'Boot server, poll /health, and exit 0 on success or 1 on timeout',
            type: 'CheckBox',
          },
        ],
      },
    ],
  },
];

export default voiceStudioArguments;
