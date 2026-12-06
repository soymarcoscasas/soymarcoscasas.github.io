"use client";

import Link from "next/link";
import { useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { privacy } from "@/content/privacy";
import { profile } from "@/content/profile";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { useHCaptcha } from "@/hooks/useHCaptcha";
import { cn } from "@/lib/utils";

const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const IS_DEV = process.env.NODE_ENV === "development";
// En desarrollo no se envía nada: Web3Forms rechaza los tokens de la clave de prueba de hCaptcha.
const SIMULATE = IS_DEV;

// hCaptcha no admite localhost: en desarrollo se usa su clave de prueba oficial, que valida sin preguntar.
// En producción, la clave pública compartida que Web3Forms indica para su plan gratuito.
const HCAPTCHA_SITEKEY = IS_DEV
  ? "10000000-ffff-ffff-ffff-000000000001"
  : "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

const LIMITS = { name: 100, email: 254, message: 5000 } as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = "name" | "email" | "message" | "consent";
type Values = { name: string; email: string; message: string; consent: boolean };
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "success" | "error";

const EMPTY: Values = { name: "", email: "", message: "", consent: false };
const FIELD_ORDER: Field[] = ["name", "email", "message", "consent"];

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Escribe tu nombre.";
  if (!values.email.trim()) errors.email = "Escribe tu correo electrónico.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Ese correo no parece válido.";
  if (!values.message.trim()) errors.message = "Escribe tu mensaje.";
  if (!values.consent) errors.consent = "Marca la casilla para poder enviar el mensaje.";
  return errors;
}

async function send(values: Values, captchaToken: string): Promise<void> {
  if (SIMULATE) {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    if (values.message.includes("#error")) throw new Error("Simulated error");
    return;
  }
  if (!ACCESS_KEY) throw new Error("Missing access key");

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: `Mensaje desde el portfolio: ${values.name.trim()}`,
      from_name: "Portfolio de Marcos Casas",
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
      "h-captcha-response": captchaToken,
    }),
  });
  const result: unknown = await response.json().catch(() => null);
  const ok = typeof result === "object" && result !== null && "success" in result && result.success === true;
  if (!response.ok || !ok) throw new Error("Submission failed");
}

const inputClass =
  "mt-2 block w-full rounded-md border bg-surface/60 px-3 py-2.5 text-foreground transition-colors duration-200 focus:border-accent";

export function ContactForm() {
  const id = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const honeypotRef = useRef<HTMLInputElement>(null);
  const fieldRefs = useRef<Partial<Record<Field, HTMLInputElement | HTMLTextAreaElement | null>>>({});
  const {
    containerRef: captchaRef,
    token: captchaToken,
    status: captchaStatus,
    reset: resetCaptcha,
    retry: retryCaptcha,
  } = useHCaptcha(values.consent, HCAPTCHA_SITEKEY);

  const fieldId = (field: Field) => `${id}-${field}`;
  const errorId = (field: Field) => `${id}-${field}-error`;
  const captchaErrorId = `${id}-captcha-error`;
  const sending = status === "sending";
  const captchaMissing = submitted && values.consent && !captchaToken;

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = event.target;
    const checked = type === "checkbox" && (event.target as HTMLInputElement).checked;
    const next = { ...values, [name]: type === "checkbox" ? checked : value };
    setValues(next);
    if (name === "consent" && !checked) resetCaptcha();
    if (submitted) setErrors(validate(next));
    if (status === "success" || status === "error") setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    setSubmitted(true);

    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }
    if (!captchaToken) {
      captchaRef.current?.querySelector("iframe")?.focus();
      return;
    }

    if (honeypotRef.current?.checked) {
      resetCaptcha();
      setValues(EMPTY);
      setSubmitted(false);
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      await send(values, captchaToken);
      setValues(EMPTY);
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      // El token es de un solo uso. Sin "enviado" pendiente, su ausencia no se marca como error.
      setSubmitted(false);
      resetCaptcha();
    }
  };

  const describedBy = (field: Field) => (errors[field] ? errorId(field) : undefined);

  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={errorId(field)} className="mt-1.5 text-sm text-error">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={handleSubmit} className="max-w-prose">
      {SIMULATE && (
        <p className="mb-6 rounded-md border border-dashed border-route px-3 py-2 font-mono text-xs leading-relaxed text-muted">
          Modo prueba (solo con npm run dev): el envío se simula y no sale nada, y
          hCaptcha usa su clave de prueba, que valida sin preguntar. Escribe #error en el mensaje
          para probar el estado de error.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId("name")} className="text-sm font-medium text-foreground">
            Nombre
          </label>
          <input
            ref={(element) => {
              fieldRefs.current.name = element;
            }}
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={cn(inputClass, errors.name ? "border-error" : "border-line")}
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor={fieldId("email")} className="text-sm font-medium text-foreground">
            Correo electrónico
          </label>
          <input
            ref={(element) => {
              fieldRefs.current.email = element;
            }}
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={LIMITS.email}
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={cn(inputClass, errors.email ? "border-error" : "border-line")}
          />
          {fieldError("email")}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={fieldId("message")} className="text-sm font-medium text-foreground">
          Mensaje
        </label>
        <textarea
          ref={(element) => {
            fieldRefs.current.message = element;
          }}
          id={fieldId("message")}
          name="message"
          rows={6}
          required
          maxLength={LIMITS.message}
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
          className={cn(inputClass, "resize-y", errors.message ? "border-error" : "border-line")}
        />
        {fieldError("message")}
      </div>

      <div hidden aria-hidden="true">
        <label>
          No marques esta casilla
          <input ref={honeypotRef} type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <section
        aria-labelledby={`${id}-privacy-title`}
        className="mt-6 rounded-lg border border-line bg-surface/40 p-4 text-xs leading-relaxed text-muted"
      >
        <h3 id={`${id}-privacy-title`} className="font-mono text-foreground">
          Protección de datos
        </h3>
        <dl className="mt-2 grid gap-x-4 gap-y-1 sm:grid-cols-[auto_1fr]">
          {privacy.notice.map((item) => (
            <div key={item.label} className="contents">
              <dt className="font-medium text-foreground">{item.label}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-4">
        <div className="flex items-start gap-3">
          <input
            ref={(element) => {
              fieldRefs.current.consent = element;
            }}
            id={fieldId("consent")}
            name="consent"
            type="checkbox"
            required
            checked={values.consent}
            onChange={handleChange}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy("consent")}
            className="mt-0.5 size-4 shrink-0 accent-accent"
          />
          <label htmlFor={fieldId("consent")} className="text-sm text-muted">
            He leído y acepto la{" "}
            <Link href="/privacidad" className="text-accent-text underline underline-offset-4">
              política de privacidad
            </Link>{" "}
            y que se cargue hCaptcha para comprobar que no soy un robot.
          </label>
        </div>
        {fieldError("consent")}
      </div>

      <div hidden={!values.consent} className="mt-4">
        <div ref={captchaRef} />
        <div role="status" aria-live="polite" className="text-sm text-muted">
          {captchaStatus === "loading" && <p className="mt-2">Cargando la verificación de hCaptcha…</p>}
        </div>
        {captchaStatus === "load-error" && (
          <p className="mt-2 text-sm text-error">
            No se ha podido cargar hCaptcha. Revisa la conexión o si algún bloqueador lo impide.{" "}
            <button type="button" onClick={retryCaptcha} className="underline underline-offset-4">
              Reintentar
            </button>
          </p>
        )}
        {captchaStatus === "challenge-error" && (
          <p className="mt-2 text-sm text-error">La verificación ha fallado. Vuelve a intentarlo.</p>
        )}
        {captchaMissing && (
          <p id={captchaErrorId} className="mt-1.5 text-sm text-error">
            Completa la verificación de hCaptcha para poder enviar el mensaje.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-2 rounded-md bg-button px-5 py-2.5 text-sm font-medium text-on-accent transition-colors duration-200 hover:bg-button-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending ? "Enviando…" : "Enviar mensaje"}
        </button>
      </div>

      <div role="status" aria-live="polite" className="mt-4 text-sm">
        {sending && <p className="text-muted">Enviando el mensaje…</p>}
        {status === "success" && (
          <p className="rounded-md border border-accent/40 bg-accent-soft px-3 py-2 text-foreground">
            Mensaje enviado :D Gracias por escribirme. Te responderé lo antes posible (normalmente en uno o
            dos días).
          </p>
        )}
      </div>
      <div role="alert" className="text-sm">
        {status === "error" && (
          <p className="mt-2 rounded-md border border-error/50 px-3 py-2 text-foreground">
            No se ha podido enviar el mensaje. Vuelve a marcar «Soy humano» para reintentarlo o
            escríbeme por{" "}
            <ExternalLink href={profile.linkedin} className="text-accent-text underline underline-offset-4">
              LinkedIn
            </ExternalLink>
            .
          </p>
        )}
      </div>
    </form>
  );
}
