"use client";

import { useEffect } from "react";

import { trackEvent } from "@/src/lib/analytics";

const CLICKABLE_SELECTOR = 'button, a[href], [role="button"]';
const MAX_ANALYTICS_VALUE_LENGTH = 100;

const normalizeValue = (value?: string | null): string | undefined => {
  const normalized = value?.replace(/\s+/g, " ").trim();
  return normalized
    ? normalized.slice(0, MAX_ANALYTICS_VALUE_LENGTH)
    : undefined;
};

const slugifyValue = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 80);

const getControlLabel = (control: HTMLElement): string =>
  normalizeValue(
    control.dataset.analyticsLabel ??
      control.getAttribute("aria-label") ??
      control.getAttribute("title") ??
      control.textContent,
  ) ?? "Unlabelled control";

const getControlLocation = (control: HTMLElement): string => {
  const explicitLocation = normalizeValue(control.dataset.analyticsLocation);
  if (explicitLocation) {
    return explicitLocation;
  }

  const region = control.closest<HTMLElement>(
    "section[id], nav[aria-label], header, footer, main",
  );

  if (!region) {
    return "document";
  }

  return normalizeValue(
    region.id ||
      region.getAttribute("aria-label") ||
      region.tagName.toLowerCase(),
  ) ?? "document";
};

const getDestination = (control: HTMLElement): string | undefined => {
  if (!(control instanceof HTMLAnchorElement)) {
    return undefined;
  }

  const rawHref = control.getAttribute("href");
  if (!rawHref) {
    return undefined;
  }

  try {
    const destination = new URL(rawHref, window.location.href);
    if (destination.protocol === "mailto:" || destination.protocol === "tel:") {
      return destination.protocol.slice(0, -1);
    }

    const path = `${destination.pathname}${destination.hash}`;
    return destination.origin === window.location.origin
      ? path
      : `${destination.origin}${path}`;
  } catch {
    return normalizeValue(rawHref);
  }
};

const getSharedEventData = (control: HTMLElement) => {
  const label = getControlLabel(control);
  const controlType =
    control instanceof HTMLAnchorElement ? "link" : "button";

  return {
    interaction_type: controlType,
    button_id:
      normalizeValue(control.dataset.analyticsId ?? control.id) ??
      `${controlType}_${slugifyValue(label) || "unlabelled"}`,
    button_label: label,
    button_location: getControlLocation(control),
    destination: getDestination(control),
    page_path: window.location.pathname,
    project_slug: normalizeValue(control.dataset.analyticsProjectSlug),
    platform: normalizeValue(control.dataset.analyticsPlatform),
    link_type: normalizeValue(control.dataset.analyticsLinkType),
  };
};

export const AnalyticsInteractionTracker = () => {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const control = event.target.closest<HTMLElement>(CLICKABLE_SELECTOR);
      if (!control || control.dataset.analyticsIgnore === "true") {
        return;
      }

      trackEvent(
        control.dataset.analyticsEvent || "ui_interaction",
        getSharedEventData(control),
      );
    };

    const handleChange = (event: Event) => {
      if (!(event.target instanceof HTMLSelectElement)) {
        return;
      }

      const control = event.target;
      const label =
        normalizeValue(control.dataset.analyticsLabel) ??
        normalizeValue(
          control.closest("label")?.querySelector("span")?.textContent,
        ) ??
        normalizeValue(control.getAttribute("aria-label")) ??
        "Selection control";

      trackEvent(control.dataset.analyticsEvent || "ui_selection", {
        interaction_type: "select",
        button_id:
          normalizeValue(control.dataset.analyticsId ?? control.id) ??
          `select_${slugifyValue(label) || "unlabelled"}`,
        button_label: label,
        button_location: getControlLocation(control),
        selection_value: normalizeValue(
          control.selectedOptions[0]?.textContent ?? control.value,
        ),
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("change", handleChange);

    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("change", handleChange);
    };
  }, []);

  return null;
};
