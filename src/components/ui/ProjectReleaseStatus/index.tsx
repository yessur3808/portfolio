import { ExternalLink } from "lucide-react";

import type { ProjectReleaseStatus as ProjectReleaseStatusItem } from "@/src/data/projects";

type ProjectReleaseStatusProps = {
  items?: ProjectReleaseStatusItem[];
  label: string;
  projectSlug?: string;
  location?: string;
};

export const ProjectReleaseStatus = ({
  items,
  label,
  projectSlug,
  location,
}: ProjectReleaseStatusProps) => {
  if (!items?.length) {
    return null;
  }

  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={`${item.platform}-${item.status}`}
        >
          {item.href ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${item.platform}: ${item.status}`}
              data-analytics-event="app_store_click"
              data-analytics-id={`${projectSlug ?? "project"}_${item.platform.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`}
              data-analytics-label={`${item.platform}: ${item.status}`}
              data-analytics-location={location ?? "project_release_status"}
              data-analytics-project-slug={projectSlug}
              data-analytics-platform={item.platform}
              data-analytics-link-type="store"
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/35 bg-cyan-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-cyan-100 transition-colors hover:border-cyan-200/70 hover:bg-cyan-300/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_7px_rgba(110,231,183,0.75)]"
              />
              <span>{item.platform}</span>
              <span aria-hidden="true" className="text-cyan-200/55">
                ·
              </span>
              <span className="text-cyan-50/85">{item.status}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/25 bg-amber-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-amber-100">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_7px_rgba(252,211,77,0.7)]"
              />
              <span>{item.platform}</span>
              <span aria-hidden="true" className="text-amber-200/55">
                ·
              </span>
              <span className="text-amber-50/80">{item.status}</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
};
