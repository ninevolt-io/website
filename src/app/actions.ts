"use server";

import { headers } from "next/headers";
import { contactEmail } from "@/lib/contact";
import { sendInquiry } from "@/lib/inquiry";

export async function submitInquiry(data: FormData) {
  const requestHeaders = await headers();
  const client = process.env.VERCEL
    ? requestHeaders.get("x-vercel-forwarded-for")?.split(",")[0].trim()
    : undefined;
  return sendInquiry(data, client || "local", contactEmail);
}
