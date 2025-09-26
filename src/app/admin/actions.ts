"use server";

import { generatePrivacySummary } from '@/ai/flows/generate-privacy-summary';

interface SummaryResult {
  summary: string | null;
  error: string | null;
}

export async function handleGenerateSummary(policy: string): Promise<SummaryResult> {
  if (!policy.trim()) {
    return { summary: null, error: "Privacy policy text cannot be empty." };
  }

  try {
    const result = await generatePrivacySummary({ fullPrivacyPolicy: policy });
    if (!result?.privacySummary) {
      return { summary: null, error: "The AI model did not return a summary." };
    }
    return { summary: result.privacySummary, error: null };
  } catch (e) {
    console.error("Error generating privacy summary:", e);
    // This provides a more user-friendly error message.
    const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
    return { summary: null, error: `Failed to generate summary: ${errorMessage}` };
  }
}
