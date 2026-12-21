import {ArgumentsData} from '../../../../../src/common/types/plugins/modules';

/* eslint max-len: 0 */

const llamaFactoryArguments: ArgumentsData = [
  {
    category: 'Environment Variables',
    sections: [
      {
        section: 'Web UI & Server Options',
        items: [
          {
            name: 'GRADIO_SERVER_NAME',
            description:
              'Set the host address for the Gradio web UI server (default: 0.0.0.0, or [::] when GRADIO_IPV6=1).',
            defaultValue: '0.0.0.0',
            type: 'Input',
          },
          {
            name: 'GRADIO_SERVER_PORT',
            description: 'Set the port number for the Gradio server (default 7860).',
            defaultValue: 7860,
            type: 'Number',
            numberMin: 1,
            numberMax: 65535,
          },
          {
            name: 'GRADIO_SHARE',
            description: 'Set to 1 to share the Gradio interface publicly via a shareable URL.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'GRADIO_IPV6',
            description: 'Set to 1 to enable IPv6 network support for the Gradio server.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'ALLOW_LOCAL_FILES',
            description: 'Set to 1 to allow accessing local files via the web UI and API.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'API_VERBOSE',
            description: 'Set to 1 to enable verbose logging for the API server.',
            defaultValue: '',
            type: 'Input',
          },
        ],
      },
      {
        section: 'Hub & Hardware Options',
        items: [
          {
            name: 'USE_MODELSCOPE_HUB',
            description: 'Set to 1 to download models and datasets from ModelScope Hub instead of Hugging Face.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'USE_OPENMIND_HUB',
            description: 'Set to 1 to download models and datasets from Modelers Hub (OpenMind).',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'CUDA_VISIBLE_DEVICES',
            description: 'Specify GPU device indices to utilize for training/inference (e.g., 0 or 0,1).',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'DISABLE_VERSION_CHECK',
            description: 'Set to 1 to bypass library and dependency version checks.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'ALLOW_EXTRA_KEYS',
            description: 'Set to 1 to allow unrecognized extra keys in configuration files.',
            defaultValue: '',
            type: 'Input',
          },
        ],
      },
      {
        section: 'Backend & Training Acceleration',
        items: [
          {
            name: 'USE_V1',
            description: 'Set to 1 to use the experimental LLaMA-Factory v1 launcher and engine.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'USE_RAY',
            description: 'Set to 1 to enable Ray distributed framework backend for training.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'USE_KT',
            description: 'Set to 1 to enable KTransformers SFT backend engine.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'USE_MCA',
            description: 'Set to 1 to enable Megatron-core training backend with mcore_adapter.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'USE_MEGATRON_BRIDGE',
            description: 'Set to 1 to enable Megatron-Bridge training backend (forces torchrun).',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'ACCELERATE_USE_FSDP',
            description: 'Set to 1 to enable PyTorch FSDP via Accelerate.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'FORCE_TORCHRUN',
            description: 'Set to 1 to force using torchrun for multi-GPU distributed training.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'OPTIM_TORCH',
            description:
              'Optimize PyTorch CUDA memory allocator (expandable_segments:True; enabled by default, set to 0 to disable).',
            defaultValue: '1',
            type: 'Input',
          },
        ],
      },
      {
        section: 'Multimodal Placeholders',
        items: [
          {
            name: 'IMAGE_PLACEHOLDER',
            description: 'Specify a custom placeholder token for image inputs in multimodal prompts.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'AUDIO_PLACEHOLDER',
            description: 'Specify a custom placeholder token for audio inputs in multimodal prompts.',
            defaultValue: '',
            type: 'Input',
          },
          {
            name: 'VIDEO_PLACEHOLDER',
            description: 'Specify a custom placeholder token for video inputs in multimodal prompts.',
            defaultValue: '',
            type: 'Input',
          },
        ],
      },
    ],
  },
];

export default llamaFactoryArguments;
