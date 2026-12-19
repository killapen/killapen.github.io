import { useState, type FormEvent } from "react";

interface ContactFormProps {
  email: string;
}

type Status = "idle" | "submitting" | "success" | "error";

type FieldErrors = Record<string, string[]>;

const endpoint = import.meta.env.PUBLIC_FORMSPREE_ENDPOINT;

export default function ContactForm({ email }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  if (!endpoint || endpoint.trim() === "") {
    return (
      <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm xl:p-8">
        <h3 className="font-heading text-2xl font-semibold text-text">Send a message</h3>
        <p className="mt-6 text-sm leading-relaxed text-muted">
          The contact form is not configured yet. You can email me directly at{" "}
          <a
            className="text-primary underline underline-offset-4 transition-colors hover:text-text focus-visible:text-text"
            href={`mailto:${email}`}
          >
            {email}
          </a>
          .
        </p>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("_gotcha")) {
      setStatus("success");
      form.reset();
      setFieldErrors({});
      return;
    }

    setStatus("submitting");
    setFieldErrors({});

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setFieldErrors((data?.errors as FieldErrors) ?? {});
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function errorFor(field: string) {
    return fieldErrors[field]?.[0];
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text placeholder:text-muted focus:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm xl:p-8">
      <h3 className="font-heading text-2xl font-semibold text-text">Send a message</h3>
      {status === "success" ? (
        <div className="flex flex-1 items-center">
          <p className="text-sm leading-relaxed text-text" role="status" aria-live="polite">
            Thanks! Your message has been sent. I'll reply as soon as I can.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate={false} className="flex flex-1 flex-col">
          <div className="mt-6 flex flex-1 flex-col gap-3">
            <div>
              <label className="mb-1 block text-sm font-semibold text-text" htmlFor="name">
                Name
              </label>
              <input
                className={inputClass}
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                aria-invalid={Boolean(errorFor("name"))}
                aria-describedby={errorFor("name") ? "name-error" : undefined}
              />
              {errorFor("name") && (
                <p className="mt-2 text-sm text-primary" id="name-error">
                  {errorFor("name")}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-text" htmlFor="email">
                Email
              </label>
              <input
                className={inputClass}
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                aria-invalid={Boolean(errorFor("email"))}
                aria-describedby={errorFor("email") ? "email-error" : undefined}
              />
              {errorFor("email") && (
                <p className="mt-2 text-sm text-primary" id="email-error">
                  {errorFor("email")}
                </p>
              )}
            </div>

            <div className="flex flex-1 flex-col">
              <label className="mb-1 block text-sm font-semibold text-text" htmlFor="message">
                Message
              </label>
              <textarea
                className={`${inputClass} min-h-[5rem] flex-1 resize-y`}
                id="message"
                name="message"
                required
                rows={3}
                aria-invalid={Boolean(errorFor("message"))}
                aria-describedby={errorFor("message") ? "message-error" : undefined}
              />
              {errorFor("message") && (
                <p className="mt-2 text-sm text-primary" id="message-error">
                  {errorFor("message")}
                </p>
              )}
            </div>
          </div>

          <div className="sr-only" aria-hidden="true">
            <label htmlFor="_gotcha">Leave this field empty</label>
            <input id="_gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          {status === "error" && (
            <p className="mt-3 text-sm leading-relaxed text-text" role="status" aria-live="polite">
              Something went wrong. Please try again or email me directly at{" "}
              <a
                className="text-primary underline underline-offset-4 transition-colors hover:text-text focus-visible:text-text"
                href={`mailto:${email}`}
              >
                {email}
              </a>
              .
            </p>
          )}

          <button
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-surface shadow-sm transition-[transform,box-shadow,background-color] hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/10 active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-sm"
            type="submit"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Send message"}
          </button>
        </form>
      )}
    </div>
  );
}
