import { createMessages } from 'lib/createMessages';

const prefix = 'components.auditList';
export const messages = createMessages({
  prefix,
  messages: {
    typeHeader: {
      defaultMessage: 'Event Type',
      description: 'Event Type table header',
    },
    userNameHeader: {
      defaultMessage: 'Username',
      description: 'Username table header',
    },
    timestampHeader: {
      defaultMessage: 'Timestamp',
      description: 'Timestamp table header',
    },
    objectNameHeader: {
      defaultMessage: 'Object Name',
      description: 'Object Name table header',
    },
    rawHeader: {
      defaultMessage: 'Raw',
      description: 'Raw table header',
    },
    emptyEventsTitle: {
      defaultMessage: 'No Events created yet',
      description: 'No Events created yet title',
    },
    emptyEventsParagraph: {
      defaultMessage: 'Events will appear here as they are created.',
      description: 'No events created yet paragraph',
    },
    auditEventDetailsModalTitle: {
      defaultMessage: 'Event Details',
      description: 'Audit Event Details Modal Title',
    },
    closeButtonText: {
      defaultMessage: 'Close',
      description: 'Close button text',
    },
    generate: {
      defaultMessage: 'Generate',
      description: 'Generate button text',
    },
    usageReportLabel: {
      defaultMessage: 'Generate Usage Report',
      description: 'Usage Report button text',
    },
    exportBtnText: {
      defaultMessage: 'Export',
      description: 'Export button text',
    },
    usageReportModalTitle: {
      defaultMessage: 'Generate Usage Report',
      description: 'Usage report modal title',
    },
    range: {
      defaultMessage: 'Range',
      description: 'Usage report range label',
    },
    chooseStartDatePlaceholder: {
      defaultMessage: 'Start Date',
      description: 'Usage report date from placeholder',
    },
    chooseEndDatePlaceholder: {
      defaultMessage: 'End Date',
      description: 'Usage report date to placeholder',
    },
    exportModalTitle: {
      defaultMessage: 'Select export option',
      description: 'Audit table, export dialog, title',
    },
    cancel: {
      defaultMessage: 'Cancel',
      description: 'Audit table, export dialog, cancel button',
    },
    confirm: {
      defaultMessage: 'Confirm',
      description: 'Audit table, export dialog, confirm button',
    },
    infoMessage: {
      defaultMessage:
        "Note: By applying 'export current data' you export the data with active filtering.",
      description: 'Audit table, export dialog, info message',
    },
    exportCurrentDataLabel: {
      defaultMessage: 'Export current data',
      description: 'Export current data label',
    },
    exportAllLabel: {
      defaultMessage: 'Export all',
      description: 'Export all label',
    },
  },
});
