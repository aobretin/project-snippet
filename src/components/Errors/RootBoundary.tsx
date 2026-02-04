import { useRouteError } from 'react-router';
import { ErrorCode, INVALID_LICENSE, VALID_ERRORS } from './constants';
import { InvalidLicense } from 'components/InvalidLicense/InvalidLicense';
import Unknown from './Unknown';
import NotFound from './NotFound';

type DataEmbassyErrorResponse = {
  status: number;
  data: {
    errorCode: ErrorCode;
  };
};

function isValidError(e: unknown): e is DataEmbassyErrorResponse {
  return (
    typeof e === 'object' &&
    e !== null &&
    'status' in e &&
    typeof e.status === 'number' &&
    'data' in e &&
    typeof e.data === 'object' &&
    e.data !== null &&
    'errorCode' in e.data &&
    typeof e.data.errorCode === 'string' &&
    VALID_ERRORS.includes(e.data.errorCode as ErrorCode)
  );
}

export default function RootBoundary() {
  const error = useRouteError();
  console.log(error);

  if (!isValidError(error)) {
    return <Unknown />;
  }

  if (error.status === 404) {
    return <NotFound />;
  }

  if (error.data.errorCode === INVALID_LICENSE) {
    return <InvalidLicense />;
  } else {
    return <Unknown />;
  }
}
