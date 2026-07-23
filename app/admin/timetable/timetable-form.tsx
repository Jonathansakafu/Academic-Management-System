"use client";

import { useFormState } from "react-dom";
import { FormField, FormSelect } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import type { FormState } from "@/lib/actions/admin/students";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

type Option = { id: string; label: string };

export default function TimetableForm({
  t,
  action,
  mode,
  classes,
  subjects,
  teachers,
  initial,
}: {
  t: Dictionary;
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
  mode: "create" | "edit";
  classes: Option[];
  subjects: Option[];
  teachers: Option[];
  initial?: {
    classId: string;
    subjectId: string;
    teacherId: string;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    room?: string | null;
  };
}) {
  const [state, formAction] = useFormState(action, {});
  const days = t.timetable.days as unknown as Record<string, string>;

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormSelect
          id="classId"
          label={t.classes.title}
          required
          defaultValue={initial?.classId}
          error={state.fieldErrors?.classId}
        >
          <option value="">{t.common.selectPlaceholder}</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </FormSelect>
        <FormSelect
          id="subjectId"
          label={t.subjects.title}
          required
          defaultValue={initial?.subjectId}
          error={state.fieldErrors?.subjectId}
        >
          <option value="">{t.common.selectPlaceholder}</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </FormSelect>
        <FormSelect
          id="teacherId"
          label={t.teachers.title}
          required
          defaultValue={initial?.teacherId}
          error={state.fieldErrors?.teacherId}
        >
          <option value="">{t.common.selectPlaceholder}</option>
          {teachers.map((tc) => (
            <option key={tc.id} value={tc.id}>
              {tc.label}
            </option>
          ))}
        </FormSelect>
        <FormSelect
          id="dayOfWeek"
          label={t.timetable.day}
          required
          defaultValue={initial?.dayOfWeek ? String(initial.dayOfWeek) : ""}
          error={state.fieldErrors?.dayOfWeek}
        >
          <option value="">{t.common.selectPlaceholder}</option>
          {Object.entries(days).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </FormSelect>
        <FormField
          id="startTime"
          label={t.timetable.startTime}
          type="time"
          required
          defaultValue={initial?.startTime}
          error={state.fieldErrors?.startTime}
        />
        <FormField
          id="endTime"
          label={t.timetable.endTime}
          type="time"
          required
          defaultValue={initial?.endTime}
          error={state.fieldErrors?.endTime}
        />
        <FormField
          id="room"
          label={`${t.timetable.room} (${t.common.optional})`}
          defaultValue={initial?.room ?? ""}
          error={state.fieldErrors?.room}
        />
      </div>

      {state.error && (
        <p className="font-body text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}

      <SubmitButton
        label={mode === "create" ? t.common.create : t.common.update}
        pendingLabel={t.common.saving}
      />
    </form>
  );
}
