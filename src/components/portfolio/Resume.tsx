import { Download, FileText } from "lucide-react";
import { TIMELINE } from "@/lib/portfolio-data";
import { SectionTitle } from "./SectionTitle";

const DOTS = ["bg-berry", "bg-sun", "bg-mint", "bg-sky"];

export function Resume() {
  return (
    <section id="resume" className="border-y-2 border-border bg-muted px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 sm:flex sm:items-end sm:justify-between">
          <SectionTitle kicker="Résumé" title="Where I've been." sub="Ten years of designing, building and shipping." />
          <div className="mb-10 flex flex-wrap gap-3">
            <a href="/ben-avery-resume.pdf" download className="pop pop-hover inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground">
              <Download className="size-4" /> Download PDF
            </a>
            <a href="/ben-avery-resume.pdf" target="_blank" rel="noreferrer" className="pop pop-hover inline-flex items-center gap-2 rounded-full bg-card px-5 py-3 font-bold">
              <FileText className="size-4" /> Preview
            </a>
          </div>
        </div>
        <ol className="relative space-y-6 border-l-4 border-dashed border-border pl-8">
          {TIMELINE.map((t, i) => (
            <li key={t.role} className="relative">
              <span className={`pop absolute -left-[46px] top-5 size-6 rounded-full ${DOTS[i % 4] ?? "bg-sun"}`} />
              <div className="pop rounded-2xl bg-card p-6">
                <p className="text-sm font-bold uppercase tracking-wider text-primary">{t.period}</p>
                <h3 className="mt-1 text-2xl font-extrabold">{t.role}</h3>
                <p className="font-semibold text-muted-foreground">{t.org}</p>
                <ul className="mt-3 space-y-1">
                  {t.points.map((p) => (
                    <li key={p}>✦ {p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
