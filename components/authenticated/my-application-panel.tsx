"use client";

import { useCallback, useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";
import type { ApplicationWithRelations } from "@/types/database";
import { APPLICATION_STATUS_LABELS } from "@/types/database";
import { PageHeader } from "@/components/authenticated/page-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const statusClass: Record<string, string> = {
  pending_approval: "bg-amber-100 text-amber-900",
  pending: "bg-amber-100 text-amber-900",
  approved: "bg-emerald-100 text-emerald-900",
  rejected: "bg-rose-100 text-rose-900",
  withdrawn: "bg-zinc-100 text-zinc-700",
};

export function MyApplicationPanel() {
  const [application, setApplication] = useState<ApplicationWithRelations | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/me/application");
    const json = await res.json();
    if (!res.ok) {
      setError(json.error ?? "Unable to load your application.");
      setLoading(false);
      return;
    }
    setApplication(json.data ?? null);
    setError(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <PageHeader
        title="My servant application"
        description="Track the ministry you applied for and your current approval status. Contact a shepherd if you have questions."
      />

      {error ? (
        <div className="mb-4 rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-800">{error}</div>
      ) : null}

      <Card className="rounded-2xl border-zinc-200 bg-white p-8 shadow-sm">
        {loading ? (
          <p className="text-sm text-zinc-600">Loading your application…</p>
        ) : !application ? (
          <div className="space-y-3 text-center">
            <ClipboardList className="mx-auto h-10 w-10 text-amber-600" />
            <p className="text-sm text-zinc-600">
              No application was found for your account. If you just signed up, confirm your email
              and sign in again.
            </p>
          </div>
        ) : (
          <dl className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-1">
              <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Ministry
              </dt>
              <dd className="text-lg font-semibold text-zinc-950">
                {application.ministries?.name ?? "—"}
              </dd>
              {application.ministries?.description ? (
                <dd className="text-sm leading-6 text-zinc-600">
                  {application.ministries.description}
                </dd>
              ) : null}
            </div>
            <div className="space-y-1">
              <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Status
              </dt>
              <dd>
                <Badge className={statusClass[application.status] ?? "bg-zinc-100 text-zinc-800"}>
                  {APPLICATION_STATUS_LABELS[application.status] ?? application.status}
                </Badge>
              </dd>
            </div>
            <div className="space-y-1 sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Submitted
              </dt>
              <dd className="text-sm text-zinc-700">
                {new Date(application.created_at).toLocaleString()}
              </dd>
            </div>
            {application.notes ? (
              <div className="space-y-1 sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Notes from shepherd
                </dt>
                <dd className="rounded-2xl bg-zinc-50 px-4 py-3 text-sm leading-6 text-zinc-700">
                  {application.notes}
                </dd>
              </div>
            ) : null}
          </dl>
        )}
      </Card>
    </>
  );
}
