import {ArgumentsData} from '../../../../../src/common/types/plugins/modules';

/* eslint max-len: 0 */

const aiToolkitArguments: ArgumentsData = [
  {
    category: 'Environment Variables',
    sections: [
      {
        section: 'Network & Server',
        items: [
          {
            name: 'PORT',
            description: 'Custom port for the Next.js web interface (default: 8675).',
            type: 'Number',
            defaultValue: 8675,
            numberMin: 1,
            numberMax: 65535,
          },
          {
            name: 'AI_TOOLKIT_FILE_SERVER_WORKERS',
            description:
              'Number of file-server cluster workers for parallel downloads and thumbnails (default: min(4, CPU cores)).',
            type: 'Number',
            numberMin: 1,
            numberMax: 64,
          },
          {
            name: 'AI_TOOLKIT_DB_JOURNAL_MODE',
            description:
              'SQLite journal mode for the main database (default: WAL; use DELETE on network filesystems where WAL is unsupported).',
            type: 'DropDown',
            values: ['WAL', 'DELETE', 'TRUNCATE', 'PERSIST', 'MEMORY', 'OFF'],
            defaultValue: 'WAL',
          },
          {
            name: 'AI_TOOLKIT_DISABLE_MONITOR',
            description: 'Set to 1 to disable the background GPU and system stats monitor.',
            type: 'DropDown',
            values: ['0', '1'],
            defaultValue: '0',
          },
        ],
      },
      {
        section: 'Paths',
        items: [
          {
            name: 'MODELS_PATH',
            description:
              'Custom directory for storing downloaded models (overrides the UI setting; defaults to <toolkit>/models).',
            type: 'Directory',
          },
        ],
      },
      {
        section: 'Security & Access',
        items: [
          {
            name: 'AI_TOOLKIT_AUTH',
            description:
              'Set an authentication token to secure the UI. This token will be required to access the web interface. ' +
              'Highly recommended when hosting on cloud providers or any network that is not secure.',
            type: 'Input',
          },
          {
            name: 'AI_TOOLKIT_READ_SECRET',
            description: 'Secret used to sign read keys for media and file URLs when authentication is enabled.',
            type: 'Input',
          },
          {
            name: 'AI_TOOLKIT_DISABLE_READ_PROTECTION',
            description: 'Set to 1 to disable read-key protection on media/file URLs when AI_TOOLKIT_AUTH is enabled.',
            type: 'DropDown',
            values: ['0', '1'],
            defaultValue: '0',
          },
          {
            name: 'HF_TOKEN',
            description: 'Hugging Face user access token for downloading gated models and datasets.',
            type: 'Input',
          },
        ],
      },
      {
        section: 'Ostris Cloud',
        items: [
          {
            name: 'OSTRIS_CLOUD_APP_URL',
            description: 'Ostris Cloud application URL for cloud training integration.',
            type: 'Input',
          },
          {
            name: 'OSTRIS_CLOUD_API_KEY',
            description: 'Ostris Cloud API key for authenticating cloud training requests.',
            type: 'Input',
          },
        ],
      },
    ],
  },
];

export default aiToolkitArguments;
