import { TaskStatus, VariantTwinApproach, VariantTwinApprovalStatus } from 'api-gen/api';
import { createMessages } from 'lib/createMessages';

const prefix = 'projects.projectDetails';
export const messages = createMessages({
  prefix,
  messages: {
    reverseBtnLabel: {
      defaultMessage: 'Reverse',
      description: 'Reverse button label',
    },
    relinkBtnLabel: {
      defaultMessage: 'Relink',
      description: 'Relink button label',
    },
    newVariantTwinButtonLabel: {
      defaultMessage: 'New Variant Twin',
      description: 'New Variant Twin button label',
    },
    newVariantTwinButtonDisabledLabel: {
      defaultMessage: 'Dataset cannot be used until processing is finished.',
      description: 'A popup label that is shown when the dataset is being processed',
    },
    reverseJobLabel: {
      defaultMessage: 'Reverse',
      description: 'Reverse button label',
    },
    relinkJobLabel: {
      defaultMessage: 'Relink',
      description: 'Relink button label',
    },
    relinkVariantTwinButtonLabel: {
      defaultMessage: 'Relink Variant Twin',
      description: 'Relink Variant Twin button label',
    },
    sidebarTitle: {
      defaultMessage: 'About project',
      description: 'About project sidebar title',
    },
    variantTwinsCreateLabel: {
      defaultMessage: 'Variant Twins Created',
      description: 'Variant Twins Created label',
    },
    variantTwinsRelinkedLabel: {
      defaultMessage: 'Variant Twins Relinked',
      description: 'Variant Twins Relinked label',
    },
    recordsProcessedLabel: {
      defaultMessage: 'Records Processed',
      description: 'Records Processed label',
    },
    startDateLabel: {
      defaultMessage: 'Start Date',
      description: 'Start Date label',
    },
    ownerLabel: {
      defaultMessage: 'Owner',
      description: 'Owner label',
    },
    groupsLabel: {
      defaultMessage: 'Group(s)',
      description: 'Group(s) label',
    },
    tagsLabel: {
      defaultMessage: 'Tag(s)',
      description: 'Tags label',
    },
    recipientLabel: {
      defaultMessage: 'Recipient(s)',
      description: 'Recipient label',
    },
    jurisdictionLabel: {
      defaultMessage: 'Jurisdiction(s)',
      description: 'Jurisdiction label',
    },
    useCaseLabel: {
      defaultMessage: 'Use Case(s)',
      description: 'Use Case label',
    },
    dataControllerLabel: {
      defaultMessage: 'Data Controller',
      description: 'Data Controller label',
    },
    emptyVariantTwinsTitle: {
      defaultMessage: 'No Variant Twins created yet',
      description: 'No Variant Twins created yet title',
    },
    emptyVariantTwinsRelinkTitle: {
      defaultMessage: 'No Variant Twins relinked yet',
      description: 'No Variant Twins created yet title',
    },
    emptyVariantTwinsRelinkParagraph: {
      defaultMessage: 'Click the button below to start relinking.',
      description: 'No Relink jobs created yet paragraph',
    },
    jobsTabs: {
      defaultMessage: 'Jobs',
      description: 'Jobs tabs',
    },
    datasetsTabs: {
      defaultMessage: 'Datasets',
      description: 'Datasets tabs',
    },
    auditTabs: {
      defaultMessage: 'Audit',
      description: 'Audit tabs',
    },
    variantTwinsTabs: {
      defaultMessage: 'Variant Twins',
      description: 'Variant Twins tabs',
    },
    relinkTabs: {
      defaultMessage: 'Relink',
      description: 'Relink tabs',
    },
    reverseTabs: {
      defaultMessage: 'Reverse',
      description: 'Reverse tabs',
    },
    editMenuText: {
      defaultMessage: 'Edit',
      description: 'Edit menu text',
    },
    deleteMenuText: {
      defaultMessage: 'Delete project',
      description: 'Delete Project menu text',
    },
    deleteButtonLabel: {
      defaultMessage: 'Delete',
      description: 'Delete button label',
    },
    deleteModalTitle: {
      defaultMessage: 'Delete project',
      description: 'Delete modal title',
    },
    deleteModalText: {
      defaultMessage:
        'You will also permanently lose all data related to this project and associated jobs. This action cannot be undone.',
      description: 'Delete modal text',
    },
    projectDeleteSuccess: {
      defaultMessage: 'Project successfully deleted',
      description: 'Project delete success message',
    },
    projectDeleteError: {
      defaultMessage: 'Project could not be deleted',
      description: 'Project delete notification error text',
    },
    jobName: {
      defaultMessage: 'Name',
      description: 'Job name',
    },
    jobApproach: {
      defaultMessage: 'Approach',
      description: 'Job Approach',
    },
    jobInputDataset: {
      defaultMessage: 'Input Dataset',
      description: 'Job Input Dataset',
    },
    jobOutputRecords: {
      defaultMessage: 'Output Records',
      description: 'Job Output Records',
    },
    jobScorecard: {
      defaultMessage: 'Scorecard',
      description: 'Job Scorecard',
    },
    jobStartDate: {
      defaultMessage: 'Job Started',
      description: 'Job Start Date',
    },
    jobStatus: {
      defaultMessage: 'Status',
      description: 'Job Status',
    },
    approvalStatus: {
      defaultMessage: 'Approval Status',
      description: 'Approval Status',
    },
    [VariantTwinApprovalStatus.Approved]: {
      defaultMessage: 'Approved',
      description: 'Job Approved Status',
    },
    [VariantTwinApprovalStatus.Unapproved]: {
      defaultMessage: 'Unapproved',
      description: 'Job Unapproved Status',
    },
    [VariantTwinApproach.Synthetic]: {
      defaultMessage: 'Synthetic',
      description: 'Job Synthetic Approach',
    },
    [VariantTwinApproach.Simulate]: {
      defaultMessage: 'Simulate',
      description: 'Job Simulate Approach',
    },
    [VariantTwinApproach.Pseudonymized]: {
      defaultMessage: 'Pseudonymize',
      description: 'Job Pseudonymize Approach',
    },
    [TaskStatus.Completed]: {
      defaultMessage: 'Completed',
      description: 'Job Completed Status',
    },
    [TaskStatus.Created]: {
      defaultMessage: 'Created',
      description: 'Job Created Status',
    },
    [TaskStatus.Failed]: {
      defaultMessage: 'Failed',
      description: 'Job Failed Status',
    },
    [TaskStatus.Running]: {
      defaultMessage: 'Running',
      description: 'Job Running Status',
    },
    [TaskStatus.Stopped]: {
      defaultMessage: 'Stopped',
      description: 'Job Stopped Status',
    },
    [TaskStatus.Submitted]: {
      defaultMessage: 'Submitted',
      description: 'Job Submitted Status',
    },
    emptyDatasetTitle: {
      defaultMessage: 'No Datasets added yet',
      description: 'No Datasets added yet title',
    },
    emptyDatasetParagraph: {
      defaultMessage: 'Click the button below to start your job and add dataset.',
      description: 'No Datasets added yet paragraph',
    },
    dataSet: {
      defaultMessage: 'Dataset',
      description: 'Dataset column header',
    },
    records: {
      defaultMessage: 'Records',
      description: 'Records column header',
    },
    variantTwins: {
      defaultMessage: 'Variant Twins',
      description: ' Variant Twins column header',
    },
    created: {
      defaultMessage: 'Created',
      description: ' Created column header',
    },
    dataSetDeleteSuccess: {
      defaultMessage: 'Data Set successfully deleted',
      description: 'Data Set delete success message',
    },
    deleteDataSetModalText: {
      defaultMessage:
        'You will permanently lose all data related to this data set. This action cannot be undone.',
      description: 'Delete modal text',
    },
    deleteDataSetModalTitle: {
      defaultMessage: 'Delete data set',
      description: 'Delete modal title',
    },
  },
});
