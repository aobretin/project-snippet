import { redirect } from 'react-router';
import { NewRuleValues, formToProtectionRulePayload } from '../CreateProtectionRule/form';
import { getApi, getQueryClient } from 'router/utils';

export default async function updateProtectionRuleAction({ params, request }) {
  const api = getApi();
  const client = getQueryClient();

  const { protectionRuleSetId, protectionRuleId } = params;
  if (typeof protectionRuleSetId !== 'string' || typeof protectionRuleId !== 'string') {
    throw new Error('invalid protection rule set id or protection rule id');
  }

  const method = request.method.toUpperCase();

  if (method === 'DELETE') {
    await api.protectionRules.deleteProtectionRule({ id: protectionRuleId });
    await client.invalidateQueries({
      queryKey: ['getProtectionRuleSetById', protectionRuleSetId],
    });
    return redirect(`/governance/protection-rules/${protectionRuleSetId}`);
  } else if (method === 'POST') {
    const values: NewRuleValues = await request.json();
    const payload = formToProtectionRulePayload(protectionRuleSetId, values);
    await api.protectionRules.updateProtectionRule(payload);
    await client.invalidateQueries({ queryKey: ['getProtectionRuleById', protectionRuleId] });
    await client.invalidateQueries({
      queryKey: ['getProtectionRuleSetById', protectionRuleSetId],
    });
    return redirect(`/governance/protection-rules/${protectionRuleSetId}`);
  } else {
    throw new Error('Unsupported request method');
  }
}
