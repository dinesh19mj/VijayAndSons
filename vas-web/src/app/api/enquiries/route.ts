import { NextResponse } from "next/server";
import { z } from "zod";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  mobile: z
    .string()
    .trim()
    .regex(
      /^(?:\+91[\s-]?)?[6-9]\d{9}$/,
      "Please enter a valid 10-digit Indian mobile number."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  serviceType: z.enum([
    "Invisible Grills",
    "Sports Nets",
    "Safety Nets",
    "Cloth Drying Hangers",
    "Other Requirements",
  ]),
  location: z.string().trim().min(2, "Please enter your installation location."),
  propertyType: z.string().trim().min(2, "Please select a property type."),
  installationArea: z.string().trim().optional().or(z.literal("")),
  message: z.string().trim().optional().or(z.literal("")),
  contactPreference: z.enum(["Phone Call", "WhatsApp", "Email"]),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ||
        "Please check the form fields and try again.";
      return NextResponse.json(
        { success: false, message: firstError },
        { status: 400 }
      );
    }

    const referenceId = `VAS-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    // Ready for future CRM / database / webhook persistence
    return NextResponse.json(
      {
        success: true,
        referenceId,
        message:
          "Thank you! Your enquiry has been received. Our team will reach out to understand your requirements.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to process your enquiry right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
