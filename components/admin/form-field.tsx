export function FormField({
  id,
  label,
  type = "text",
  defaultValue,
  placeholder,
  required,
  error,
}: {
  id: string;
  label: string;
  type?: string;
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-body text-xs font-medium uppercase tracking-wide text-ink/60"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-invalid={!!error}
        className="mt-1.5 w-full rounded-md border border-ink/15 bg-white px-3.5 py-2 font-body text-sm text-ink placeholder:text-ink/30 focus-visible:border-gold"
      />
      {error && <p className="mt-1 font-body text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function FormSelect({
  id,
  label,
  defaultValue,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  defaultValue?: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-body text-xs font-medium uppercase tracking-wide text-ink/60"
      >
        {label}
      </label>
      <select
        id={id}
        name={id}
        required={required}
        defaultValue={defaultValue}
        aria-invalid={!!error}
        className="mt-1.5 w-full rounded-md border border-ink/15 bg-white px-3.5 py-2 font-body text-sm text-ink focus-visible:border-gold"
      >
        {children}
      </select>
      {error && <p className="mt-1 font-body text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function FormTextarea({
  id,
  label,
  defaultValue,
  required,
  error,
  rows = 4,
}: {
  id: string;
  label: string;
  defaultValue?: string;
  required?: boolean;
  error?: string;
  rows?: number;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-body text-xs font-medium uppercase tracking-wide text-ink/60"
      >
        {label}
      </label>
      <textarea
        id={id}
        name={id}
        required={required}
        defaultValue={defaultValue}
        rows={rows}
        aria-invalid={!!error}
        className="mt-1.5 w-full rounded-md border border-ink/15 bg-white px-3.5 py-2 font-body text-sm text-ink placeholder:text-ink/30 focus-visible:border-gold"
      />
      {error && <p className="mt-1 font-body text-xs text-red-600">{error}</p>}
    </div>
  );
}
