"use client";

import { Button } from "@mui/material";
import Link from "next/link";
import { useEffect, useState } from "react";

/** Only internal course/phase IDs are accepted, never an arbitrary return URL. */
export function feedbackUnitReturn(search: string): { href: string; query: string } | null {
  const params = new URLSearchParams(search);
  const id = params.get("returnCourse");
  const phase = params.get("returnPhase");
  const valid = (part: string) => /^[a-zA-Z0-9_-]{1,130}$/.test(part);
  if (!id || !valid(id) || (phase && !valid(phase))) return null;
  const query = new URLSearchParams({ returnCourse: id });
  if (phase) query.set("returnPhase", phase);
  return {
    href: `/courses/roadmap/${encodeURIComponent(id)}/learn${phase ? `?phase=${encodeURIComponent(phase)}` : ""}`,
    query: query.toString(),
  };
}

export function ReturnToFeedbackUnit() {
  const [href, setHref] = useState<string | null>(null);
  useEffect(() => setHref(feedbackUnitReturn(window.location.search)?.href ?? null), []);
  return href ? <Button component={Link} href={href} variant="outlined">元の単元の学習に戻る</Button> : null;
}
