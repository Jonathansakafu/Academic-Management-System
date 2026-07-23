import { getDictionary } from "@/lib/i18n/get-dictionary";
import { createSubject } from "@/lib/actions/admin/subjects";
import SubjectForm from "../subject-form";

export default function NewSubjectPage() {
  const { t } = getDictionary();
  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.subjects.addNew}</h1>
      <div className="mt-6">
        <SubjectForm t={t} action={createSubject} mode="create" />
      </div>
    </div>
  );
}
