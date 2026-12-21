import {ArgumentsData} from '../../../../../src/common/types/plugins/modules';

/* eslint max-len: 0 */

const loraManagerArguments: ArgumentsData = [
  {
    category: 'Command Line Arguments',
    sections: [
      {
        section: 'Network',
        items: [
          {
            name: '--host',
            description: 'Specify the IP address to listen on (default: 127.0.0.1)',
            type: 'Input',
            defaultValue: '127.0.0.1',
          },
          {
            name: '--port',
            description: 'Set the listen port (default: 8188)',
            type: 'Number',
            defaultValue: 8188,
            numberMin: 1,
            numberMax: 65535,
          },
        ],
      },
      {
        section: 'Storage & Logging',
        items: [
          {
            name: '--settings-path',
            description:
              'Explicit settings directory (settings.json, cache/, wildcards/, backups/, logs/, stats/). ' +
              'Overrides portable mode and the default user config dir.',
            type: 'Directory',
          },
          {
            name: '--log-level',
            description: 'Set logging level for the standalone server (default: INFO)',
            type: 'DropDown',
            values: ['DEBUG', 'INFO', 'WARNING', 'ERROR', 'CRITICAL'],
            defaultValue: 'INFO',
          },
          {
            name: '--verbose',
            description: 'Enable verbose logging (equivalent to --log-level DEBUG)',
            type: 'CheckBox',
          },
        ],
      },
    ],
  },
];

export default loraManagerArguments;
