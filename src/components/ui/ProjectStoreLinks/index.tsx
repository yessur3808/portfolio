import type { SVGProps } from "react";

import type { ProjectReleaseStatus } from "@/src/data/projects";

type ProjectStoreLinksProps = {
  items?: ProjectReleaseStatus[];
  projectTitle: string;
  projectSlug: string;
  location: string;
};

const AppleIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 384 512" fill="currentColor" {...props}>
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.6-26.6-46.8-41.3-84.7-44.2-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.6 4 184.8 4 272.8 4 298.8 8.8 325.6 18.4 353c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-88-61.7-90.2Zm-57.5-163.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-33.3Z" />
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
            <AppleIcon className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-label={appleLabel}
            title={appleLabel}
            className={disabledClassName}
          >
            <AppleIcon className="h-[18px] w-[18px]" aria-hidden="true" />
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
