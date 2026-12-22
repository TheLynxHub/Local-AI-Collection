import {ArgumentsData} from '../../../../../src/common/types/plugins/modules';

const BOOL_FALSE_VALUES = ['false', 'true'];
const BOOL_TRUE_VALUES = ['true', 'false'];

const marinaraEngineArguments: ArgumentsData = [
  {
    category: 'Launcher Flags',
    items: [
      {
        name: '--skip-update',
        description: 'Skip the automatic Git update check when launching Marinara Engine.',
        type: 'CheckBox',
      },
    ],
  },
  {
    category: 'Environment (.env)',
    sections: [
      {
        section: 'Server & Network',
        items: [
          {
            name: 'PORT',
            description: 'Port for the Marinara Engine HTTP server.',
            type: 'Number',
            defaultValue: 7860,
            numberMin: 1,
            numberMax: 65535,
          },
          {
            name: 'HOST',
            description: 'Bind host (127.0.0.1 for local only, 0.0.0.0 to allow LAN access).',
            type: 'Input',
            defaultValue: '127.0.0.1',
          },
          {
            name: 'AUTO_OPEN_BROWSER',
            description: 'Open Marinara Engine in your external system browser on startup.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'AUTO_UPDATE_ENABLED',
            description: 'Allow start.bat / start.sh to auto-update from Git on launch.',
            type: 'DropDown',
            defaultValue: 'true',
            values: BOOL_TRUE_VALUES,
          },
          {
            name: 'MARINARA_NOTICES_ENABLED',
            description: 'Check GitHub notices.json at startup and hourly for security notices.',
            type: 'DropDown',
            defaultValue: 'true',
            values: BOOL_TRUE_VALUES,
          },
          {
            name: 'TRUSTED_HOSTS',
            description: 'Comma-separated public or reverse-proxy hostnames accepted by the Host check.',
            type: 'Input',
          },
          {
            name: 'CORS_ORIGINS',
            description: 'Comma-separated extra browser origins allowed to call the API.',
            type: 'Input',
          },
          {
            name: 'CSRF_TRUSTED_ORIGINS',
            description: 'Comma-separated extra trusted browser origins for CSRF checks.',
            type: 'Input',
          },
          {
            name: 'MARINARA_NODE_HEAP_MB',
            description: 'Override Node.js max heap size in MiB (minimum 256).',
            type: 'Number',
            numberMin: 256,
          },
        ],
      },
      {
        section: 'Storage',
        items: [
          {
            name: 'DATA_DIR',
            description: 'Base directory for Marinara Engine user data.',
            type: 'Directory',
            defaultValue: './data',
          },
          {
            name: 'FILE_STORAGE_DIR',
            description: 'Directory for file storage (defaults to DATA_DIR/storage).',
            type: 'Directory',
            defaultValue: './data/storage',
          },
        ],
      },
      {
        section: 'Logging',
        items: [
          {
            name: 'LOG_LEVEL',
            description: 'Server log verbosity level.',
            type: 'DropDown',
            defaultValue: 'warn',
            values: ['warn', 'info', 'error', 'debug', 'trace', 'fatal'],
          },
          {
            name: 'LOG_PRESET',
            description: 'Log preset (prompt-connections focuses on prompt/connection debugging).',
            type: 'DropDown',
            defaultValue: 'default',
            values: ['default', 'prompt-connections'],
          },
          {
            name: 'LOG_DISABLE_REQUEST_LOGGING',
            description: 'Disable routine Fastify per-request access logs.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'LOG_FORMAT',
            description: 'Console log format (pretty or json). Leave empty for automatic.',
            type: 'DropDown',
            defaultValue: 'pretty',
            values: ['pretty', 'json'],
          },
          {
            name: 'LOG_INLINE_MEDIA',
            description: 'How base64 images/files appear in debug logs.',
            type: 'DropDown',
            defaultValue: 'short',
            values: ['short', 'full'],
          },
        ],
      },
      {
        section: 'Access & Security',
        items: [
          {
            name: 'ALLOW_UNAUTHENTICATED_PRIVATE_NETWORK',
            description: 'Allow LAN/private-network clients without setting a login.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'ALLOW_UNAUTHENTICATED_REMOTE',
            description: 'Allow public remote clients without authentication.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'IP_ALLOWLIST',
            description: 'Comma-separated allowed IPs or CIDRs (e.g. 192.168.1.100,10.0.0.0/24).',
            type: 'Input',
          },
          {
            name: 'IP_ALLOWLIST_ENABLED',
            description: 'Enable or temporarily disable IP_ALLOWLIST enforcement.',
            type: 'DropDown',
            defaultValue: 'true',
            values: BOOL_TRUE_VALUES,
          },
          {
            name: 'BASIC_AUTH_USER',
            description: 'Username for HTTP Basic Auth on non-loopback requests.',
            type: 'Input',
          },
          {
            name: 'BASIC_AUTH_PASS',
            description: 'Password for HTTP Basic Auth on non-loopback requests.',
            type: 'Input',
          },
          {
            name: 'BASIC_AUTH_REALM',
            description: 'Realm name shown by the browser Basic Auth prompt.',
            type: 'Input',
            defaultValue: 'Marinara Engine',
          },
          {
            name: 'MARINARA_REQUIRE_ADMIN_SECRET_ON_LOOPBACK',
            description: 'Require ADMIN_SECRET even for privileged requests from localhost.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
        ],
      },
      {
        section: 'SSL / TLS',
        items: [
          {
            name: 'SSL_CERT',
            description: 'Path to SSL certificate file (set both SSL_CERT and SSL_KEY for HTTPS).',
            type: 'File',
          },
          {
            name: 'SSL_KEY',
            description: 'Path to SSL private key file.',
            type: 'File',
          },
        ],
      },
      {
        section: 'Features & Optional Runtime',
        items: [
          {
            name: 'SIDECAR_RUNTIME_INSTALL_ENABLED',
            description: 'Allow installing built-in local model runtimes from Settings.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'BACKGROUNDREMOVER_AUTO_INSTALL',
            description: 'Auto-install optional AI sprite background remover on launch (large ML download).',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'SPRITE_BACKGROUND_REMOVAL_ENGINE',
            description: 'Engine used to remove sprite backgrounds.',
            type: 'DropDown',
            defaultValue: 'auto',
            values: ['auto', 'builtin', 'backgroundremover'],
          },
          {
            name: 'PROVIDER_LOCAL_URLS_ENABLED',
            description: 'Allow chat provider connections targeting local/private URLs.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'IMAGE_LOCAL_URLS_ENABLED',
            description: 'Allow image provider connections targeting local/private URLs.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'TTS_LOCAL_URLS_ENABLED',
            description: 'Allow TTS provider connections targeting local/private URLs.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'STT_LOCAL_URLS_ENABLED',
            description: 'Allow STT provider connections targeting local/private URLs.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'MULTIPLAYER_ENABLED',
            description: 'Enable optional shared multiplayer room listener support.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'ENABLE_CUSTOM_AGENT_REPOS',
            description: 'Allow adding unvetted GitHub agent repositories.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'ENABLE_EXTERNAL_EXTENSIONS',
            description: 'First gate for importing third-party Personal Extensions.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
          {
            name: 'CUSTOM_TOOL_SCRIPT_ENABLED',
            description: 'Enable sandboxed custom JavaScript script tools.',
            type: 'DropDown',
            defaultValue: 'false',
            values: BOOL_FALSE_VALUES,
          },
        ],
      },
      {
        section: 'Timeouts',
        items: [
          {
            name: 'CHAT_GENERATION_TIMEOUT_MS',
            description: 'Conversation, Roleplay, and Game provider timeout in milliseconds.',
            type: 'Number',
            defaultValue: 300000,
            numberMin: 10000,
            numberMax: 3600000,
          },
          {
            name: 'AGENT_CALL_TIMEOUT_MS',
            description: 'Maximum silence before or during an agent LLM call in milliseconds.',
            type: 'Number',
            defaultValue: 300000,
            numberMin: 10000,
            numberMax: 3600000,
          },
          {
            name: 'EMBEDDING_TIMEOUT_MS',
            description: 'Timeout for lorebook embedding/vectorization requests in milliseconds.',
            type: 'Number',
            defaultValue: 300000,
            numberMin: 10000,
            numberMax: 3600000,
          },
          {
            name: 'FALLBACK_FIRST_OUTPUT_TIMEOUT_MS',
            description: 'Wait time in milliseconds before switching to a fallback model.',
            type: 'Number',
            defaultValue: 90000,
            numberMin: 10000,
            numberMax: 3600000,
          },
          {
            name: 'IMAGE_GEN_TIMEOUT_MS',
            description: 'Image generation provider timeout in milliseconds.',
            type: 'Number',
            defaultValue: 1800000,
            numberMin: 10000,
          },
          {
            name: 'COMFYUI_GEN_TIMEOUT',
            description: 'ComfyUI polling timeout in seconds.',
            type: 'Number',
            defaultValue: 2400,
            numberMin: 10,
          },
        ],
      },
    ],
  },
];

export default marinaraEngineArguments;
