import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { createTimetableSlot } from "@/lib/actions/admin/timetable";
import TimetableForm from "../timetable-form";

export default async function NewTimetableSlotPage() {
  const { t } = getDictionary();
  const [classes, subjects, teachers] = await Promise.all([
    db.class.findMany({ orderBy: { name: "asc" } }),
    db.subject.findMany({ orderBy: { name: "asc" } }),
    db.teacher.findMany({ include: { user: true }, orderBy: { staffNo: "asc" } }),
  ]);

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.timetable.addNew}</h1>
      <div className="mt-6">
        <TimetableForm
          t={t}
          action={createTimetableSlot}
          mode="create"
          classes={classes.map((c) => ({ id: c.id, label: `${c.name} — ${c.academicYear}` }))}
          subjects={subjects.map((s) => ({ id: s.id, label: s.name }))}
          teachers={teachers.map((tc) => ({ id: tc.id, label: tc.user.name }))}
        />
      </div>
    </div>
  );
}
