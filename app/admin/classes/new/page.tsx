import { getDictionary } from "@/lib/i18n/get-dictionary";
import { createClass } from "@/lib/actions/admin/classes";
import ClassForm from "../class-form";

export default function NewClassPage() {
  const { t } = getDictionary();
  return (
    <div>
      <h1 className="font-display text-2xl text-navy">{t.classes.addNew}</h1>
      <div className="mt-6">
        <ClassForm t={t} action={createClass} mode="create" />
      </div>
    </div>
  );
}
