import {ArgumentsData} from '../../../../../src/common/types/plugins/modules';

const langflowArguments: ArgumentsData = [
  {
    category: 'General',
    sections: [
      {
        section: 'Server & Execution',
        items: [
          {
            name: 'PORT',
            description: 'The HTTP port Langflow runs on',
            type: 'Number',
            defaultValue: 7860,
            numberMin: 1,
            numberMax: 65535,
          },
          {
            name: 'HOST',
            description: 'The host address to bind the server to',
            type: 'Input',
            defaultValue: '127.0.0.1',
          },
          {
            name: '--deployment-profile',
            description: "Deployment profile: 'dev' or 'prod' (runs fail-loud production infrastructure checks)",
            type: 'DropDown',
            values: ['dev', 'prod'],
            defaultValue: 'dev',
          },
          {
            name: '--open-browser',
            description: 'Open the browser automatically after starting the server',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: '--backend-only',
            description: 'Run only the backend server without serving frontend assets',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: '--dev',
            description: 'Run in development mode (may contain experimental features)',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: '--frontend-path',
            description: 'Path to custom frontend directory containing build files',
            type: 'Directory',
          },
          {
            name: '--store',
            description: 'Enables store features',
            type: 'CheckBox',
          },
          {
            name: '--auto-saving',
            description: 'Defines if auto save is enabled',
            type: 'CheckBox',
          },
          {
            name: '--auto-saving-interval',
            description: 'Debounce time for auto save in milliseconds',
            type: 'Number',
            numberMin: 0,
          },
          {
            name: '--max-file-size-upload',
            description: 'Maximum file size allowed for upload in MB',
            type: 'Number',
            numberMin: 1,
          },
          {
            name: '--health-check-max-retries',
            description: 'Number of retries for the server health check',
            type: 'Number',
            numberMin: 0,
          },
          {
            name: '--webhook-polling-interval',
            description: 'Polling interval for webhooks in seconds',
            type: 'Number',
            numberMin: 0,
            defaultValue: 0,
          },
          {
            name: 'LANGFLOW_ROOT_PATH',
            description: 'ASGI root path prefix when running behind a reverse proxy (e.g. /langflow)',
            type: 'Input',
          },
          {
            name: 'LANGFLOW_EVENT_DELIVERY',
            description: 'Event delivery mode for flow builds',
            type: 'DropDown',
            values: ['streaming', 'polling', 'direct'],
            defaultValue: 'streaming',
          },
          {
            name: 'LANGFLOW_WORKFLOW_EXECUTION_TIMEOUT',
            description: 'Maximum timeout in seconds for workflow execution',
            type: 'Number',
            defaultValue: 300,
            numberMin: 1,
          },
          {
            name: 'LANGFLOW_BACKGROUND_BACKEND',
            description: 'Background execution backend mode (scaled requires separate worker processes)',
            type: 'DropDown',
            values: ['default', 'scaled'],
            defaultValue: 'default',
          },
          {
            name: 'LANGFLOW_LISTENERS_MODE',
            description: 'Trigger listener process mode',
            type: 'DropDown',
            values: ['off', 'subprocess'],
            defaultValue: 'off',
          },
        ],
      },
      {
        section: 'Logging & Environment',
        items: [
          {
            name: 'LANGFLOW_LOG_LEVEL',
            description: 'Set logging level for Langflow backend',
            type: 'DropDown',
            values: ['debug', 'info', 'warning', 'error', 'critical'],
            defaultValue: 'info',
          },
          {
            name: 'LANGFLOW_ENV_FILE',
            description: 'Path to custom .env file',
            type: 'File',
          },
          {
            name: 'LANGFLOW_COMPONENTS_PATH',
            description: 'Path to custom components directory',
            type: 'Directory',
          },
          {
            name: '--log-file',
            description: 'Path to the log file',
            type: 'File',
          },
          {
            name: '--log-rotation',
            description: 'Log rotation rule (e.g. 10 MB or 1 day)',
            type: 'Input',
          },
          {
            name: 'DO_NOT_TRACK',
            description: 'Opt out of anonymous telemetry usage data collection',
            type: 'CheckBox',
            defaultValue: false,
          },
        ],
      },
      {
        section: 'Performance & SSL',
        items: [
          {
            name: '--workers',
            description: 'Number of worker processes',
            type: 'Number',
            numberMin: 1,
          },
          {
            name: '--worker-timeout',
            description: 'Worker process timeout in seconds',
            type: 'Number',
            numberMin: 1,
          },
          {
            name: '--ssl-cert-file-path',
            description: 'Defines the SSL certificate file path',
            type: 'File',
          },
          {
            name: '--ssl-key-file-path',
            description: 'Defines the SSL key file path',
            type: 'File',
          },
          {
            name: 'LANGFLOW_SSL_CERT_HOSTNAME',
            description: 'Certificate hostname for internal HTTPS calls when backend cert uses a DNS name',
            type: 'Input',
          },
        ],
      },
    ],
  },
  {
    category: 'Database & Storage',
    sections: [
      {
        section: 'Database Configuration',
        items: [
          {
            name: 'LANGFLOW_DATABASE_URL',
            description: 'Database connection URL (SQLite or PostgreSQL)',
            type: 'Input',
            defaultValue: 'sqlite:///./langflow.db',
          },
          {
            name: 'LANGFLOW_CONFIG_DIR',
            description: 'Directory where files, logs, and database are stored',
            type: 'Directory',
          },
          {
            name: 'LANGFLOW_SAVE_DB_IN_CONFIG_DIR',
            description: 'Save database in the config directory instead of package directory',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'LANGFLOW_DATABASE_CONNECTION_RETRY',
            description: 'Retry database connection if initial attempt fails',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'LANGFLOW_POOL_SIZE',
            description: 'Number of database connections to keep open in the pool',
            type: 'Number',
            defaultValue: 20,
            numberMin: 1,
          },
          {
            name: 'LANGFLOW_MAX_OVERFLOW',
            description: 'Maximum additional database connections allowed beyond pool size',
            type: 'Number',
            defaultValue: 30,
            numberMin: 0,
          },
          {
            name: 'LANGFLOW_DB_CONNECT_TIMEOUT',
            description: 'Seconds to wait before timing out on database connection or lock',
            type: 'Number',
            defaultValue: 30,
            numberMin: 1,
          },
          {
            name: 'LANGFLOW_STORE_ENVIRONMENT_VARIABLES',
            description: 'Store environment variables securely in the database',
            type: 'CheckBox',
          },
        ],
      },
      {
        section: 'File Storage',
        items: [
          {
            name: 'LANGFLOW_STORAGE_TYPE',
            description: 'File storage backend type',
            type: 'DropDown',
            values: ['local', 's3'],
            defaultValue: 'local',
          },
          {
            name: 'LANGFLOW_OBJECT_STORAGE_BUCKET_NAME',
            description: 'Object storage bucket name when storage type is s3',
            type: 'Input',
            defaultValue: 'langflow-bucket',
          },
          {
            name: 'LANGFLOW_OBJECT_STORAGE_PREFIX',
            description: 'Key prefix inside the object storage bucket',
            type: 'Input',
            defaultValue: 'files',
          },
        ],
      },
    ],
  },
  {
    category: 'Authentication & Security',
    sections: [
      {
        section: 'Authentication',
        items: [
          {
            name: 'LANGFLOW_AUTO_LOGIN',
            description: 'Enable automatic login without credentials',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'LANGFLOW_SUPERUSER',
            description: 'Superuser username for administrative login',
            type: 'Input',
          },
          {
            name: 'LANGFLOW_SUPERUSER_PASSWORD',
            description: 'Superuser password for administrative login',
            type: 'Input',
          },
          {
            name: 'LANGFLOW_ENABLE_SUPERUSER_CLI',
            description: 'Allow superuser creation via CLI',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'LANGFLOW_API_KEY_SOURCE',
            description: 'Source for validating API keys (database or environment variable)',
            type: 'DropDown',
            values: ['db', 'env'],
            defaultValue: 'db',
          },
          {
            name: 'LANGFLOW_API_KEY',
            description: "Static API key when LANGFLOW_API_KEY_SOURCE is set to 'env'",
            type: 'Input',
          },
          {
            name: '--remove-api-keys',
            description: 'Remove API keys from projects saved in the database',
            type: 'CheckBox',
          },
        ],
      },
      {
        section: 'Security & Rate Limiting',
        items: [
          {
            name: 'LANGFLOW_RATE_LIMIT_ENABLED',
            description: 'Enable API rate limiting',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'LANGFLOW_RATE_LIMIT_PER_MINUTE',
            description: 'Number of login attempts allowed per minute per IP',
            type: 'Number',
            defaultValue: 5,
            numberMin: 1,
          },
          {
            name: 'LANGFLOW_PUBLIC_FLOW_RATE_LIMIT_PER_MINUTE',
            description: 'Number of anonymous public-flow runs allowed per minute per IP',
            type: 'Number',
            defaultValue: 20,
            numberMin: 1,
          },
          {
            name: 'LANGFLOW_RATE_LIMIT_STORAGE_URI',
            description: 'Storage backend for rate limit counters (memory:// or redis://host:port)',
            type: 'Input',
            defaultValue: 'memory://',
          },
          {
            name: 'LANGFLOW_RATE_LIMIT_TRUST_PROXY',
            description: 'Trust X-Forwarded-For header for client IP when behind a trusted proxy',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'LANGFLOW_CORS_ORIGINS',
            description: 'Allowed CORS origins (comma-separated or *)',
            type: 'Input',
            defaultValue: '*',
          },
          {
            name: 'LANGFLOW_CORS_ALLOW_CREDENTIALS',
            description: 'Allow credentials in CORS requests',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'LANGFLOW_SSRF_PROTECTION_ENABLED',
            description: 'Block requests to private IP ranges, localhost, and cloud metadata endpoints',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'LANGFLOW_SSRF_ALLOWED_HOSTS',
            description: 'Comma-separated list of allowed hosts/IPs/CIDRs when SSRF protection is enabled',
            type: 'Input',
          },
          {
            name: 'LANGFLOW_ALLOW_CUSTOM_COMPONENTS',
            description: 'Allow execution of custom user-defined Python components',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'LANGFLOW_RESTRICT_LOCAL_FILE_ACCESS',
            description: 'Restrict components from accessing arbitrary local files outside storage',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'LANGFLOW_SANDBOX_BACKEND',
            description: 'Code execution sandbox backend (e.g. none)',
            type: 'Input',
            defaultValue: 'none',
          },
          {
            name: 'LANGFLOW_TWEAKS_POLICY',
            description: 'Policy governing runtime flow tweaks passed via API',
            type: 'DropDown',
            values: ['permissive', 'declared', 'off'],
            defaultValue: 'permissive',
          },
        ],
      },
    ],
  },
  {
    category: 'Cache & Queue',
    sections: [
      {
        section: 'Cache & Job Queue',
        items: [
          {
            name: 'LANGFLOW_CACHE_TYPE',
            description: 'Cache storage backend type',
            type: 'DropDown',
            values: ['async', 'memory', 'redis'],
            defaultValue: 'async',
          },
          {
            name: 'LANGFLOW_CACHE_EXPIRE',
            description: 'Cache expiration TTL in seconds',
            type: 'Number',
            defaultValue: 3600,
            numberMin: 1,
          },
          {
            name: 'LANGFLOW_CACHE_DIR',
            description: 'Directory used for cross-worker flow event cache storage',
            type: 'Directory',
          },
          {
            name: '--cache',
            description: 'LangChain cache type to use',
            type: 'DropDown',
            values: ['InMemoryCache', 'SQLiteCache'],
          },
          {
            name: 'LANGFLOW_JOB_QUEUE_TYPE',
            description: 'Job queue type for background task execution (redis required for multi-worker)',
            type: 'DropDown',
            values: ['asyncio', 'redis'],
            defaultValue: 'asyncio',
          },
          {
            name: 'LANGFLOW_REDIS_URL',
            description: 'Full Redis connection URL for cache',
            type: 'Input',
          },
          {
            name: 'LANGFLOW_REDIS_HOST',
            description: 'Redis server hostname for cache and queue',
            type: 'Input',
            defaultValue: 'localhost',
          },
          {
            name: 'LANGFLOW_REDIS_PORT',
            description: 'Redis server port',
            type: 'Number',
            defaultValue: 6379,
            numberMin: 1,
            numberMax: 65535,
          },
          {
            name: 'LANGFLOW_REDIS_DB',
            description: 'Redis database index',
            type: 'Number',
            defaultValue: 0,
            numberMin: 0,
          },
          {
            name: 'LANGFLOW_REDIS_CACHE_EXPIRE',
            description: 'Redis cache expiration TTL in seconds',
            type: 'Number',
            defaultValue: 3600,
            numberMin: 1,
          },
          {
            name: 'LANGFLOW_REDIS_QUEUE_URL',
            description: 'Full Redis connection URL for the job queue',
            type: 'Input',
          },
          {
            name: 'LANGFLOW_REDIS_QUEUE_DB',
            description: 'Redis database index for the job queue',
            type: 'Number',
            defaultValue: 1,
            numberMin: 0,
          },
          {
            name: 'LANGFLOW_DANGEROUSLY_ALLOW_MULTI_WORKER_WITHOUT_SHARED_QUEUE',
            description: 'Allow starting multiple workers with the in-memory asyncio queue (unsupported for UI/SSE)',
            type: 'CheckBox',
            defaultValue: false,
          },
        ],
      },
    ],
  },
  {
    category: 'MCP',
    sections: [
      {
        section: 'Model Context Protocol',
        items: [
          {
            name: 'LANGFLOW_MCP_SERVER_ENABLED',
            description: 'Enable exposing Langflow projects as MCP servers',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'LANGFLOW_MCP_SSE_ENABLED',
            description: 'Enable SSE transport for MCP server endpoints',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'LANGFLOW_MCP_BASE_URL',
            description: 'Base URL override for MCP server endpoints',
            type: 'Input',
          },
          {
            name: 'LANGFLOW_MCP_SERVER_TIMEOUT',
            description: 'Timeout in seconds for MCP server operations',
            type: 'Number',
            defaultValue: 60,
            numberMin: 1,
          },
          {
            name: 'LANGFLOW_MCP_TOOL_EXECUTION_TIMEOUT',
            description: 'Timeout in seconds for executing MCP tools',
            type: 'Number',
            defaultValue: 180,
            numberMin: 1,
          },
          {
            name: 'LANGFLOW_MCP_COMPOSER_ENABLED',
            description: 'Enable MCP composer feature in MCP projects',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'LANGFLOW_MCP_SESSION_CLEANUP_INTERVAL',
            description: 'Interval in seconds to scan for and reap idle MCP sessions (minimum 30)',
            type: 'Number',
            defaultValue: 120,
            numberMin: 30,
          },
          {
            name: 'LANGFLOW_MCP_SESSION_IDLE_TIMEOUT',
            description: 'Seconds of inactivity before closing an idle MCP session',
            type: 'Number',
            defaultValue: 400,
            numberMin: 1,
          },
          {
            name: 'LANGFLOW_MCP_MAX_SESSIONS_PER_SERVER',
            description: 'Maximum concurrent live sessions per MCP server URL/command',
            type: 'Number',
            defaultValue: 10,
            numberMin: 1,
          },
          {
            name: 'LANGFLOW_MCP_SERVERS_LOCKED',
            description: 'Lock MCP server configuration changes',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'LANGFLOW_A2A_ENABLED',
            description: 'Enable Agent-to-Agent (A2A) protocol endpoints',
            type: 'CheckBox',
            defaultValue: false,
          },
        ],
      },
    ],
  },
  {
    category: 'Observability',
    sections: [
      {
        section: 'Metrics & Audit',
        items: [
          {
            name: 'LANGFLOW_PROMETHEUS_ENABLED',
            description: 'Expose Prometheus metrics endpoint',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'LANGFLOW_PROMETHEUS_PORT',
            description: 'Port on which Prometheus metrics are exposed',
            type: 'Number',
            defaultValue: 9090,
            numberMin: 1,
            numberMax: 65535,
          },
          {
            name: 'LANGFLOW_AUDIT_ENABLED',
            description: 'Record append-only audit events for Flow and Project operations',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'LANGFLOW_AUDIT_RETENTION_DAYS',
            description: 'Number of days to keep audit events (0 keeps forever)',
            type: 'Number',
            defaultValue: 90,
            numberMin: 0,
          },
        ],
      },
    ],
  },
];

export default langflowArguments;
