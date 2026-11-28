import { useTranslations } from "next-intl";
import type { Level, Topic } from "@/types/question";

export const LEVEL_DOT: Record<Level, string> = {
  basic: "bg-emerald-500",
  intermediate: "bg-sky-500",
  advanced: "bg-amber-500",
  engineering: "bg-rose-500",
};

export function LevelBadge({ level }: { level: Level }) {
  const t = useTranslations("Levels");

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-xs font-medium">
      <span className={`h-1.5 w-1.5 rounded-full ${LEVEL_DOT[level]}`} />
      {t(`${level}.name`)}
    </span>
  );
}

export function TopicBadge({ topic }: { topic: Topic }) {
  const t = useTranslations("Topics");

  return (
    <span className="inline-flex items-center rounded-full bg-foreground/5 px-2.5 py-0.5 text-xs font-medium text-muted">
      {t(topic)}
    </span>
  );
}
