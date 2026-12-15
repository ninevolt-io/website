export const contactEmail = "hello@ninevolt.io";

export function inquiryLink(data: FormData) {
  const company = String(data.get("company") ?? "").trim();
  const body = [
    data.get("message"),
    "",
    data.get("name"),
    ...(company ? [company] : []),
    data.get("email"),
  ].join("\r\n");

  return `mailto:${contactEmail}?subject=Project%20inquiry&body=${encodeURIComponent(body)}`;
}
