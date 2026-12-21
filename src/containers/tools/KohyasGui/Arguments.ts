import {ArgumentsData} from '../../../../../src/common/types/plugins/modules';

const bmaltaisArguments: ArgumentsData = [
  {
    category: 'Command Line Arguments',
    items: [
      {
        name: '--config',
        description: 'Path to the toml config file for interface defaults',
        type: 'File',
        defaultValue: './config.toml',
      },
      {
        name: '--debug',
        description: 'Enable debug mode.',
        type: 'CheckBox',
      },
      {
        name: '--listen',
        description: 'Specify the IP address to listen on for connections to Gradio.',
        type: 'Input',
        defaultValue: '127.0.0.1',
      },
      {
        name: '--username',
        description: 'Set a username for authentication.',
        type: 'Input',
        defaultValue: '',
      },
      {
        name: '--password',
        description: 'Set a password for authentication.',
        type: 'Input',
        defaultValue: '',
      },
      {
        name: '--server_port',
        description: 'Port to run the server listener on (0 for default Gradio port 7860).',
        type: 'Number',
        defaultValue: 0,
        numberMin: 0,
        numberMax: 65535,
      },
      {
        name: '--inbrowser',
        description: 'Open the Gradio UI in a web browser.',
        type: 'CheckBox',
      },
      {
        name: '--share',
        description: 'Share the Gradio UI.',
        type: 'CheckBox',
      },
      {
        name: '--headless',
        description: 'Hide local GUI file/folder dialogs when running in a headless environment.',
        type: 'CheckBox',
      },
      {
        name: '--language',
        description: 'Set custom language',
        type: 'Input',
      },
      {
        name: '--use-ipex',
        description: 'Use IPEX environment.',
        type: 'CheckBox',
      },
      {
        name: '--use-rocm',
        description: 'Use ROCm environment.',
        type: 'CheckBox',
      },
      {
        name: '--do_not_use_shell',
        description: 'Accepted for compatibility; has no effect because commands never use a shell.',
        type: 'CheckBox',
      },
      {
        name: '--do_not_share',
        description: 'Do not share the Gradio UI.',
        type: 'CheckBox',
      },
      {
        name: '--root_path',
        description: '`root_path` for Gradio to enable reverse proxy support. e.g. /kohya_ss',
        type: 'Input',
      },
      {
        name: '--requirements',
        description: 'Requirements file to use for validation.',
        type: 'File',
      },
      {
        name: '--noverify',
        description: 'Disable requirements verification.',
        type: 'CheckBox',
      },
      {
        name: '--classic',
        description: 'Open the classic GUI (v27 and older).',
        type: 'CheckBox',
      },
    ],
  },
  {
    category: 'Environment Variables',
    items: [
      {
        name: 'TF_ENABLE_ONEDNN_OPTS',
        description: 'Enable or disable TensorFlow C++ oneDNN optimizations (default: 0).',
        type: 'DropDown',
        values: ['0', '1'],
        defaultValue: '0',
      },
      {
        name: 'TF_CPP_MIN_LOG_LEVEL',
        description: 'Set TensorFlow C++ logging level (0=all, 1=no INFO, 2=no WARNING, 3=no ERROR).',
        type: 'DropDown',
        values: [
          {value: '0', description: '0 (All logs)'},
          {value: '1', description: '1 (Filter INFO)'},
          {value: '2', description: '2 (Filter WARNING)'},
          {value: '3', description: '3 (Filter ERROR)'},
        ],
        defaultValue: '2',
      },
      {
        name: 'TENSORBOARD_PORT',
        description: 'Specify custom port for TensorBoard server instance.',
        type: 'Number',
        defaultValue: 6006,
        numberMin: 1,
        numberMax: 65535,
      },
      {
        name: 'TENSORBOARD_HOST',
        description: 'Specify custom host IP address for TensorBoard.',
        type: 'Input',
      },
      {
        name: 'HF_HOME',
        description: 'Custom cache and home directory for HuggingFace assets and models.',
        type: 'Directory',
      },
      {
        name: 'LOG_LEVEL',
        description: 'Logging level for setup and environment validation.',
        type: 'DropDown',
        values: ['DEBUG', 'INFO', 'WARNING', 'ERROR'],
        defaultValue: 'INFO',
      },
    ],
  },
];

export default bmaltaisArguments;
