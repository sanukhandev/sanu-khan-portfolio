/**
 * Safe runtime URL helpers for data-driven links & images in ZaakiyJS 0.1.0-beta.0.
 * ZaakiyJS compiler rule ZC1005 requires JSX href/src attributes to be static literals;
 * these helpers validate every dynamic URL against an explicit safe-scheme allowlist
 * before assigning it to the native DOM element.
 */

export function isSafeHttpOrRelativeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  if (trimmed.startsWith("https://")) return true;
  if (trimmed.startsWith("mailto:") || trimmed.startsWith("tel:")) return true;
  return false;
}

export function bindSafeHref(url: string): (el: HTMLAnchorElement | null) => void {
  return (el: HTMLAnchorElement | null) => {
    if (el && isSafeHttpOrRelativeUrl(url)) {
      el.href = url;
    }
  };
}

export function bindSafeImgSrc(url: string): (el: HTMLImageElement | null) => void {
  return (el: HTMLImageElement | null) => {
    if (el && isSafeHttpOrRelativeUrl(url)) {
      el.src = url;
    }
  };
}
