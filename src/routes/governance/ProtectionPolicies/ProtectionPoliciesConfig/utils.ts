import { RJSFSchema } from '@rjsf/utils';

export function generateSchemaFromJson(data: string): RJSFSchema {
  function inferType(value) {
    if (Array.isArray(value)) {
      return {
        type: 'array',
        items: value.length > 0 ? inferType(value[0]) : { type: 'string' },
      };
    } else if (typeof value === 'object' && value !== null) {
      return {
        type: 'object',
        properties: Object.fromEntries(Object.entries(value).map(([k, v]) => [k, inferType(v)])),
      };
    } else if (typeof value === 'string') {
      return { type: 'string' };
    } else if (typeof value === 'number') {
      return Number.isInteger(value) ? { type: 'integer' } : { type: 'number' };
    } else if (typeof value === 'boolean') {
      return { type: 'boolean' };
    } else {
      return { type: 'string' };
    }
  }

  return {
    type: 'object',
    properties: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, inferType(v)])),
  };
}
