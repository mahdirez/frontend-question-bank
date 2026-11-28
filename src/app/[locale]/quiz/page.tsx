import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Quiz from "@/components/quiz/Quiz";
import { getAllQuestions } from "@/lib/questions";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("QuizPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function QuizPage() {
  const t = await getTranslations("QuizPage");
  const questions = getAllQuestions();

  return (
    <section className="mx-auto max-w-2xl py-12">
      <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="mt-2 mb-8 text-muted">{t("subtitle")}</p>

      <Quiz questions={questions} />
    </section>
  );
}
