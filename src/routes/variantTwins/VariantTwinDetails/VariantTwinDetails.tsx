import { useEffect, useMemo, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { useLocation, useNavigate, useRouteLoaderData } from 'react-router';
import { MenuItem, Tooltip } from '@material-tailwind/react';
import { CogIcon, EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import { ArrowTopRightOnSquareIcon, CheckCircleIcon, TrashIcon } from '@heroicons/react/24/outline';
import {
  SimulateVariantTwinActionConfig,
  SimulateVariantTwinConfig,
  SynthesisAction,
  SynthesisColumnConfig,
  SynthesizeActionConfig,
  SynthesisProfile,
  SyntheticVariantTwinConfig,
  VariantTwinApproach,
  VariantTwinApprovalStatus,
  PseudonymizedVariantTwinConfig,
  PseudonymizeActionConfig,
  VariantTwin,
} from 'api-gen/api';

import Button from 'components/Button/Button';
import ConfirmDialog from 'components/Dialog/ConfirmDialog';
import CardHeader from 'components/layout/CardHeader/CardHeader';
import TwoColumnLayout from 'components/layout/TwoColumnLayout';
import Menu from 'components/Menu';
import { PermissionWrapper } from 'components/PermissionWrapper';
import { useNotifications } from 'lib/contexts/notifications';
import { SecurityProvider } from 'lib/contexts/security';
import { downloadFile } from 'lib/downloadData';
import { DataEmbassyPermissions } from 'lib/useAuth';
import { getRawSimpleType, uppercaseFirstLetter } from 'lib/variantTwins';
import { NotificationTypes } from 'models/notifications';
import { SchemaFieldRaw, VARIANT_TWIN_SIMULATE } from 'models/variantTwins';
import { VARIANT_TWIN_DETAILS, PROJECT_DETAILS_FOR_JOB } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';
import { ProjectLoaderReturnType } from 'router/loaders/project';
import {
  useDeleteVariantTwin,
  useDownloadVariantTwinOutputSimulate,
  useStartVariantTwin,
  useStopVariantTwin,
  useUpdateVariantTwinStatus,
} from 'query/variantTwins/mutations';

import ExportVariantTwinModal from './result/export/ExportVariantTwinModal';
import VariantTwinDetailsSidebar from './VariantTwinDetailsSidebar';
import VariantTwinDetailsBody from './VariantTwinDetailsBody';
import { messages } from './messages';
import { DEFAULT_NO_OF_RECORDS } from '../constants';
import { PSEUDONYMIZE, SYNTHESIZE } from 'lib/types';
import { useLicenseLimits } from 'query/license/queries';
import { invalidateAuditEvents } from 'query/audit/queries';

const calculateColumnsForSimulate = (variantTwin: VariantTwin): number => {
  const simulateConfig = variantTwin.config as SimulateVariantTwinConfig;
  return Object.values(simulateConfig.tableConfigs).reduce((acc, tableConfig) => {
    return acc + Object.keys(tableConfig.columnConfigs).length;
  }, 0);
};

export default function VariantTwinDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const intl = useIntl();
  const { addNotification } = useNotifications();
  const {
    variantTwin,
    isCompleted,
    isApproved,
    isAnalyzing,
    isProcessing,
    isSimulate,
    isStartJobDisabledIfSimulate,
  } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const { data: project } = useRouteLoaderData(PROJECT_DETAILS_FOR_JOB) as ProjectLoaderReturnType;
  const { data: licenseLimitResponse } = useLicenseLimits();
  const licenseLimitResponseVTColumn = licenseLimitResponse?.data['VT_COLUMN'] ?? {
    limit: 0,
    current: 0,
  };
  const variantTwinColumns = isSimulate
    ? calculateColumnsForSimulate(variantTwin)
    : (variantTwin.outputSchema?.fields?.length ?? 0);

  const hasUnlimitedColumns =
    typeof licenseLimitResponseVTColumn?.limit === 'undefined' ||
    licenseLimitResponseVTColumn?.limit === 0;
  const totalColumns = licenseLimitResponseVTColumn?.current + variantTwinColumns;
  const isLicenseLimitReached =
    !hasUnlimitedColumns && totalColumns > licenseLimitResponseVTColumn?.limit;

  const { mutate: deleteVariantTwin, isPending: isDeleteLoading } = useDeleteVariantTwin();
  const { mutate: startVariantTwin, isPending: isStartingProcessing } = useStartVariantTwin();
  const { mutate: stopVariantTwin, isPending: isStoppingProcessing } = useStopVariantTwin();
  const { mutate: updateVariantTwinStatus, isPending: isUpdateVariantTwinStatusLoading } =
    useUpdateVariantTwinStatus();

  const { mutate: startExportDownload } = useDownloadVariantTwinOutputSimulate();

  const handleExportDownload = (id: string, vtName: string) => {
    startExportDownload(id, {
      onSuccess(data) {
        downloadFile(`export-all-tables-simulate-${vtName}`, data, 'zip');
      },
    });
  };

  const [isDeleteJobOpen, setIsDeleteJobOpen] = useState<boolean>(false);
  const [startJobModalOpen, setStartJobModalOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsOpenExportModalOpen] = useState(false);

  const startJobSuccessCallback = useMemo(() => {
    return {
      onSuccess() {
        addNotification({
          message: intl.formatMessage(messages.variantTwinStartSuccess),
          type: NotificationTypes.SUCCESS,
        });

        navigate('result');
      },
      onError() {
        addNotification({
          message: intl.formatMessage(messages.variantTwinStartError),
          type: NotificationTypes.ERROR,
        });
      },
    };
  }, [addNotification, intl, navigate]);

  const handleStartPseudonymizeJob = () => {
    const pseudonymizedVariantTwinConfig = variantTwin.config as PseudonymizedVariantTwinConfig;
    startVariantTwin(
      {
        id: variantTwin.id as string,
        actionConfig: {
          transformations: pseudonymizedVariantTwinConfig.transformations,
          kAnonymityThreshold: 0,
          kanonymityThreshold: 0, //probably unused, but keeping api-gen types happy
          type: PSEUDONYMIZE,
        } as PseudonymizeActionConfig,
      },
      startJobSuccessCallback
    );
  };

  const handleStartSimulateJob = () => {
    const syntheticVariantTwinConfig = variantTwin.config as SimulateVariantTwinConfig;

    startVariantTwin(
      {
        id: variantTwin.id as string,
        actionConfig: {
          tableConfigs: syntheticVariantTwinConfig.tableConfigs,
          type: VARIANT_TWIN_SIMULATE,
        } as SimulateVariantTwinActionConfig,
      },
      startJobSuccessCallback
    );
  };

  const handleStartSyntheticJob = () => {
    const syntheticVariantTwinConfig = variantTwin.config as SyntheticVariantTwinConfig;
    const records = variantTwin.dataSet?.records ?? DEFAULT_NO_OF_RECORDS;
    const synthesizeActionConfig = syntheticVariantTwinConfig.synthesizeActionConfig;
    const fields = variantTwin.dataSet?.schema?.fields as SchemaFieldRaw[];
    const numberOfRecords =
      synthesizeActionConfig.size >= 0 ? synthesizeActionConfig.size : records;
    const profile = synthesizeActionConfig.profile ?? SynthesisProfile.Fast;
    const configOverride = synthesizeActionConfig.configOverride ?? undefined;
    const formattedFields = fields.map((field) => {
      const configField = synthesizeActionConfig.columnActions[field.name];
      const type = getRawSimpleType(field.type);

      return {
        name: field.name,
        type: typeof type === 'string' ? uppercaseFirstLetter(type) : type,
        action: configField?.action ?? SynthesisAction.Synthesize,
      };
    });

    startVariantTwin(
      {
        id: variantTwin.id as string,
        actionConfig: {
          type: SYNTHESIZE,
          size: numberOfRecords,
          profile,
          configOverride,
          columnActions: Object.fromEntries(
            formattedFields.map((field) => [
              [field.name],
              {
                action: field.action,
                enablePii: true,
              } as SynthesisColumnConfig,
            ])
          ),
        } as SynthesizeActionConfig,
      },
      startJobSuccessCallback
    );
  };

  const startVariantTwinJob = () => {
    setStartJobModalOpen(false);
    switch (variantTwin.config.type) {
      case VariantTwinApproach.Pseudonymized:
        return handleStartPseudonymizeJob();
      case VariantTwinApproach.Simulate:
        return handleStartSimulateJob();
      case VariantTwinApproach.Synthetic:
        return handleStartSyntheticJob();
      default:
        throw new Error('Unknown variant twin type');
    }
  };

  const handleStartVariantTwin = () => {
    if (isCompleted) {
      setStartJobModalOpen(true);
    } else {
      startVariantTwinJob();
    }
  };

  const handleStopVariantTwin = () => {
    stopVariantTwin(
      {
        id: variantTwin.id as string,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.variantTwinStopSuccess),
            type: NotificationTypes.SUCCESS,
          });
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.variantTwinStopError),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  const handleApprovalStatusChange = () => {
    updateVariantTwinStatus(
      {
        id: variantTwin.id as string,
        status: isApproved
          ? VariantTwinApprovalStatus.Unapproved
          : VariantTwinApprovalStatus.Approved,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.approvalStatusChangeSuccess),
            type: NotificationTypes.SUCCESS,
          });
          invalidateAuditEvents();
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.approvalStatusChangeError),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  const handleDeleteVariantTwin = () => {
    deleteVariantTwin(
      {
        id: variantTwin.id as string,
      },
      {
        onSuccess() {
          addNotification({
            message: intl.formatMessage(messages.variantTwinDeleteSuccess),
            type: NotificationTypes.SUCCESS,
          });

          navigate('/projects');
        },
        onError() {
          addNotification({
            message: intl.formatMessage(messages.variantTwinDeleteError),
            type: NotificationTypes.ERROR,
          });
        },
      }
    );
  };

  useEffect(() => {
    if (!isApproved && location.pathname.includes('exports')) {
      navigate('configure');
    }
  }, [isApproved, location.pathname, navigate]);

  const ApproveButton = () => (
    <SecurityProvider requiredPermission={[DataEmbassyPermissions.CanApproveVariantTwins]}>
      <PermissionWrapper>
        {isLicenseLimitReached ? (
          <Tooltip
            content={intl.formatMessage(messages.licenseExceedText)}
            className="border border-blue-gray-50 bg-white px-4 py-3 shadow-xl shadow-black/10 text-black max-w-xl overflow-x-auto z-[99999]"
            placement="bottom-end"
          >
            <div>
              <Button disabled>
                <FormattedMessage
                  {...messages.approveButton}
                  values={{ count: variantTwinColumns }}
                />
              </Button>
            </div>
          </Tooltip>
        ) : (
          <Button onClick={handleApprovalStatusChange} isLoading={isUpdateVariantTwinStatusLoading}>
            <FormattedMessage {...messages.approveButton} values={{ count: variantTwinColumns }} />
          </Button>
        )}
      </PermissionWrapper>
    </SecurityProvider>
  );

  const ProcessingJobState = () => (
    <>
      <Button
        onClick={handleStopVariantTwin}
        variant="outlined"
        className="text-notification-error border-notification-error hover:border-notification-error"
        disabled={isStoppingProcessing}
        isLoading={isStoppingProcessing}
      >
        <FormattedMessage {...messages.stopProcessButton} />
      </Button>
      <Button disabled isLoading>
        <FormattedMessage {...messages.startButtonRunning} />
      </Button>
    </>
  );

  const ApprovedJobState = () => (
    <div className="flex items-center text-notification-success">
      <CheckCircleIcon className="h-5 w-5 mr-1" />
      <FormattedMessage {...messages.approvedLabel} />
      <Button
        size="S"
        variant="outlined"
        className="ml-4"
        onClick={() =>
          isSimulate
            ? handleExportDownload(variantTwin.id, variantTwin.name)
            : setIsOpenExportModalOpen(true)
        }
      >
        <ArrowTopRightOnSquareIcon className="h-4 w-4" />
        <FormattedMessage {...messages.export} />
      </Button>
    </div>
  );

  const StartJobState = () => (
    <>
      {isCompleted && <ApproveButton />}
      <Button
        onClick={handleStartVariantTwin}
        disabled={isAnalyzing || isStartingProcessing || isStartJobDisabledIfSimulate}
        isLoading={isStartingProcessing}
      >
        <FormattedMessage {...messages.startButton} />
      </Button>
    </>
  );

  return (
    <TwoColumnLayout
      rightContent={
        <VariantTwinDetailsBody
          isApproved={isApproved}
          isSimulate={isSimulate}
          isUiDisabled={isAnalyzing}
          isProcessing={isProcessing}
        />
      }
      leftContent={<VariantTwinDetailsSidebar variantTwin={variantTwin} project={project} />}
    >
      <CardHeader
        title={
          <div className="flex items-center">
            <h1>{variantTwin.name}</h1>
            {isAnalyzing && <CogIcon strokeWidth={2} className="animate-spin h-5 w-5 ml-2" />}
          </div>
        }
        chip={{ label: 'Job', color: 'bg-secondary-yellow-50' }}
        className="!pb-0 !mb-15"
        description={variantTwin.description}
        hasBorder={false}
      >
        {isProcessing && <ProcessingJobState />}
        {isApproved && <ApprovedJobState />}
        {!isProcessing && !isApproved && <StartJobState />}
        <Menu
          handler={
            <Button disabled={isAnalyzing || isProcessing} variant="ghost" isIconButton>
              <EllipsisVerticalIcon className="h-5 w-5" strokeWidth={2} />
            </Button>
          }
        >
          {isApproved && (
            <MenuItem onClick={handleApprovalStatusChange}>
              <FormattedMessage {...messages.unapproveButton} />
            </MenuItem>
          )}
          <MenuItem
            onClick={() => {
              navigate('edit');
            }}
          >
            <FormattedMessage {...messages.editMenuText} />
          </MenuItem>

          <MenuItem
            onClick={() => {
              setIsDeleteJobOpen(true);
            }}
          >
            <FormattedMessage {...messages.deleteMenuText} />
          </MenuItem>
        </Menu>
      </CardHeader>
      <ConfirmDialog
        text={intl.formatMessage(messages.deleteModalText)}
        confirmButtonText={intl.formatMessage(messages.deleteButtonLabel)}
        confirmButtonAction={handleDeleteVariantTwin}
        confirmButtonIsLoading={isDeleteLoading}
        icon={<TrashIcon className="text-notification-error" />}
        confirmButtonClassName="text-primary-gray-white bg-notification-error hover:bg-secondary-red-400 disabled:bg-secondary-red-400 disabled:text-primary-gray-white"
        onClose={() => setIsDeleteJobOpen(false)}
        open={isDeleteJobOpen}
        title={intl.formatMessage(messages.deleteModalTitle)}
      />
      <ConfirmDialog
        text={intl.formatMessage(messages.startJobModalText)}
        confirmButtonText={intl.formatMessage(messages.startButtonLabel)}
        confirmButtonAction={startVariantTwinJob}
        onClose={() => setStartJobModalOpen(false)}
        open={startJobModalOpen}
        title={intl.formatMessage(messages.startJobModalTitle)}
        hasConfirm={false}
      />
      <ExportVariantTwinModal
        onClose={() => setIsOpenExportModalOpen(false)}
        variantTwinId={variantTwin.id}
        open={isExportModalOpen}
      />
    </TwoColumnLayout>
  );
}
