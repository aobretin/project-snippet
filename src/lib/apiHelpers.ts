// Turns an endpoint name into an API path
export function getApiPath(endpointName: string): string {
  return `/api/current${endpointName}`;
}
