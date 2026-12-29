"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import SetlistForm from "../../../../components/setlists/setlist-form";

function EditSetlistForm() {
  const { setlistId } = useParams<{ setlistId: string }>();
  return <SetlistForm setlistId={setlistId} />;
}

export default function EditSetlistPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl animate-pulse space-y-5">
          <div className="h-5 w-28 rounded bg-foreground/10" />
          <div className="h-12 w-2/3 rounded bg-foreground/10" />
          <div className="h-96 rounded-2xl bg-foreground/5" />
        </div>
      }
    >
      <EditSetlistForm />
    </Suspense>
  );
}
