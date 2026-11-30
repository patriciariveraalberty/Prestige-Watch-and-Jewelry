"use client";

import { type ChangeEvent, type FormEvent, useMemo, useState } from "react";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  service: string;
  message: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  businessName: "",
  service: "",
  message: "",
};

const serviceOptions = [
  "Watch Repair",
  "Jewelry Repair",
  "Battery Replacement",
  "Movement Service",
  "Wholesale / Business Partnership Inquiry",
];

export function ContactForm() {
  const [formValues, setFormValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const emailPattern = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/, []);
  const isBusinessInquiry = formValues.service === "Wholesale / Business Partnership Inquiry";

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    if (submitState !== "idle") {
      setSubmitState("idle");
      setFeedback("");
    }
  };

  const validateForm = () => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};

    if (!formValues.name.trim()) {
      nextErrors.name = "Full name is required.";
    }

    if (!formValues.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!emailPattern.test(formValues.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formValues.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    }

    if (!formValues.service) {
      nextErrors.service = "Please select a service.";
    }

    if (!formValues.message.trim()) {
      nextErrors.message = "Message is required.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitState("error");
      setFeedback("Please correct the highlighted fields and try again.");
      return;
    }

    if (submitState === "loading") {
      return;
    }

    setSubmitState("loading");
    setFeedback("");

    try {
      const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

      if (!endpoint) {
        throw new Error("The Formspree endpoint is not configured.");
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formValues),
      });

      if (!response.ok) {
        throw new Error("Submission failed.");
      }

      setSubmitState("success");
      setFeedback("Thank you for your inquiry. We will be in touch soon.");
      setFormValues(initialValues);
    } catch {
      setSubmitState("error");
      setFeedback("We could not submit your message right now. Please call 813-809-6977 directly.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-medium text-[#171717]">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formValues.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="input-field"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <p className="text-sm text-[#8E001B]">{errors.name}</p> : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium text-[#171717]">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formValues.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="input-field"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <p className="text-sm text-[#8E001B]">{errors.email}</p> : null}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="phone" className="block text-sm font-medium text-[#171717]">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formValues.phone}
            onChange={handleChange}
            placeholder="(555) 123-4567"
            className="input-field"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <p className="text-sm text-[#8E001B]">{errors.phone}</p> : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="service" className="block text-sm font-medium text-[#171717]">
            Service Requested
          </label>
          <select
            id="service"
            name="service"
            value={formValues.service}
            onChange={handleChange}
            className="input-field"
            aria-invalid={Boolean(errors.service)}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service ? <p className="text-sm text-[#8E001B]">{errors.service}</p> : null}
        </div>
      </div>

      {isBusinessInquiry ? (
        <p
          className="border-l-2 border-[#8E001B] bg-[#f4f4f4] px-4 py-3 text-sm leading-6 text-[#171717]"
          role="status"
          aria-live="polite"
        >
          This is a wholesale / business inquiry. You can include your business name below.
        </p>
      ) : null}

      <div className="space-y-2">
        <label htmlFor="businessName" className="block text-sm font-medium text-[#171717]">
          Business Name <span className="font-normal text-[#666]">(Optional)</span>
        </label>
        <input
          id="businessName"
          name="businessName"
          type="text"
          value={formValues.businessName}
          onChange={handleChange}
          placeholder="Your business name"
          className="input-field"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="block text-sm font-medium text-[#171717]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={formValues.message}
          onChange={handleChange}
          placeholder="Tell us about your watch or jewelry service inquiry."
          className="input-field resize-none"
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? <p className="text-sm text-[#8E001B]">{errors.message}</p> : null}
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitState === "loading"}
          className="inline-flex items-center justify-center rounded-full bg-[#8E001B] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#6b0015] disabled:cursor-not-allowed disabled:opacity-75"
        >
          {submitState === "loading" ? "Sending..." : "Send Inquiry"}
        </button>

        {feedback ? (
          <p
            className={submitState === "success" ? "text-sm text-[#171717]" : "text-sm text-[#8E001B]"}
            role="status"
            aria-live="polite"
          >
            {feedback}
          </p>
        ) : null}
      </div>
    </form>
  );
}
