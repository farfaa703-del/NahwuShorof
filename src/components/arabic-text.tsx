const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

export function ArabicText({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "p" | "span";
}) {
  const content = typeof children === "string" ? children : "";
  const hasArabic = ARABIC_RE.test(content);

  return (
    <Tag
      dir={hasArabic ? "rtl" : "auto"}
      lang={hasArabic ? "ar" : "id"}
      className={`${hasArabic ? "arabic" : ""} ${className}`}
      style={{ unicodeBidi: "plaintext" }}
    >
      {children}
    </Tag>
  );
}
