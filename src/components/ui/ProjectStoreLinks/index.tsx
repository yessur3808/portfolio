import type { SVGProps } from "react";

import type { ProjectReleaseStatus } from "@/src/data/projects";

type ProjectStoreLinksProps = {
  items?: ProjectReleaseStatus[];
  projectTitle: string;
  projectSlug: string;
  location: string;
};

const AppleIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M16.365 1.43c0 1.14-.417 2.185-1.103 2.983-.743.855-1.963 1.51-3.032 1.425-.135-1.099.393-2.268 1.055-2.987.735-.806 2.001-1.382 3.08-1.421Zm3.746 15.012c-.58 1.296-.857 1.875-1.603 3.019-1.041 1.596-2.51 3.587-4.329 3.6-1.617.015-2.036-1.059-4.234-1.047-2.198.012-2.66 1.064-4.276 1.05-1.82-.016-3.212-1.813-4.254-3.41C-1.5 15.19-1.808 9.964.002 6.71c1.287-2.312 3.318-3.665 5.228-3.665 1.943 0 3.165 1.057 4.77 1.057 1.557 0 2.504-1.06 4.754-1.06 1.7 0 3.503.926 4.79 2.527-4.207 2.306-3.523 8.316.567 10.873Z" />
  </svg>
);

const AndroidIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.523 15.341c-.551 0-.999-.449-.999-1 0-.55.448-.999.999-.999s.999.449.999.999c0 .551-.448 1-.999 1Zm-11.046 0c-.551 0-.999-.449-.999-1 0-.55.448-.999.999-.999s.999.449.999.999c0 .551-.448 1-.999 1Zm11.405-6.02 1.997-3.459a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152l-2.022 3.503A12.02 12.02 0 0 0 12 7.851c-1.853 0-3.59.393-5.137 1.099L4.841 5.447a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.998 3.459C2.689 11.187.343 14.659 0 18.761h24c-.344-4.102-2.689-7.574-6.118-9.44Z" />
  </svg>
);

const isAppleStore = (platform: string) =>
  /\b(iOS|App Store)\b/i.test(platform);

const isAndroidStore = (platform: string) =>
  /\b(Android|Google Play)\b/i.test(platform);

const activeClassName =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[color:var(--border-soft)] bg-[rgba(15,23,42,0.72)] text-[color:var(--text-main)] transition-all duration-200 motion-reduce:transition-none hover:border-[color:var(--border-cyan)] hover:text-[color:var(--accent-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-cyan)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--bg-deep)]";

const disabledClassName =
  "inline-flex h-9 w-9 shrink-0 cursor-not-allowed items-center justify-center rounded-md border border-slate-700/60 bg-slate-950/45 text-slate-500 opacity-55";

export const ProjectStoreLinks = ({
  items,
  projectTitle,
  projectSlug,
  location,
}: ProjectStoreLinksProps) => {
  const appleStore = items?.find((item) => isAppleStore(item.platform));
  const androidStore = items?.find((item) => isAndroidStore(item.platform));

  if (!appleStore && !androidStore) {
    return null;
  }

  const appleLabel = appleStore?.href
    ? `Open ${projectTitle} on the Apple App Store`
    : `${projectTitle} on the Apple App Store — ${appleStore?.status ?? "unavailable"}`;
  const androidLabel = androidStore?.href
    ? `Open ${projectTitle} on Google Play`
    : `${projectTitle} on Google Play — ${androidStore?.status ?? "coming soon"}`;

  return (
    <>
      {appleStore ? (
        appleStore.href ? (
          <a
            href={appleStore.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={appleLabel}
            title={appleLabel}
            data-analytics-event="app_store_click"
            data-analytics-id={`${projectSlug}_ios_app_store`}
            data-analytics-label={appleLabel}
            data-analytics-location={location}
            data-analytics-project-slug={projectSlug}
            data-analytics-platform={appleStore.platform}
            data-analytics-link-type="store"
            className={activeClassName}
          >
            <AppleIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-label={appleLabel}
            title={appleLabel}
            className={disabledClassName}
          >
            <AppleIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        )
      ) : null}

      {androidStore ? (
        androidStore.href ? (
          <a
            href={androidStore.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={androidLabel}
            title={androidLabel}
            data-analytics-event="app_store_click"
            data-analytics-id={`${projectSlug}_google_play`}
            data-analytics-label={androidLabel}
            data-analytics-location={location}
            data-analytics-project-slug={projectSlug}
            data-analytics-platform={androidStore.platform}
            data-analytics-link-type="store"
            className={activeClassName}
          >
            <AndroidIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-label={androidLabel}
            title={androidLabel}
            className={disabledClassName}
          >
            <AndroidIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        )
      ) : null}
    </>
  );
};
