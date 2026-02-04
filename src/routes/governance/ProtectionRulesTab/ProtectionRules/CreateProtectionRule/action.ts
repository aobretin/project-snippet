import { redirect } from 'react-router';
import { NewRuleValues, formToProtectionRulePayload } from './form';
import { getApi, getQueryClient } from 'router/utils';

export default async function createProtectionRuleAction({ params, request }) {
  const api = getApi();
  const client = getQueryClient();

  const { protectionRuleSetId } = params;
  if (typeof protectionRuleSetId !== 'string') {
    throw new Error('invalid protection rule set id');
  }

  const values: NewRuleValues = await request.json();
  const payload = formToProtectionRulePayload(protectionRuleSetId, values);
  await api.protectionRules.addProtectionRule(payload);
  await client.invalidateQueries({ queryKey: ['getProtectionRuleSetById', protectionRuleSetId] });

  return redirect(`/governance/protection-rules/${protectionRuleSetId}/`);
}
