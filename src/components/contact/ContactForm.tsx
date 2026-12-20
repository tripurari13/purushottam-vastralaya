/* Purushottam Vastralaya & Dresses — Contact: Contact Form
   Premium client-side enquiry form. UI-only — no backend, API,
   database, or external services. Actual submission is not connected.
*/

"use client";

import * as React from "react";
import { Reveal } from "@/components/homepage/Reveal";

interface ContactFormProps {
  locale: "en" | "hi";
}

const copy = {
  en: {
    eyebrow: "Customer Enquiry",
    heading: "Send Us an Enquiry",
    subheading:
      "Tell us what you're looking for, and we'll be happy to assist.",
    fields: [
      {
        id: "fullName",
        label: "Full Name",
        labelHi: "पूरा नाम",
        placeholder: "Enter your full name",
        placeholderHi: "अपना पूरा नाम दर्ज करें",
        required: true,
        type: "text",
      },
      {
        id: "phone",
        label: "Phone Number",
        labelHi: "फोन नंबर",
        placeholder: "Enter your phone number",
        placeholderHi: "अपना फोन नंबर दर्ज करें",
        required: true,
        type: "tel",
      },
      {
        id: "email",
        label: "Email Address",
        labelHi: "ईमेल पता",
        placeholder: "Enter your email (optional)",
        placeholderHi: "अपना ईमेल दर्ज करें (वैकल्पिक)",
        required: false,
        type: "email",
      },
      {
        id: "category",
        label: "Enquiry Category",
        labelHi: "पूछताछ श्रेणी",
        placeholder: "Select a category",
        placeholderHi: "एक श्रेणी चुनें",
        required: true,
        type: "select",
        options: [
          { value: "womens-collection", label: "Women's Collection", labelHi: "महिलाओं का कलेक्शन" },
          { value: "mens-collection", label: "Men's Collection", labelHi: "पुरुषों का कलेक्शन" },
          { value: "kids-collection", label: "Kids' Collection", labelHi: "बच्चों का कलेक्शन" },
          { value: "fabrics-vastralaya", label: "Fabrics & Vastralaya", labelHi: "फैब्रिक्स और वस्त्रालय" },
          { value: "bridal-occasion-wear", label: "Bridal & Occasion Wear", labelHi: "ब्राइडल और अवसर पहनावा" },
          { value: "winter-wear-accessories", label: "Winter Wear & Accessories", labelHi: "विंटर वियर और एक्सेसरीज़" },
          { value: "general", label: "General Enquiry", labelHi: "सामान्य पूछताछ" },
        ],
      },
      {
        id: "message",
        label: "Message",
        labelHi: "संदेश",
        placeholder: "How can we help you?",
        placeholderHi: "हम आपकी कैसे मदद कर सकते हैं?",
        required: true,
        type: "textarea",
      },
    ],
    submit: "Send Enquiry",
    submitHi: "पूछताछ भेजें",
    submitting: "Sending…",
    submittingHi: "भेजा जा रहा है…",
    note:
      "This enquiry form is UI-only. Actual submission is not connected yet.",
    noteHi: "यह पूछताछ फॉर्म केवल UI के लिए है। वास्तविक सबमिशन अभी तक कनेक्ट नहीं है।",
    success: "Thank you for your enquiry. We will get back to you soon.",
    successHi: "आपकी पूछताछ के लिए धन्यवाद। हम जल्द ही आपसे संपर्क करेंगे।",
  },
  hi: {
    eyebrow: "ग्राहक पूछताछ",
    heading: "हमें पूछताछ भेजें",
    subheading:
      "आप क्या ढूंढ रहे हैं, हमें बताएं, और हम आपकी मदद करने में प्रसन्न होंगे।",
    fields: [
      {
        id: "fullName",
        label: "पूरा नाम",
        labelHi: "पूरा नाम",
        placeholder: "अपना पूरा नाम दर्ज करें",
        placeholderHi: "अपना पूरा नाम दर्ज करें",
        required: true,
        type: "text",
      },
      {
        id: "phone",
        label: "फोन नंबर",
        labelHi: "फोन नंबर",
        placeholder: "अपना फोन नंबर दर्ज करें",
        placeholderHi: "अपना फोन नंबर दर्ज करें",
        required: true,
        type: "tel",
      },
      {
        id: "email",
        label: "ईमेल पता",
        labelHi: "ईमेल पता",
        placeholder: "अपना ईमेल दर्ज करें (वैकल्पिक)",
        placeholderHi: "अपना ईमेल दर्ज करें (वैकल्पिक)",
        required: false,
        type: "email",
      },
      {
        id: "category",
        label: "पूछताछ श्रेणी",
        labelHi: "पूछताछ श्रेणी",
        placeholder: "एक श्रेणी चुनें",
        placeholderHi: "एक श्रेणी चुनें",
        required: true,
        type: "select",
        options: [
          { value: "womens-collection", label: "महिलाओं का कलेक्शन", labelHi: "महिलाओं का कलेक्शन" },
          { value: "mens-collection", label: "पुरुषों का कलेक्शन", labelHi: "पुरुषों का कलेक्शन" },
          { value: "kids-collection", label: "बच्चों का कलेक्शन", labelHi: "बच्चों का कलेक्शन" },
          { value: "fabrics-vastralaya", label: "फैब्रिक्स और वस्त्रालय", labelHi: "फैब्रिक्स और वस्त्रालय" },
          { value: "bridal-occasion-wear", label: "ब्राइडल और अवसर पहनावा", labelHi: "ब्राइडल और अवसर पहनावा" },
          { value: "winter-wear-accessories", label: "विंटर वियर और एक्सेसरीज़", labelHi: "विंटर वियर और एक्सेसरीज़" },
          { value: "general", label: "सामान्य पूछताछ", labelHi: "सामान्य पूछताछ" },
        ],
      },
      {
        id: "message",
        label: "संदेश",
        labelHi: "संदेश",
        placeholder: "हम आपकी कैसे मदद कर सकते हैं?",
        placeholderHi: "हम आपकी कैसे मदद कर सकते हैं?",
        required: true,
        type: "textarea",
      },
    ],
    submit: "Send Enquiry",
    submitHi: "पूछताछ भेजें",
    submitting: "Sending…",
    submittingHi: "भेजा जा रहा है…",
    note:
      "यह पूछताछ फॉर्म केवल UI के लिए है। वास्तविक सबमिशन अभी तक कनेक्ट नहीं है।",
    noteHi: "यह पूछताछ फॉर्म केवल UI के लिए है। वास्तविक सबमिशन अभी तक कनेक्ट नहीं है।",
    success: "आपकी पूछताछ के लिए धन्यवाद। हम जल्द ही आपसे संपर्क करेंगे।",
    successHi: "आपकी पूछताछ के लिए धन्यवाद। हम जल्द ही आपसे संपर्क करेंगे।",
  },
} as const;

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  category?: string;
  message?: string;
}

export const ContactForm = ({ locale }: ContactFormProps) => {
  const c = copy[locale];
  const isHi = locale === "hi";
  const [formData, setFormData] = React.useState({
    fullName: "",
    phone: "",
    email: "",
    category: "",
    message: "",
  });
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = isHi ? "कृपया अपना नाम दर्ज करें" : "Please enter your name";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = isHi ? "कृपया अपना फोन नंबर दर्ज करें" : "Please enter your phone number";
    }
    if (!formData.category) {
      newErrors.category = isHi ? "कृपया एक श्रेणी चुनें" : "Please select a category";
    }
    if (!formData.message.trim()) {
      newErrors.message = isHi ? "कृपया अपना संदेश दर्ज करें" : "Please enter your message";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    // UI-only: simulate submission then show success state
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  const handleChange = (id: string, value: string) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [id]: undefined }));
    }
  };

  if (submitted) {
    return (
      <section
        id="contact-form"
        className="relative scroll-mt-16 overflow-hidden bg-ivory"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-28 top-24 h-96 w-96 rounded-full bg-champagne/20 blur-3xl" />
          <div className="texture-dots absolute left-0 top-0 h-64 w-64 opacity-30" />
        </div>

        <div className="container-boutique relative z-10 pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24">
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-brand/10 flex items-center justify-center mb-6">
              <span className="text-[32px] text-brand">✦</span>
            </div>
            <h2 className="font-display text-display-lg font-semibold text-brand leading-[1.06] mb-4">
              {isHi ? "धन्यवाद" : "Thank You"}
            </h2>
            <p className="max-w-lg text-[15.5px] leading-relaxed text-secondary">
              {isHi ? c.successHi : c.success}
            </p>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact-form"
      className="relative scroll-mt-16 overflow-hidden bg-[#F1E8D9]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-28 top-24 h-96 w-96 rounded-full bg-champagne/20 blur-3xl" />
        <div className="texture-dots absolute left-0 top-0 h-64 w-64 opacity-30" />
      </div>

      <div className="container-boutique relative z-10 pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24">
        <Reveal>
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="font-display text-[2.3rem] font-semibold leading-none sm:text-[2.85rem] text-[#B08A4C]"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="h-px w-10 sm:w-14 bg-champagne"
            />
            <span
              className={`text-[11px] font-semibold sm:text-[12px] ${isHi ? "tracking-[0.04em]" : "uppercase tracking-[0.22em]"} text-brand`}
            >
              {c.eyebrow}
            </span>
          </div>

          <h2 className="mt-5 font-display text-display-lg font-semibold text-brand leading-[1.06]">
            {c.heading}
          </h2>
          <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-secondary">
            {c.subheading}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-2 max-w-3xl"
            noValidate
          >
            {c.fields.map((field) => (
              <div
                key={field.id}
                className={`flex flex-col gap-2 ${field.type === "textarea" ? "lg:col-span-2" : ""}`}
              >
                <label
                  htmlFor={field.id}
                  className={`flex items-center gap-1.5 text-[13px] font-semibold text-brown ${isHi ? "" : "uppercase tracking-[0.14em]"}`}
                >
                  {isHi ? field.labelHi : field.label}
                  {field.required && (
                    <span className="text-brand">*</span>
                  )}
                </label>
                {field.type === "select" ? (
                  <select
                    id={field.id}
                    value={formData[field.id as keyof typeof formData]}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    className={`input-field ${errors[field.id as keyof FormErrors] ? "border-error" : ""}`}
                  >
                    <option value="">
                      {isHi ? field.placeholderHi : field.placeholder}
                    </option>
                    {field.options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {isHi ? opt.labelHi : opt.label}
                      </option>
                    ))}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea
                    id={field.id}
                    value={formData[field.id as keyof typeof formData]}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    rows={4}
                    className={`input-field min-h-[120px] resize-y ${errors[field.id as keyof FormErrors] ? "border-error" : ""}`}
                  >
                    {formData[field.id as keyof typeof formData]}
                  </textarea>
                ) : (
                  <input
                    id={field.id}
                    type={field.type}
                    value={formData[field.id as keyof typeof formData]}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    placeholder={isHi ? field.placeholderHi : field.placeholder}
                    className={`input-field ${errors[field.id as keyof FormErrors] ? "border-error" : ""}`}
                  />
                )}
                {errors[field.id as keyof FormErrors] && (
                  <p className="mt-1 text-[12px] text-error">
                    {errors[field.id as keyof FormErrors]}
                  </p>
                )}
              </div>
            ))}
            <button
              type="submit"
              className="btn-primary group whitespace-nowrap lg:col-span-2"
            >
              {submitting ? (isHi ? c.submittingHi : c.submitting) : (isHi ? c.submitHi : c.submit)}
              <svg
                className={`h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5 ${submitting ? "animate-spin" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M12 5v14m-5-5 5 5 5-5"
                />
              </svg>
            </button>
            <p className="mt-6 text-[12px] leading-relaxed text-brown/70 max-w-md">
              {isHi ? c.noteHi : c.note}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
