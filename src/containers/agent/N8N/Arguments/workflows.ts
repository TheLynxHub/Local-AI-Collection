/* eslint max-len: 0 */

import {DataSection} from '../../../../../../src/common/types/plugins/modules';

const workflows: DataSection = {
  category: 'Workflows',
  sections: [
    {
      section: 'Workflows',
      items: [
        {
          name: 'N8N_ONBOARDING_FLOW_DISABLED',
          type: 'CheckBox',
          description: 'Whether to disable onboarding tips when creating a new workflow (true) or not (false).',
        },
        {
          name: 'N8N_WORKFLOW_ACTIVATION_BATCH_SIZE',
          type: 'Number',
          defaultValue: 1,
          numberMin: 1,
          description: 'How many workflows to publish simultaneously during startup.',
        },
        {
          name: 'N8N_WORKFLOW_CALLER_POLICY_DEFAULT_OPTION',
          type: 'DropDown',
          defaultValue: 'workflowsFromSameOwner',
          values: ['any', 'none', 'workflowsFromAList', 'workflowsFromSameOwner'],
          description:
            'Which workflows can call a workflow. Options are: any, none, workflowsFromAList, workflowsFromSameOwner. This feature requires Workflow sharing.',
        },
        {
          name: 'N8N_WORKFLOW_TAGS_DISABLED',
          type: 'CheckBox',
          description: 'Whether to disable workflow tags (true) or enable tags (false).',
        },
        {
          name: 'WORKFLOWS_DEFAULT_NAME',
          type: 'Input',
          defaultValue: 'My workflow',
          description: 'The default name used for new workflows.',
        },
        {
          name: 'N8N_WORKFLOW_INDEX_BATCH_SIZE',
          type: 'Number',
          defaultValue: 10,
          numberMin: 1,
          description: 'Number of workflows to process per batch during dependency indexing on startup.',
        },
        {
          name: 'N8N_CALLABLE_WORKFLOW_MAX_CONCURRENT_RUNS',
          type: 'Number',
          defaultValue: 20,
          numberMin: -1,
          description:
            'Maximum concurrent workflow executions triggered by custom MCP server tools per main process (-1 removes limit).',
        },
        {
          name: 'N8N_WORKFLOWS_AUTOSAVE_DISABLED',
          type: 'CheckBox',
          defaultValue: false,
          description: 'Whether to disable automatic workflow saving in the editor.',
        },
        {
          name: 'N8N_WORKFLOWS_ALLOW_CUSTOM_IDS',
          type: 'CheckBox',
          defaultValue: false,
          description:
            'Allow caller-supplied workflow IDs when creating workflows via the internal REST API instead of generated IDs.',
        },
      ],
    },
    {
      section: 'Workflow History',
      items: [
        {
          name: 'N8N_WORKFLOW_HISTORY_PRUNE_TIME',
          type: 'Number',
          defaultValue: -1,
          numberMin: -1,
          description:
            'How long to keep workflow history versions before automatically deleting them (in hours). Set to `-1` to keep all versions indefinitely.',
        },
      ],
    },
  ],
};

export default workflows;
