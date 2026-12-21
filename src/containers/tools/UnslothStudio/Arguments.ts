import {ArgumentsData} from '../../../../../src/common/types/plugins/modules';

/* eslint max-len: 0 */

const unslothStudioArguments: ArgumentsData = [
  {
    category: 'Command Line Arguments',
    sections: [
      {
        section: 'Server Configuration',
        items: [
          {
            name: '--host',
            description: 'The host address to bind the server to (use 0.0.0.0 for external access).',
            defaultValue: '127.0.0.1',
            type: 'Input',
          },
          {
            name: '--port',
            description: 'The port the server will listen on.',
            defaultValue: 8888,
            type: 'Number',
            numberMin: 1,
            numberMax: 65535,
          },
          {
            name: '--parallel',
            description: 'llama-server parallel decode slots (1..64). Default is 4.',
            defaultValue: 4,
            type: 'Number',
            numberMin: 1,
            numberMax: 64,
          },
          {
            name: '--frontend',
            description: 'Custom path to the Unsloth Studio frontend build directory.',
            type: 'Directory',
          },
          {
            name: '--models-dir',
            description:
              'Add a folder of local models to Unsloth Studio (saved as a Custom Folder in Chat and Train model pickers).',
            type: 'Directory',
          },
          {
            name: '--api-only',
            description: 'Run API server only, no frontend serving.',
            defaultValue: false,
            type: 'CheckBox',
          },
          {
            name: '--silent',
            description: 'Run the server silently without verbose output.',
            defaultValue: false,
            type: 'CheckBox',
          },
          {
            name: '--verbose',
            description: 'Log every API request, including the high-frequency polling.',
            defaultValue: false,
            type: 'CheckBox',
          },
        ],
      },
      {
        section: 'Security & Access',
        items: [
          {
            name: '--secure',
            description:
              'Expose ONLY a secure Cloudflare HTTPS link. Binds localhost and fails closed if the tunnel cannot start.',
            defaultValue: false,
            type: 'CheckBox',
          },
          {
            name: '--cloudflare',
            description: 'Expose Unsloth on a public Cloudflare HTTPS tunnel for non-api-only wildcard binds.',
            defaultValue: false,
            type: 'CheckBox',
          },
          {
            name: '--no-cloudflare',
            description:
              'Force the Cloudflare HTTPS tunnel off, including the saved auto-start setting (does not change a raw wildcard bind).',
            defaultValue: false,
            type: 'CheckBox',
          },
          {
            name: '--ssl-certfile',
            description:
              'Serve HTTPS directly with this certificate (PEM, full chain). Requires --ssl-keyfile; cannot be combined with --secure or --cloudflare.',
            type: 'File',
          },
          {
            name: '--ssl-keyfile',
            description: 'Private key (PEM) for --ssl-certfile.',
            type: 'File',
          },
          {
            name: '--enable-tools',
            description: 'Force server-side tools (web search, code execution) on.',
            defaultValue: false,
            type: 'CheckBox',
          },
          {
            name: '--disable-tools',
            description: 'Force server-side tools (web search, code execution) off.',
            defaultValue: false,
            type: 'CheckBox',
          },
          {
            name: '--disable-dns-pinning',
            description:
              'Send the hostname (not the validated IP) in web fetches through an explicit HTTP(S)_PROXY so the proxy can apply hostname policy and TLS interception.',
            defaultValue: false,
            type: 'CheckBox',
          },
          {
            name: '--password',
            description: 'Set the INITIAL admin password non-interactively (only sets password on first run).',
            defaultValue: '',
            type: 'Input',
          },
        ],
      },
    ],
  },
  {
    category: 'Environment Variables',
    sections: [
      {
        section: 'Paths & Storage',
        items: [
          {
            name: 'UNSLOTH_HOME',
            description:
              'Master root directory for Unsloth Studio and sibling runtimes (llama.cpp, whisper.cpp, node).',
            type: 'Directory',
          },
          {
            name: 'UNSLOTH_STUDIO_HOME',
            description: 'Override the Unsloth Studio data and virtual environment directory.',
            type: 'Directory',
          },
          {
            name: 'UNSLOTH_LLAMA_CPP_PATH',
            description: 'Override the path to the managed llama.cpp directory.',
            type: 'Directory',
          },
        ],
      },
      {
        section: 'Performance & Optimization',
        items: [
          {
            name: 'UNSLOTH_USE_TRITON',
            description: 'Explicitly enable Triton-based kernel optimizations (1 to enable).',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'UNSLOTH_CPU_THREADS',
            description: "Cap Unsloth's native CPU thread pools on high-core hosts.",
            type: 'Number',
            numberMin: 1,
            numberMax: 512,
          },
          {
            name: 'UNSLOTH_LLAMA_CPP_BACKEND',
            description: 'Force CPU fallback or specify backend for llama.cpp prebuilt (e.g. cpu).',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'UNSLOTH_STUDIO_NO_FILE_LOG',
            description: 'Set to 1 to disable writing server logs to files under ~/.unsloth/studio/logs/server/.',
            type: 'DropDown',
            values: ['0', '1'],
            defaultValue: '0',
          },
          {
            name: 'UNSLOTH_STUDIO_SYNC_FILE_LOG',
            description: 'Set to 1 to write server log files synchronously instead of asynchronously.',
            type: 'DropDown',
            values: ['0', '1'],
            defaultValue: '0',
          },
        ],
      },
      {
        section: 'Security & Auth',
        items: [
          {
            name: 'UNSLOTH_STUDIO_PASSWORD',
            description: 'Set the initial admin password non-interactively via environment variable.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'UNSLOTH_STUDIO_BOOTSTRAP_TIMEOUT',
            description: 'Set the bootstrap password timeout in seconds (default 3600). Use 0 or negative to disable.',
            defaultValue: 3600,
            type: 'Number',
          },
          {
            name: 'UNSLOTH_STUDIO_SSL_CERTFILE',
            description: 'PEM certificate file (full chain) to serve HTTPS directly when --ssl-certfile is not passed.',
            type: 'File',
          },
          {
            name: 'UNSLOTH_STUDIO_SSL_KEYFILE',
            description: 'PEM private key file for UNSLOTH_STUDIO_SSL_CERTFILE.',
            type: 'File',
          },
          {
            name: 'UNSLOTH_STUDIO_DISABLE_PUBLIC_CHECK',
            description:
              'Set to 1 to opt out of third-party ifconfig.me and check-host.net startup reachability lookups.',
            type: 'DropDown',
            values: ['0', '1'],
            defaultValue: '0',
          },
          {
            name: 'UNSLOTH_STUDIO_BLOCK_PRIVATE_PROVIDER_URLS',
            description:
              'Set to 1 on shared hosts to prevent external provider connections from targeting private addresses.',
            type: 'DropDown',
            values: ['0', '1'],
            defaultValue: '0',
          },
          {
            name: 'UNSLOTH_STUDIO_DISABLE_DNS_PINNING',
            description:
              'Set to 1 to disable DNS pinning on proxied web fetches (equivalent to --disable-dns-pinning).',
            type: 'DropDown',
            values: ['0', '1'],
            defaultValue: '0',
          },
          {
            name: 'UNSLOTH_STUDIO_ENABLE_MCP',
            description: 'Enable the Model Context Protocol (MCP) control endpoint (1 to enable).',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'UNSLOTH_STUDIO_MCP_TOKEN',
            description: 'Token/secret required to authenticate with the MCP control endpoint.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'UNSLOTH_DISABLE_TOOL_CALL_HEALING',
            description: 'Disable self-healing tool calling mechanism in inference (1 to disable).',
            defaultValue: '',
            type: 'Input',
          },
        ],
      },
    ],
  },
];

export default unslothStudioArguments;
