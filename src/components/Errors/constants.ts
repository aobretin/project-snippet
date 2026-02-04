export const INVALID_LICENSE = 'invalid license';

export const VALID_ERRORS = [INVALID_LICENSE] as const;

export type ErrorCode = (typeof VALID_ERRORS)[number];
