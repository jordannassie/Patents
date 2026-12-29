/**
 * Kill switch for scheduled/automated AI spend.
 *
 * Defaults OFF: only runs when AI_AUTOMATION_ENABLED is exactly "true".
 * User-triggered AI features should not use this gate.
 */
export function isAiAutomationEnabled(): boolean {
  return process.env.AI_AUTOMATION_ENABLED === 'true';
}

export const AI_AUTOMATION_DISABLED_RESPONSE = {
  status: 'skipped' as const,
  reason: 'ai_automation_disabled',
  message:
    'Scheduled AI automation is disabled. Set AI_AUTOMATION_ENABLED=true to re-enable.',
};
