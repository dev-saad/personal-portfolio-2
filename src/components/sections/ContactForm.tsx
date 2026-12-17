"use client";

import MagneticButton from "@/components/motion/MagneticButton";
import SlotText from "@/components/motion/SlotText";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { DURATION, EASE } from "@/lib/motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Loader2, MailCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const contactSchema = z.object({
  fullname: z
    .string()
    .trim()
    .min(1, "Please enter your full name.")
    .refine(
      (value) => value.split(/\s+/).length >= 2,
      "Please enter both first and last name."
    ),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .email("Please enter a valid email address."),
  company: z.string().optional(),
  message: z
    .string()
    .trim()
    .min(30, "Message must be at least 30 characters.")
    .max(500, "Message cannot exceed 500 characters."),
  access_key: z.string(),
});

type ContactValues = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [messageLength, setMessageLength] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullname: "",
      email: "",
      company: "",
      message: "",
      access_key: PORTFOLIO_DATA.web3formsAccessKey,
    },
  });

  const onSubmit = async (values: ContactValues) => {
    if (isSuccess) {
      setIsSuccess(false);
      reset();
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed");
      }

      setIsSuccess(true);
      toast.success("Message sent — I will reply shortly.");
    } catch {
      toast.error(
        `Could not send right now. Please email ${PORTFOLIO_DATA.email} directly.`
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl border border-border bg-bg p-6 sm:p-10"
    >
      <input type="hidden" {...register("access_key")} />

      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: DURATION.hover, ease: EASE.editorial }}
            className="flex min-h-[360px] flex-col items-center justify-center gap-4 text-center"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-accent-bright text-accent-ink">
              <MailCheck className="size-7" />
            </span>
            <h2 className="font-display text-2xl font-bold text-ink">
              Thanks for sharing your project idea.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-ink-muted">
              Your message landed safely. I will review it and respond directly
              to your email shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsSuccess(false);
                reset();
              }}
              className="mt-2 inline-flex min-h-11 cursor-pointer items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink active:scale-[0.98]"
            >
              Send another inquiry
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="fields"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: DURATION.hover, ease: EASE.editorial }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullname"
                  className="mb-2 block font-mono text-xs uppercase tracking-[0.12em] text-ink-muted"
                >
                  Full Name *
                </label>
                <Input
                  id="fullname"
                  placeholder="Jane Doe"
                  hasError={!!errors.fullname}
                  {...register("fullname")}
                />
                <AnimatePresence>
                  {errors.fullname ? (
                    <motion.p
                      role="alert"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: DURATION.micro }}
                      className="mt-1.5 text-xs text-danger"
                    >
                      {errors.fullname.message}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-mono text-xs uppercase tracking-[0.12em] text-ink-muted"
                >
                  Email *
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jane@company.com"
                  hasError={!!errors.email}
                  {...register("email")}
                />
                <AnimatePresence>
                  {errors.email ? (
                    <motion.p
                      role="alert"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: DURATION.micro }}
                      className="mt-1.5 text-xs text-danger"
                    >
                      {errors.email.message}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>

            <div>
              <label
                htmlFor="company"
                className="mb-2 block font-mono text-xs uppercase tracking-[0.12em] text-ink-muted"
              >
                Company / Organization (Optional)
              </label>
              <Input
                id="company"
                placeholder="Studio or Business Name"
                {...register("company")}
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="message"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted"
                >
                  Project Details *
                </label>
                <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                  {messageLength} / 500
                </span>
              </div>
              <Textarea
                id="message"
                placeholder="Tell me about your goals, timeline, and what you're building..."
                hasError={!!errors.message}
                {...register("message", {
                  onChange: (e) => setMessageLength(e.target.value.length),
                })}
              />
              <AnimatePresence>
                {errors.message ? (
                  <motion.p
                    role="alert"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: DURATION.micro }}
                    className="mt-1.5 text-xs text-danger"
                  >
                    {errors.message.message}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>

            <div className="pt-2">
              <MagneticButton strength={0.2}>
                <button
                  type="submit"
                  disabled={isSending}
                  className="group relative inline-flex min-h-12 cursor-pointer items-center gap-2.5 overflow-hidden rounded-full bg-surface-contrast px-7 py-3 font-sans text-sm font-semibold text-ink-on-contrast transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent-bright hover:text-accent-ink active:scale-[0.98] disabled:opacity-60"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <SlotText>Send Inquiry</SlotText>
                      <span className="relative flex size-5 items-center justify-center overflow-hidden rounded-full bg-accent-bright text-accent-ink transition-colors duration-300 group-hover:bg-accent-ink group-hover:text-accent-bright">
                        <ArrowUpRight className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4 group-hover:translate-x-4" />
                        <ArrowUpRight className="absolute size-3.5 -translate-x-4 translate-y-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
                      </span>
                    </>
                  )}
                </button>
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
