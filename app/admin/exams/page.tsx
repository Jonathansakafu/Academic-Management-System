import Link from "next/link";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { deleteExam } from "@/lib/actions/admin/exams";
import { DeleteButton } from "@/components/admin/delete-button";
import { ErrorBanner } from "@/components/admin/error-banner";
import ExamForm from "./exam-form";

export default async function ExamsPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const { t } = getDictionary();
  const exams = await db.exam.findMany({
    include: { _count: { select: { results: true } } },
    orderBy: { id: "desc" },
  });

  return (
    <div>
      {searchParams.error === "blocked" && (
        <ErrorBanner message={t.common.deleteBlocked} />
      )}
      <h1 className="font-display text-2xl text-navy">{t.exams.title}</h1>
      <p className="mt-1 font-body text-sm text-ink/60">{t.exams.subtitle}</p>

      <div className="mt-6 rounded-lg border border-ink/10 bg-white p-5">
        <ExamForm t={t} />
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-ink/10 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-ink/10 font-body text-xs uppercase tracking-wide text-ink/50">
              <th className="px-5 py-3">{t.exams.examName}</th>
              <th className="px-5 py-3">{t.exams.term}</th>
              <th className="px-5 py-3">{t.exams.academicYear}</th>
              <th className="px-5 py-3">{t.results.title}</th>
              <th className="px-5 py-3 text-right">{t.common.actions}</th>
            </tr>
          </thead>
          <tbody>
            {exams.map((e) => (
              <tr key={e.id} className="border-b border-ink/5 last:border-0">
                <td className="px-5 py-3 font-body text-sm text-ink">{e.name}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{e.term}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">{e.academicYear}</td>
                <td className="px-5 py-3 font-body text-sm text-ink/70">
                  {e._count.results}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-4">
                    <Link
                      href={`/admin/exams/${e.id}`}
                      className="font-body text-xs font-medium text-navy hover:text-gold"
                    >
                      {t.common.viewAll}
                    </Link>
                    <DeleteButton
                      action={deleteExam.bind(null, e.id)}
                      confirmMessage={t.exams.deleteConfirm}
                      label={t.common.delete}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!exams.length && (
          <p className="px-5 py-6 font-body text-sm text-ink/50">{t.common.noResults}</p>
        )}
      </div>
    </div>
  );
}
