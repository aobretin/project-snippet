import AuditList from 'components/AuditList/AuditList';
import { useParams } from 'react-router';
import { VARIANT_TWIN_DETAILS } from 'router/ids';
import { usePolledVariantTwinDetails } from 'router/loaders/variantTwins';

export default function VariantTwinAudit() {
  const { variantTwin } = usePolledVariantTwinDetails(VARIANT_TWIN_DETAILS);
  const { projectId } = useParams();

  return (
    <AuditList
      baseQuery={{
        dbOperationResultId: variantTwin.id,
        parentId: projectId,
      }}
    />
  );
}
