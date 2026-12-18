export type ApiLocale = "en" | "es" | "pt-br";

const DEFAULT_LOCALE: ApiLocale = "en";

export const resolveApiLocale = (htmlLang?: string | null): ApiLocale => {
  const primary = (htmlLang ?? "").trim().toLowerCase().split(/[-_]/)[0];

  if (primary === "es") return "es";
  if (primary === "pt") return "pt-br";
  if (primary === "en") return "en";

  return DEFAULT_LOCALE;
};

export const getApiLocale = (): ApiLocale =>
  resolveApiLocale(document.documentElement.lang);
