"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({
  label,
  pendingLabel,
}: {
  label: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-navy px-5 py-2.5 font-body text-sm font-medium text-cream transition hover:bg-navy-light disabled:opacity-60"
    >
      {pending ? pendingLabel : label}
    </button>
  );
}
