// Lead / onboarding submissions are DISABLED for SuperVoice — no data is sent to
// any external service. These remain as no-ops so the (now unreachable) lead-form
// modals still compile. Wire them to your own backend later if you want lead capture.

export type LeadResult = {
  ok: boolean;
  show_calendar?: boolean;
  cal_link?: string | null;
};

export async function postLeadToService(
  _kind: "hire_expert" | "enterprise",
  _body: Record<string, unknown>,
): Promise<LeadResult | null> {
  return null;
}

export async function postOnboardingToService(_body: Record<string, unknown>): Promise<void> {
  // no-op
}
