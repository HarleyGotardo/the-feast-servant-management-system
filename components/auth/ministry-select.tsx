"use client";

import { useEffect, useState } from "react";
import type { Ministry } from "@/types/database";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";

type MinistrySelectProps = {
  value: string;
  onChange: (ministryId: string) => void;
  required?: boolean;
  className?: string;
};

export function MinistrySelect({ value, onChange, required, className }: MinistrySelectProps) {
  const [ministries, setMinistries] = useState<Pick<Ministry, "id" | "name" | "description">[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/ministries/public");
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Could not load ministries.");
        setLoading(false);
        return;
      }
      const list = json.data ?? [];
      setMinistries(list);
      if (list.length > 0 && !value) {
        onChange(list[0].id);
      }
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- initial default only
  }, []);

  const selected = ministries.find((m) => m.id === value);

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor="ministry">Ministry you want to serve in</Label>
      {loading ? (
        <p className="text-sm text-zinc-500">Loading ministries…</p>
      ) : error ? (
        <p className="text-sm text-rose-700">{error}</p>
      ) : ministries.length === 0 ? (
        <p className="text-sm text-amber-800">
          No ministries are available yet. Please contact a shepherd before applying.
        </p>
      ) : (
        <>
          <Select
            id="ministry"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
          >
            {ministries.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </Select>
          {selected ? (
            <p className="rounded-2xl border border-amber-100 bg-amber-50/80 px-4 py-3 text-sm leading-6 text-zinc-700">
              {selected.description}
            </p>
          ) : null}
        </>
      )}
    </div>
  );
}
