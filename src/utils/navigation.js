export function normalizePath(pathname = window.location.pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

export function navigateTo(href, onRouteChange) {
  if (!href) return;

  if (href.startsWith("http") || href.startsWith("mailto:")) {
    window.open(href, "_blank", "noopener,noreferrer");
    return;
  }

  const [rawPath, rawHash] = href.split("#");
  const targetPath = normalizePath(rawPath || window.location.pathname);
  const currentPath = normalizePath(window.location.pathname);

  if (targetPath !== currentPath) {
    const nextUrl = rawHash ? `${targetPath}#${rawHash}` : targetPath;
    window.history.pushState({}, "", nextUrl);
    if (onRouteChange) onRouteChange(targetPath);

    if (rawHash) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const el = document.getElementById(rawHash);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    return;
  }

  if (rawHash) {
    const el = document.getElementById(rawHash);
    if (el) {
      window.history.replaceState({}, "", `${targetPath}#${rawHash}`);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}
