"use client";
import { useParams } from "next/navigation";
import { PracticeSetPage } from "@/features/learning/practice/PracticeSetPage";

export default function Page() {
  const params = useParams<{ setId: string }>();
  return <PracticeSetPage setId={params.setId} />;
}
