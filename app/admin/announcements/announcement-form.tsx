"use client";

import { useFormState } from "react-dom";
import { FormField, FormSelect, FormTextarea } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { createAnnouncement } from "@/lib/actions/admin/announcements";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function AnnouncementForm({
  t,
  classes,
}: {
  t: Dictionary;
  classes: { id: string; label: string }[];
}) {
  const [state, formAction] = useFormState(createAnnouncement, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <FormField id="title" label={t.common.name} required error={state.fieldErrors?.title} />
      <FormTextarea id="body" label={t.announcements.body} required error={state.fieldErrors?.body} />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormSelect id="targetRole" label={t.announcements.audience} error={state.fieldErrors?.targetRole}>
          <option value="">{t.announcements.audienceAll}</option>
          <option value="ADMIN">{t.roles.ADMIN}</option>
          <option value="TEACHER">{t.roles.TEACHER}</option>
          <option value="STUDENT">{t.roles.STUDENT}</option>
          <option value="PARENT">{t.roles.PARENT}</option>
        </FormSelect>
        <FormSelect
          id="classId"
          label={`${t.classes.title} (${t.common.optional})`}
          error={state.fieldErrors?.classId}
        >
          <option value="">{t.announcements.audienceAll}</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </FormSelect>
      </div>

      {state.error && (
        <p className="font-body text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}

      <SubmitButton label={t.announcements.addNew} pendingLabel={t.common.saving} />
    </form>
  );
}
