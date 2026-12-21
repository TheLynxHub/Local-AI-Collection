import {ArgumentsData} from '../../../../../src/common/types/plugins/modules';

const invokeArguments: ArgumentsData = [
  {
    category: 'Command Line Arguments',
    sections: [
      {
        section: 'Network & Server',
        items: [
          {
            name: 'host',
            description: 'IP address to bind to. Use 0.0.0.0 to serve to your local network.',
            type: 'Input',
            defaultValue: '127.0.0.1',
          },
          {
            name: 'port',
            description: 'Port to bind to.',
            type: 'Number',
            defaultValue: 9090,
            numberMin: 1,
            numberMax: 65535,
          },
          {
            name: 'allow_origins',
            description: 'Allowed CORS origins.',
            type: 'Input',
          },
          {
            name: 'allow_credentials',
            description: 'Allow CORS credentials.',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'allow_methods',
            description: 'Methods allowed for CORS.',
            type: 'Input',
            defaultValue: "['*']",
          },
          {
            name: 'allow_headers',
            description: 'Headers allowed for CORS.',
            type: 'Input',
            defaultValue: "['*']",
          },
          {
            name: 'ssl_certfile',
            description: 'SSL certificate file for HTTPS. See https://www.uvicorn.org/settings/#https.',
            type: 'File',
          },
          {
            name: 'ssl_keyfile',
            description: 'SSL key file for HTTPS. See https://www.uvicorn.org/settings/#https.',
            type: 'File',
          },
          {
            name: 'base_url',
            description: 'Public base path when running behind a reverse proxy under a sub-path, e.g. /invoke.',
            type: 'Input',
          },
          {
            name: 'forwarded_allow_ips',
            description: 'Comma-separated list of IPs (or *) allowed to set X-Forwarded-* headers.',
            type: 'Input',
            defaultValue: '127.0.0.1',
          },
          {
            name: 'http_compression_level',
            description:
              'Gzip compression level for HTTP API responses (0 disables compression, 1 fastest, 9 smallest).',
            type: 'Number',
            defaultValue: 9,
            numberMin: 0,
            numberMax: 9,
          },
          {
            name: 'show_donation_link',
            description: 'Show the Donate to InvokeAI link in the frontend menus.',
            type: 'CheckBox',
            defaultValue: true,
          },
        ],
      },
      {
        section: 'Multiuser',
        items: [
          {
            name: 'multiuser',
            description:
              'Enable multiuser support (default). Requires user authentication and authorization;' +
              ' set false for single-user mode.',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'strict_password_checking',
            description: 'Enforce strict password requirements in multi-user mode.',
            type: 'CheckBox',
            defaultValue: false,
          },
        ],
      },
      {
        section: 'Directories',
        items: [
          {
            name: 'models_dir',
            description: 'Path to the models directory.',
            type: 'Directory',
            defaultValue: 'models',
          },
          {
            name: 'convert_cache_dir',
            description:
              'Path to the converted models cache directory (DEPRECATED, but do not delete because it is' +
              ' needed for migration from previous versions).',
            type: 'Directory',
            defaultValue: 'models/.convert_cache',
          },
          {
            name: 'download_cache_dir',
            description: 'Path to the directory that contains dynamically downloaded models.',
            type: 'Directory',
            defaultValue: 'models/.download_cache',
          },
          {
            name: 'legacy_conf_dir',
            description: 'Path to directory of legacy checkpoint config files.',
            type: 'Directory',
            defaultValue: 'configs',
          },
          {
            name: 'db_dir',
            description: 'Path to InvokeAI databases directory.',
            type: 'Directory',
            defaultValue: 'databases',
          },
          {
            name: 'db_url',
            description: 'URL of a MySQL 8.4+ or MariaDB 10.11+ database to use instead of SQLite in db_dir.',
            type: 'Input',
          },
          {
            name: 'db_synchronous',
            description: 'SQLite durability setting: full (safest) or normal (faster commits under WAL).',
            type: 'DropDown',
            defaultValue: 'full',
            values: ['full', 'normal'],
          },
          {
            name: 'outputs_dir',
            description: 'Path to directory for outputs.',
            type: 'Directory',
            defaultValue: 'outputs',
          },
          {
            name: 'fonts_dir',
            description: 'Path to directory for custom fonts.',
            type: 'Directory',
            defaultValue: 'fonts',
          },
          {
            name: 'fonts_storage_dir',
            description: 'Path to application-managed uploaded fonts.',
            type: 'Directory',
            defaultValue: 'fonts-uploaded',
          },
          {
            name: 'prompt_files_dir',
            description: 'Directory holding prompt list files readable by the Prompts from File node.',
            type: 'Directory',
            defaultValue: 'prompt_files',
          },
          {
            name: 'image_subfolder_strategy',
            description: 'Strategy for organizing images into subfolders.',
            type: 'DropDown',
            defaultValue: 'flat',
            values: ['flat', 'date', 'type', 'hash'],
          },
          {
            name: 'custom_nodes_dir',
            description: 'Path to directory for custom nodes.',
            type: 'Directory',
            defaultValue: 'nodes',
          },
          {
            name: 'style_presets_dir',
            description: 'Path to directory for style presets.',
            type: 'Directory',
            defaultValue: 'style_presets',
          },
          {
            name: 'workflow_thumbnails_dir',
            description: 'Path to directory for workflow thumbnails.',
            type: 'Directory',
          },
        ],
      },
      {
        section: 'Logging',
        items: [
          {
            name: 'log_tokenization',
            description: 'Enable logging of parsed prompt tokens.',
            type: 'CheckBox',
          },
          {
            name: 'log_handlers',
            description: 'Log handler. Valid options are "console", "file=", "syslog=path|address:host:port", "http=".',
            type: 'Input',
            defaultValue: "['console']",
          },
          {
            name: 'log_format',
            description:
              'Log format. Use "plain" for text-only, "color" for colorized output, "legacy" for 2.3-style' +
              ' logging and "syslog" for syslog-style.',
            type: 'DropDown',
            defaultValue: 'color',
            values: ['plain', 'color', 'syslog', 'legacy'],
          },
          {
            name: 'log_level',
            description: 'Emit logging messages at this level or higher.',
            type: 'DropDown',
            defaultValue: 'info',
            values: ['debug', 'info', 'warning', 'error', 'critical'],
          },
          {
            name: 'log_level_network',
            description: "Log level for network-related messages. 'info' and 'debug' are very verbose.",
            type: 'DropDown',
            defaultValue: 'warning',
            values: ['debug', 'info', 'warning', 'error', 'critical'],
          },
          {
            name: 'log_sql',
            description: 'Log SQL queries. log_level must be debug for this to do anything. Extremely verbose.',
            type: 'CheckBox',
          },
        ],
      },
      {
        section: 'Development & Profiling',
        items: [
          {
            name: 'use_memory_db',
            description: 'Use in-memory database. Useful for development.',
            type: 'CheckBox',
          },
          {
            name: 'dev_reload',
            description: 'Automatically reload when Python sources are changed. Does not reload node definitions.',
            type: 'CheckBox',
          },
          {
            name: 'profile_graphs',
            description: 'Enable graph profiling using cProfile.',
            type: 'CheckBox',
          },
          {
            name: 'profile_prefix',
            description: 'An optional prefix for profile output files.',
            type: 'Input',
          },
          {
            name: 'profiles_dir',
            description: 'Path to profiles output directory.',
            type: 'Directory',
            defaultValue: 'profiles',
          },
        ],
      },
      {
        section: 'Memory & Performance',
        items: [
          {
            name: 'max_cache_ram_gb',
            description:
              'The maximum amount of CPU RAM to use for model caching in GB. If unset,' +
              ' the limit will be configured based on the available RAM. It is recommended to leave this unset.',
            type: 'Number',
            numberMin: 0,
          },
          {
            name: 'max_cache_vram_gb',
            description:
              'The amount of VRAM to use for model caching in GB. If unset, the limit' +
              ' will be configured based on the available VRAM and device_working_mem_gb.' +
              ' It is recommended to leave this unset.',
            type: 'Number',
            numberMin: 0,
          },
          {
            name: 'device_working_mem_gb',
            description:
              'The amount of working memory to keep available on the compute device (in GB).' +
              ' Has no effect if running on CPU. If you are experiencing OOM errors, try increasing this value.',
            type: 'Number',
            defaultValue: 3,
            numberMin: 0,
          },
          {
            name: 'reserve_vram_gb',
            description: 'Amount of VRAM (in GB) to subtract from the model cache available memory budget.',
            type: 'Number',
            defaultValue: 0,
            numberMin: 0,
          },
          {
            name: 'log_memory_usage',
            description:
              'If True, a memory snapshot will be captured before and after every model cache operation,' +
              ' and the result will be logged (at debug level). There is a time cost to capturing the' +
              ' memory snapshots, so it is recommended to only enable this feature if you are actively' +
              " inspecting the model cache's behaviour.",
            type: 'CheckBox',
          },
          {
            name: 'model_cache_keep_alive_min',
            description:
              'How long to keep models in cache after last use, in minutes. A value of 0 (the default)' +
              ' means models are kept in cache indefinitely. If no model generations occur within the timeout' +
              ' period, the model cache is cleared using the same logic as the "Clear Model Cache" button.',
            type: 'Number',
            defaultValue: 0,
            numberMin: 0,
          },
          {
            name: 'enable_partial_loading',
            description:
              'Enable partial loading of models. Reduces VRAM requirements (at the cost of slower speed)' +
              ' by streaming the model from RAM to VRAM as needed.',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'keep_ram_copy_of_weights',
            description:
              "Whether to keep a full RAM copy of a model's weights when loaded in VRAM." +
              ' Increases RAM usage but speeds up model switching and LoRA patching.',
            type: 'CheckBox',
          },
          {
            name: 'offload_on_architecture_switch',
            description: 'Move unused models from VRAM to RAM when switching main model architectures on the same GPU.',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'clear_vram_after_session',
            description:
              'Move models from VRAM to RAM after every queue item to return freed memory to the GPU driver.',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'fp8_compute',
            description:
              'Run scaled fp8 checkpoint matmuls on fp8 tensor cores (NVIDIA Ada/SM 8.9+ or supported ROCm).',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'fp8_compute_full_precision_hints',
            description:
              'Honor per-layer full_precision_matrix_mult hints in scaled-fp8 checkpoints when fp8_compute is on.',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'int8_compute',
            description: 'Run int8 convrot quantized builds on int8 tensor cores (NVIDIA SM 8.0+ with Triton).',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'async_weight_streaming',
            description: 'Stream partially loaded model weights from page-locked RAM to GPU asynchronously.',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'pytorch_cuda_alloc_conf',
            description:
              'Configure the Torch CUDA memory allocator (e.g., "backend:cudaMallocAsync").' +
              ' Impacts peak VRAM and performance. Requires experimentation.',
            type: 'Input',
          },
          {
            name: 'device',
            description:
              'Preferred execution device. auto chooses based on hardware and supports cuda:N / xpu:N device numbers.',
            type: 'DropDown',
            defaultValue: 'auto',
            values: ['auto', 'cpu', 'cuda', 'mps', 'xpu', 'cuda:N', 'xpu:N'],
          },
          {
            name: 'generation_devices',
            description: 'Devices for parallel multi-GPU generation ("auto" or list like ["cuda:0", "cuda:1"]).',
            type: 'Input',
            defaultValue: 'auto',
          },
          {
            name: 'offload_text_encoders_to_idle_gpus',
            description: 'Load text encoders onto an idle GPU when running on multiple GPUs.',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'precision',
            description:
              'Floating point precision. float16 will consume half the memory of float32 but produce slightly' +
              ' lower-quality images. The auto setting will guess the proper precision based on your video' +
              ' card and operating system.',
            type: 'DropDown',
            defaultValue: 'auto',
            values: ['auto', 'float16', 'bfloat16', 'float32'],
          },
          {
            name: 'rocm_aotriton_experimental',
            description: 'Use AOTriton fused attention kernels on experimental AMD GPUs (auto, on, or off).',
            type: 'DropDown',
            defaultValue: 'auto',
            values: ['auto', 'on', 'off'],
          },
          {
            name: 'sequential_guidance',
            description:
              'Whether to calculate guidance in serial instead of in parallel, lowering memory requirements.',
            type: 'CheckBox',
          },
          {
            name: 'noise_dtype',
            description: 'Dtype used for seeded noise generation (float32 is cross-platform consistent).',
            type: 'DropDown',
            defaultValue: 'float32',
            values: ['float32', 'float16'],
          },
          {
            name: 'wan_memory_optimization',
            description: 'Enable experimental Wan memory optimizations at the cost of slower generation.',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'pid_memory_optimization',
            description: 'Enable experimental PiD decode memory optimizations (halves peak activation memory).',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'tiny_autoencoder_previews',
            description: 'Render denoising previews using an installed Tiny AutoEncoder instead of linear projection.',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'attention_type',
            description: 'Attention type.',
            type: 'DropDown',
            defaultValue: 'auto',
            values: ['auto', 'normal', 'xformers', 'sliced', 'torch-sdp'],
          },
          {
            name: 'attention_slice_size',
            description: 'Slice size, valid when attention_type=="sliced".',
            type: 'DropDown',
            defaultValue: 'auto',
            values: ['auto', 'balanced', 'max', '1', '2', '3', '4', '5', '6', '7', '8'],
          },
          {
            name: 'attention_backend',
            description: 'Attention kernel for diffusion models (auto, sage, cudnn, flash, efficient, math).',
            type: 'DropDown',
            defaultValue: 'auto',
            values: ['auto', 'sage', 'cudnn', 'flash', 'efficient', 'math'],
          },
          {
            name: 'force_tiled_decode',
            description:
              'Whether to enable tiled VAE decode (reduces memory consumption with some performance penalty).',
            type: 'CheckBox',
          },
          {
            name: 'auto_tiled_decode',
            description:
              'Automatically decode large images in tiles when untiled decode would exceed GPU working memory.',
            type: 'CheckBox',
            defaultValue: true,
          },
        ],
      },
      {
        section: 'Features & Misc',
        items: [
          {
            name: 'patchmatch',
            description: 'Enable patchmatch inpaint code.',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'pil_compress_level',
            description:
              'The compress_level setting of PIL.Image.save(), used for PNG encoding. All settings are lossless.' +
              ' 0 = no compression, 1 = fastest (slightly larger file), 9 = slowest (smallest file). 1 is recommended.',
            type: 'Number',
            defaultValue: 1,
            numberMin: 0,
            numberMax: 9,
          },
          {
            name: 'max_queue_size',
            description: 'Maximum number of items in the session queue.',
            type: 'Number',
            defaultValue: 10000,
            numberMin: 1,
          },
          {
            name: 'session_queue_mode',
            description: "Session queue mode. Use 'FIFO' or 'round_robin'.",
            type: 'DropDown',
            defaultValue: 'round_robin',
            values: ['FIFO', 'round_robin'],
          },
          {
            name: 'max_queue_history',
            description: 'Keep the last N completed, failed, and canceled queue items on startup. 0 prunes all.',
            type: 'Number',
            numberMin: 0,
          },
          {
            name: 'clear_queue_on_startup',
            description: 'Empties session queue on startup.',
            type: 'CheckBox',
          },
          {
            name: 'allow_nodes',
            description: 'List of nodes to allow. Omit to allow all.',
            type: 'Input',
          },
          {
            name: 'deny_nodes',
            description: 'List of nodes to deny. Omit to deny none.',
            type: 'Input',
          },
          {
            name: 'node_cache_size',
            description: 'How many cached nodes to keep in memory.',
            type: 'Number',
            defaultValue: 512,
            numberMin: 0,
          },
          {
            name: 'hashing_algorithm',
            description:
              "Model hashing algorithm for model installs. 'blake3_multi' (SSD), 'blake3_single'" +
              " (HDD). 'random' disables hashing (UUID). Other hashlib algos supported but slower.",
            type: 'DropDown',
            defaultValue: 'blake3_single',
            values: [
              'blake3_multi',
              'blake3_single',
              'random',
              'md5',
              'sha1',
              'sha224',
              'sha256',
              'sha384',
              'sha512',
              'blake2b',
              'blake2s',
              'sha3_224',
              'sha3_256',
              'sha3_384',
              'sha3_512',
              'shake_128',
              'shake_256',
            ],
          },
          {
            name: 'remote_api_tokens',
            description:
              'List of regex/token pairs for model downloads. If URL matches regex, token is used as Bearer token.',
            type: 'Input',
          },
          {
            name: 'scan_models_on_startup',
            description:
              'Scan models directory on startup to register orphaned models. Typically only used with' +
              ' use_memory_db for testing.',
            type: 'CheckBox',
          },
          {
            name: 'allow_private_download_urls',
            description: 'Allow model downloads from loopback, link-local, and private network addresses.',
            type: 'CheckBox',
            defaultValue: false,
          },
          {
            name: 'download_proxy',
            description: 'Optional HTTP proxy URL for model downloads.',
            type: 'Input',
          },
          {
            name: 'unsafe_disable_picklescan',
            description:
              'UNSAFE. Disable the picklescan security check during model installation.' +
              ' Recommended only for development and testing purposes.',
            type: 'CheckBox',
          },
          {
            name: 'allow_unknown_models',
            description:
              'Allow installation of models that cannot be identified. If enabled, models will be marked as' +
              ' unknown in the database with no metadata. If disabled, unknown models' +
              ' will be rejected during installation.',
            type: 'CheckBox',
            defaultValue: true,
          },
        ],
      },
      {
        section: 'Gallery Image Index',
        items: [
          {
            name: 'image_index_enabled',
            description: 'Maintain a semantic embedding index of gallery images and videos for semantic search.',
            type: 'CheckBox',
            defaultValue: true,
          },
          {
            name: 'image_index_model',
            description: 'CLIP Vision or SigLIP model name used to embed gallery images and video thumbnails.',
            type: 'Input',
            defaultValue: 'DFN2B-CLIP-ViT-L-14-39B',
          },
          {
            name: 'image_index_device',
            description: 'Set to cpu to compute image embeddings on CPU without using VRAM during generations.',
            type: 'Input',
          },
          {
            name: 'image_index_batch_size',
            description: 'Number of gallery items embedded per batch by the image index worker.',
            type: 'Number',
            defaultValue: 8,
            numberMin: 1,
          },
        ],
      },
      {
        section: 'External Providers',
        items: [
          {
            name: 'external_gemini_api_key',
            description: 'API key for Gemini image generation.',
            type: 'Input',
          },
          {
            name: 'external_gemini_base_url',
            description: 'Base URL override for Gemini image generation.',
            type: 'Input',
          },
          {
            name: 'external_openai_api_key',
            description: 'API key for OpenAI image generation.',
            type: 'Input',
          },
          {
            name: 'external_openai_base_url',
            description: 'Base URL override for OpenAI image generation.',
            type: 'Input',
          },
          {
            name: 'external_alibabacloud_api_key',
            description: 'API key for Alibaba Cloud DashScope image generation.',
            type: 'Input',
          },
          {
            name: 'external_alibabacloud_base_url',
            description: 'Base URL override for Alibaba Cloud DashScope image generation.',
            type: 'Input',
          },
          {
            name: 'external_atlascloud_api_key',
            description: 'API key for Atlas Cloud image generation.',
            type: 'Input',
          },
          {
            name: 'external_atlascloud_base_url',
            description: 'Base URL override for Atlas Cloud image generation.',
            type: 'Input',
          },
          {
            name: 'external_minimax_api_key',
            description: 'API key for MiniMax image generation.',
            type: 'Input',
          },
          {
            name: 'external_minimax_base_url',
            description: 'Base URL override for MiniMax image generation.',
            type: 'Input',
          },
          {
            name: 'external_seedream_api_key',
            description: 'API key for Seedream image generation.',
            type: 'Input',
          },
          {
            name: 'external_seedream_base_url',
            description: 'Base URL override for Seedream image generation.',
            type: 'Input',
          },
        ],
      },
    ],
  },
];

export default invokeArguments;
