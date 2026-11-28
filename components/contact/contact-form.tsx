"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { TREATMENTS } from "@/data/treatments";

interface FormValues {
  name: string;
  phone: string;
  treatment: string;
  message: string;
}

const labelClass =
  "mb-1.5 block text-sm font-medium text-[var(--color-ink)]";

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm transition-colors focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20";

const errorClass = "mt-1.5 text-xs text-[var(--color-emergency)]";

export function ContactForm() {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      phone: "",
      treatment: "",
      message: "",
    },
  });

  async function onSubmit() {
    // Demo only. Connect this handler to your appointment service before going live.
    await new Promise<void>((resolve) => setTimeout(resolve, 900));
    setSubmitted(true);
  }

  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-[var(--shadow-soft)] sm:p-8">
      <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
        Appointment Request
      </h3>
      <p className="mt-2 text-sm text-[var(--color-muted)]">
        Enter your name, phone number, and reason for visiting.
      </p>

      {submitted ? (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 flex flex-col items-center rounded-2xl bg-[var(--color-bg-light)] px-5 py-10 text-center"
        >
          <CheckCircle2
            aria-hidden="true"
            className="h-10 w-10 text-[var(--color-accent)]"
          />
          <div role="status">
            <p className="mt-4 font-semibold text-[var(--color-ink)]">
              Demo submission complete
            </p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              To request an appointment, call or WhatsApp the clinic using the
              contact details on this page.
            </p>
          </div>
          <button
            type="button"
            className="mt-5 rounded-md px-3 py-2 text-sm font-semibold text-[var(--color-ink)] underline underline-offset-4"
            onClick={() => {
              reset();
              setSubmitted(false);
            }}
          >
            Start over
          </button>
        </motion.div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 space-y-5"
          aria-busy={isSubmitting}
        >
          <div>
            <label htmlFor={`${id}-name`} className={labelClass}>
              Full Name
            </label>
            <input
              {...register("name", {
                required: "Please enter your name",
                setValueAs: (value: string) => value.trim(),
              })}
              id={`${id}-name`}
              type="text"
              autoComplete="name"
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${id}-name-error` : undefined}
              className={fieldClass}
              placeholder="Your full name"
            />
            {errors.name && (
              <p id={`${id}-name-error`} role="alert" className={errorClass}>
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-phone`} className={labelClass}>
              Phone Number
            </label>
            <input
              {...register("phone", {
                required: "Please enter your phone number",
                setValueAs: (value: string) => value.trim(),
                validate: (value) =>
                  /^\+?\d{10,15}$/.test(value.replace(/[\s-]/g, "")) ||
                  "Enter a valid phone number with 10 to 15 digits",
              })}
              id={`${id}-phone`}
              type="tel"
              autoComplete="tel"
              aria-required="true"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
              className={fieldClass}
              placeholder="+91 98765 43210"
            />
            {errors.phone && (
              <p id={`${id}-phone-error`} role="alert" className={errorClass}>
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-treatment`} className={labelClass}>
              Concern / Treatment
            </label>
            <select
              {...register("treatment", {
                required: "Please select a concern",
              })}
              id={`${id}-treatment`}
              aria-required="true"
              aria-invalid={Boolean(errors.treatment)}
              aria-describedby={
                errors.treatment ? `${id}-treatment-error` : undefined
              }
              className={fieldClass}
            >
              <option value="" disabled>
                Select a concern
              </option>
              {TREATMENTS.map((treatment) => (
                <option key={treatment.slug} value={treatment.shortName}>
                  {treatment.shortName}
                </option>
              ))}
              <option value="General Consultation">
                General Consultation
              </option>
            </select>
            {errors.treatment && (
              <p
                id={`${id}-treatment-error`}
                role="alert"
                className={errorClass}
              >
                {errors.treatment.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-message`} className={labelClass}>
              Message (Optional)
            </label>
            <textarea
              {...register("message")}
              id={`${id}-message`}
              rows={4}
              className={`${fieldClass} resize-y`}
              placeholder="Enter a brief note"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-clinic px-4 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-lifted)] disabled:opacity-60"
          >
            <Send aria-hidden="true" className="h-4 w-4" />
            {isSubmitting ? "Processing..." : "Submit Demo Request"}
          </button>
        </form>
      )}
    </div>
  );
}