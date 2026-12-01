import { containsArabic, repairMojibake } from "@/lib/text";

export function ArabicText({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "p" | "span";
}) {
  const content = typeof children === "string" ? repairMojibake(children) : children;
  const hasArabic = typeof content === "string" && containsArabic(content);

  return (
    <Tag
      dir={hasArabic ? "rtl" : "auto"}
      lang={hasArabic ? "ar" : "id"}
      className={`${hasArabic ? "arabic" : ""} ${className}`}
      style={{ unicodeBidi: "plaintext" }}
    >
      {content}
    </Tag>
  );
}
