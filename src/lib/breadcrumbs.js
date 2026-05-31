export function getBreadcrumbs(pathname) {
  const parts = pathname.replace(/\/$/, "").split("/").filter(Boolean);

  return parts.map((part, index) => {
    const href = "/" + parts.slice(0, index + 1).join("/");
    const label = part
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    return { label, href };
  });
}
