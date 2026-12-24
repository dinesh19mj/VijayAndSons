"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Send, WifiOff } from "lucide-react";
import { submitEnquiry } from "@/services/enquiryService";
import { PrimaryButton } from "@/components/common/Buttons";
import { EnquirySuccess } from "@/components/enquiry/EnquirySuccess";
import type { ContactPreference, ServiceOptionValue } from "@/types";

const serviceOptions: ServiceOptionValue[] = [
  "Invisible Grills",
  "Sports Nets",
  "Safety Nets",
  "Cloth Drying Hangers",
  "Other Requirements",
];

const propertyTypes = [
  "Apartment / Flat",
  "Independent House / Villa",
  "Sports Academy / Turf",
  "School / Educational Institution",
  "Commercial Building",
  "Other Space",
];

const contactPreferences: ContactPreference[] = [
  "WhatsApp",
  "Phone Call",
  "Email",
];

const enquiryFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  mobile: z
    .string()
    .trim()
    .regex(
      /^(?:\+91[\s-]?)?[6-9]\d{9}$/,
      "Enter a valid 10-digit Indian mobile number (e.g., 9876543210)."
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
  location: z
    .string()
    .trim()
    .min(2, "Please enter your city or locality for installation."),
  propertyType: z.string().trim().min(2, "Please choose your property type."),
  installationArea: z.string().trim().optional().or(z.literal("")),
  message: z.string().trim().optional().or(z.literal("")),
  contactPreference: z.enum(["Phone Call", "WhatsApp", "Email"]),
});

type EnquiryFormValues = z.infer<typeof enquiryFormSchema>;

interface EnquiryFormProps {
  defaultService?: ServiceOptionValue;
  compact?: boolean;
  onSuccessClose?: () => void;
}

export function EnquiryForm({
  defaultService = "Invisible Grills",
  compact = false,
  onSuccessClose,
}: EnquiryFormProps) {
  const [submitted, setSubmitted] = useState<{
    referenceId?: string;
    serviceName: string;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const updateOnlineStatus = () => setIsOffline(!navigator.onLine);
    updateOnlineStatus();
    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);
    return () => {
      window.removeEventListener("online", updateOnlineStatus);
      window.removeEventListener("offline", updateOnlineStatus);
    };
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquiryFormSchema),
    defaultValues: {
      name: "",
      mobile: "",
      email: "",
      serviceType: defaultService,
      location: "",
      propertyType: "Apartment / Flat",
      installationArea: "",
      message: "",
      contactPreference: "WhatsApp",
    },
  });

  useEffect(() => {
    setValue("serviceType", defaultService);
  }, [defaultService, setValue]);

  const onSubmit = async (data: EnquiryFormValues) => {
    if (isSubmitting) return;
    setSubmitError(null);

    try {
      const res = await submitEnquiry(data);
      setSubmitted({
        referenceId: res.referenceId,
        serviceName: data.serviceType,
      });
      toast.success("Enquiry submitted successfully.");
    } catch (error) {
      // Preserve entered form values when submission fails
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";
      setSubmitError(message);
      toast.error(message);
    }
  };

  if (submitted) {
    return (
      <EnquirySuccess
        referenceId={submitted.referenceId}
        serviceName={submitted.serviceName}
        onClose={onSuccessClose}
        onReset={() => {
          reset({
            name: "",
            mobile: "",
            email: "",
            serviceType: defaultService,
            location: "",
            propertyType: "Apartment / Flat",
            installationArea: "",
            message: "",
            contactPreference: "WhatsApp",
          });
          setSubmitted(null);
        }}
      />
    );
  }

  const inputBase =
    "w-full rounded-[10px] border border-[#DCE6DE] bg-white px-3.5 py-2.5 text-sm text-[#243631] placeholder:text-[#71817A]/70 transition-colors focus:border-[#0D7565] focus:outline-none min-h-[44px]";
  const labelBase = "mb-1.5 block text-xs font-semibold text-[#073B35]";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4"
      aria-label="Request a Free Quote"
    >
      {isOffline && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[12px] border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900"
        >
          <WifiOff className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            You are currently offline. Your details will remain in the form so
            you can submit once your connection returns.
          </span>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="rounded-[12px] border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-800"
        >
          {submitError}
        </div>
      )}

      <div className={compact ? "grid grid-cols-1 gap-3.5 sm:grid-cols-2" : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor="enquiry-name" className={labelBase}>
            Full Name <span className="text-[#0D7565]">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className={inputBase}
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-mobile" className={labelBase}>
            Mobile Number <span className="text-[#0D7565]">*</span>
          </label>
          <input
            id="enquiry-mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            className={inputBase}
            aria-invalid={Boolean(errors.mobile)}
            {...register("mobile")}
          />
          {errors.mobile && (
            <p className="mt-1 text-xs text-red-600">{errors.mobile.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-service" className={labelBase}>
            Service Required <span className="text-[#0D7565]">*</span>
          </label>
          <select
            id="enquiry-service"
            className={inputBase}
            aria-invalid={Boolean(errors.serviceType)}
            {...register("serviceType")}
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.serviceType && (
            <p className="mt-1 text-xs text-red-600">
              {errors.serviceType.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-location" className={labelBase}>
            Installation Location <span className="text-[#0D7565]">*</span>
          </label>
          <input
            id="enquiry-location"
            type="text"
            placeholder="Area / City"
            className={inputBase}
            aria-invalid={Boolean(errors.location)}
            {...register("location")}
          />
          {errors.location && (
            <p className="mt-1 text-xs text-red-600">
              {errors.location.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-property" className={labelBase}>
            Property Type <span className="text-[#0D7565]">*</span>
          </label>
          <select
            id="enquiry-property"
            className={inputBase}
            aria-invalid={Boolean(errors.propertyType)}
            {...register("propertyType")}
          >
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.propertyType && (
            <p className="mt-1 text-xs text-red-600">
              {errors.propertyType.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className={labelBase}>
            Email Address <span className="font-normal text-[#71817A]">(Optional)</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={inputBase}
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-area" className={labelBase}>
            Approx. Installation Area{" "}
            <span className="font-normal text-[#71817A]">(Optional)</span>
          </label>
          <input
            id="enquiry-area"
            type="text"
            placeholder="e.g., 2 balconies, 40x20 ft court"
            className={inputBase}
            {...register("installationArea")}
          />
        </div>

        <div>
          <label htmlFor="enquiry-contact-pref" className={labelBase}>
            Preferred Contact Method
          </label>
          <select
            id="enquiry-contact-pref"
            className={inputBase}
            {...register("contactPreference")}
          >
            {contactPreferences.map((pref) => (
              <option key={pref} value={pref}>
                {pref}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-message" className={labelBase}>
          Additional Requirements{" "}
          <span className="font-normal text-[#71817A]">(Optional)</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={compact ? 2 : 3}
          placeholder="Share any details about your balcony, window, court, or preferred visit timing..."
          className="w-full rounded-[10px] border border-[#DCE6DE] bg-white px-3.5 py-2.5 text-sm text-[#243631] placeholder:text-[#71817A]/70 transition-colors focus:border-[#0D7565] focus:outline-none"
          {...register("message")}
        />
      </div>

      <PrimaryButton
        type="submit"
        size="lg"
        fullWidth
        disabled={isSubmitting || isOffline}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending Enquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Request Free Quote
          </>
        )}
      </PrimaryButton>
    </form>
  );
}
