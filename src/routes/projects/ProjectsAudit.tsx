import AuditList from 'components/AuditList/AuditList';
import { useParams } from 'react-router';

export default function ProjectsAudit() {
  const { projectId } = useParams();

  return (
    <AuditList
      baseQuery={{
        dbOperationResultId: projectId,
      }}
    />
  );
}
