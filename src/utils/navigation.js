export function normalizePath(pathname = window.location.pathname) {
  const cleanPath = String(pathname).split("?")[0].split("#")[0];
  return cleanPath.replace(/\/+$/, "") || "/";
}

export function navigateTo(href, onRouteChange) {
  if (!href) return;

  if (href.startsWith("mailto:")) {
    window.location.href = href;
    return;
  }

  if (href.startsWith("http")) {
    window.open(href, "_blank", "noopener,noreferrer");
    return;
  }

  const [rawPathAndQuery, rawHash] = href.split("#");
  const [rawPath, rawQuery] = (rawPathAndQuery || "").split("?");
  const targetPath = normalizePath(rawPath || window.location.pathname);
  const currentPath = normalizePath(window.location.pathname);
  const search = rawQuery ? `?${rawQuery}` : targetPath === currentPath ? window.location.search : "";

  if (targetPath !== currentPath) {
    const nextUrl = `${targetPath}${search}${rawHash ? `#${rawHash}` : ""}`;
    window.history.pushState({}, "", nextUrl);
    if (onRouteChange) onRouteChange(targetPath, rawHash || "");
    if (!rawHash) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    return;
  }

  if (rawHash) {
    const el = document.getElementById(rawHash);
    if (el) {
      window.history.replaceState({}, "", `${targetPath}${search}#${rawHash}`);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}
