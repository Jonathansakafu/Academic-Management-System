"use client";

import { useFormState, useFormStatus } from "react-dom";
import Link from "next/link";
import { registerStudent, type RegisterState } from "@/lib/actions/register";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type ClassOption = {
  id: string;
  name: string;
  stream: string | null;
  academicYear: string;
};

const initialState: RegisterState = {};

function messageFor(t: Dictionary, code?: string): string | undefined {
  if (!code) return undefined;
  const map: Record<string, string> = {
    FIX_ERRORS: t.auth.fixErrors,
    CLASS_NOT_FOUND: t.auth.classNotFound,
    EMAIL_TAKEN: t.auth.emailTaken,
    GENERIC_ERROR: t.auth.registerFailed,
    NAME_TOO_SHORT: t.auth.nameTooShort,
    INVALID_EMAIL: t.auth.invalidEmail,
    PASSWORD_TOO_SHORT: t.auth.passwordTooShort,
    CLASS_REQUIRED: t.auth.classRequired,
    PASSWORDS_NO_MATCH: t.auth.passwordsNoMatch,
  };
  return map[code] ?? code;
}

function SubmitButton({ t }: { t: Dictionary }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-md bg-navy py-2.5 font-body text-sm font-medium text-cream transition hover:bg-navy-light disabled:opacity-60"
    >
      {pending ? t.common.submitting : t.auth.registerTitle}
    </button>
  );
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
  required,
  error,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-body text-xs font-medium tracking-wide uppercase text-ink/60"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        aria-invalid={!!error}
        className="mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-2.5 font-body text-sm text-ink placeholder:text-ink/30 focus-visible:border-gold"
      />
      {error && <p className="mt-1 font-body text-xs text-red-600">{error}</p>}
    </div>
  );
}

export default function RegisterForm({
  t,
  classes,
}: {
  t: Dictionary;
  classes: ClassOption[];
}) {
  const [state, formAction] = useFormState(registerStudent, initialState);

  return (
    <form action={formAction} className="mt-8 space-y-5">
      <Field
        id="name"
        label={t.auth.fullName}
        placeholder={t.auth.fullName}
        required
        error={messageFor(t, state.fieldErrors?.name)}
      />
      <Field
        id="email"
        label={t.auth.email}
        type="email"
        placeholder="jina@mfano.com"
        required
        error={messageFor(t, state.fieldErrors?.email)}
      />
      <Field
        id="phone"
        label={`${t.common.phone} (${t.common.optional})`}
        type="tel"
        placeholder="07xx xxx xxx"
        error={messageFor(t, state.fieldErrors?.phone)}
      />

      <div>
        <label
          htmlFor="classId"
          className="block font-body text-xs font-medium tracking-wide uppercase text-ink/60"
        >
          {t.auth.class}
        </label>
        {classes.length > 0 ? (
          <select
            id="classId"
            name="classId"
            required
            defaultValue=""
            aria-invalid={!!state.fieldErrors?.classId}
            className="mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-2.5 font-body text-sm text-ink focus-visible:border-gold"
          >
            <option value="" disabled>
              {t.auth.chooseClass}
            </option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
                {c.stream ? ` ${c.stream}` : ""} — {c.academicYear}
              </option>
            ))}
          </select>
        ) : (
          <p className="mt-2 font-body text-sm text-red-600">{t.auth.noClasses}</p>
        )}
        {state.fieldErrors?.classId && (
          <p className="mt-1 font-body text-xs text-red-600">
            {messageFor(t, state.fieldErrors.classId)}
          </p>
        )}
      </div>

      <Field
        id="password"
        label={t.auth.password}
        type="password"
        placeholder="••••••••"
        required
        error={messageFor(t, state.fieldErrors?.password)}
      />
      <Field
        id="confirmPassword"
        label={t.auth.confirmPassword}
        type="password"
        placeholder="••••••••"
        required
        error={messageFor(t, state.fieldErrors?.confirmPassword)}
      />

      {state.error && (
        <p className="font-body text-sm text-red-600" role="alert">
          {messageFor(t, state.error)}
        </p>
      )}

      <SubmitButton t={t} />

      <p className="text-center font-body text-sm text-ink/60">
        {t.auth.haveAccount}{" "}
        <Link href="/login" className="font-medium text-navy hover:text-gold">
          {t.auth.loginHere}
        </Link>
      </p>
    </form>
  );
}
