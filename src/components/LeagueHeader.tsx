import Link from "next/link";
import { formatDateRange } from "@/lib/tournament-utils";

type Props = {
  division?: string;
  parkName?: string;
  startDate?: string;
  endDate?: string;
  showBackLink?: boolean;
};

export function LeagueHeader({
  division,
  parkName,
  startDate,
  endDate,
  showBackLink,
}: Props) {
  const isHomepage = !division;
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-8 md:py-12">
        {showBackLink && (
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-widest text-muted hover:text-baseball-red transition-colors mb-4"
          >
            <span aria-hidden="true">←</span>
            All Tournaments
          </Link>
        )}
        <p
          className={
            isHomepage
              ? "font-display text-4xl md:text-6xl uppercase tracking-tight leading-none text-baseball-red"
              : "text-xl md:text-3xl font-bold uppercase tracking-[0.12em] text-baseball-red"
          }
        >
          {isHomepage ? (
            <Link href="/" className="hover:opacity-90 transition-opacity">
              Morgan County Baseball League
            </Link>
          ) : (
            "Morgan County Baseball League"
          )}
        </p>
        {division && (
          <h1 className="font-display text-4xl md:text-6xl uppercase mt-3 leading-none tracking-tight text-ink">
            {division}
          </h1>
        )}
        {isHomepage && (
          <p className="mt-4 text-sm md:text-base text-muted max-w-xl">
            Tournament brackets, schedules, and results for end-of-season county play.
          </p>
        )}
        {division && parkName && startDate && endDate && (
          <p className="mt-3 text-sm md:text-base text-muted">
            <span className="font-medium text-ink-soft">{parkName}</span>
            <span className="mx-2 text-muted-soft">·</span>
            <span>{formatDateRange(startDate, endDate)}</span>
          </p>
        )}
      </div>
    </header>
  );
}
