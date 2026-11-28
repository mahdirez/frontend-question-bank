import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import QuestionsExplorer from "@/components/QuestionsExplorer";
import { getAllQuestions } from "@/lib/questions";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("QuestionsPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

function ExplorerSkeleton() {
  return (
    <div className="animate-pulse space-y-4" aria-hidden="true">
      <div className="h-10 rounded-xl bg-card" />
      <div className="h-6 w-2/3 rounded-full bg-card" />
      <div className="h-6 w-1/2 rounded-full bg-card" />
      <div className="space-y-3 pt-6">
        <div className="h-24 rounded-xl bg-card" />
        <div className="h-24 rounded-xl bg-card" />
        <div className="h-24 rounded-xl bg-card" />
      </div>
    </div>
  );
}

export default async function QuestionsPage() {
  const t = await getTranslations("QuestionsPage");
  const questions = getAllQuestions();

  return (
    <section className="py-12">
      <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="mt-2 mb-8 text-muted">{t("subtitle")}</p>

      <Suspense fallback={<ExplorerSkeleton />}>
        <QuestionsExplorer questions={questions} />
      </Suspense>
    </section>
  );
}
