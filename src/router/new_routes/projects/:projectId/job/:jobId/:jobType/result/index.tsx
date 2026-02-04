import { SCORECARD } from 'lib/constants';
import { Navigate } from 'react-router';

export default function ResultIndex() {
  return <Navigate to={SCORECARD} replace />;
}
