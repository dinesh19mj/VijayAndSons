import type { EnquiryPayload, EnquiryResponse } from "@/types";

const ENQUIRY_ENDPOINT =
  process.env.NEXT_PUBLIC_ENQUIRY_API_URL || "/api/enquiries";

export async function submitEnquiry(
  payload: EnquiryPayload
): Promise<EnquiryResponse> {
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    throw new Error(
      "You appear to be offline. Please reconnect to the internet and try submitting your enquiry again."
    );
  }

  const response = await fetch(ENQUIRY_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let errorMessage =
      "We could not submit your enquiry right now. Please try again or reach out via WhatsApp.";
    try {
      const errData = (await response.json()) as { message?: string };
      if (errData?.message) {
        errorMessage = errData.message;
      }
    } catch {
      // Fall back to default message
    }
    throw new Error(errorMessage);
  }

  return (await response.json()) as EnquiryResponse;
}
