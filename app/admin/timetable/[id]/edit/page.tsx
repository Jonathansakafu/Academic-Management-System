import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { updateTimetableSlot } from "@/lib/actions/admin/timetable";
import TimetableForm from "../../timetable-form";

export default async function EditTimetableSlotPage({
  params,
}: {
  params: { id: string };
}) {
  const { t } = getDictionary();
  const [slot, classes, subjects, teachers] = await Promise.all([
    db.timetable.findUnique({ where: { id: params.id } }),
    db.class.findMany({ orderBy: { name: "asc" } }),
    db.subject.findMany({ orderBy: { name: "asc" } }),
    db.teacher.findMany({ include: { user: true }, orderBy: { staffNo: "asc" } }),
  ]);
  if (!slot) notFound();

  const boundAction = updateTimetableSlot.bind(null, slot.id);

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.common.edit}</h1>
      <div className="mt-6">
        <TimetableForm
          t={t}
          action={boundAction}
          mode="edit"
          classes={classes.map((c) => ({ id: c.id, label: `${c.name} — ${c.academicYear}` }))}
          subjects={subjects.map((s) => ({ id: s.id, label: s.name }))}
          teachers={teachers.map((tc) => ({ id: tc.id, label: tc.user.name }))}
          initial={slot}
        />
      </div>
    </div>
  );
}
