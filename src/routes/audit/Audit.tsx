import PageCard from 'components/layout/PageCard';
import AuditList from 'components/AuditList/AuditList';

export default function Audit() {
  return (
    <PageCard>
      <AuditList showUsageReportButton />
    </PageCard>
  );
}
