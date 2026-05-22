"use client";

import { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {
  SHEPHERD_APPLICATION_STATUSES,
  APPLICATION_STATUS_LABELS,
  type ApplicationStatus,
  type ApplicationWithRelations,
  type Ministry,
  type UserProfile,
} from "@/types/database";
import { PageHeader } from "@/components/authenticated/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

const statusClass: Record<string, string> = {
  pending_approval: "bg-amber-100 text-amber-900",
  pending: "bg-amber-100 text-amber-900",
  approved: "bg-emerald-100 text-emerald-900",
  rejected: "bg-rose-100 text-rose-900",
  withdrawn: "bg-zinc-100 text-zinc-700",
};

export function ApplicationsPanel() {
  const [items, setItems] = useState<ApplicationWithRelations[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [ministries, setMinistries] = useState<Ministry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<ApplicationWithRelations | null>(null);
  const [userId, setUserId] = useState("");
  const [ministryId, setMinistryId] = useState("");
  const [status, setStatus] = useState<ApplicationStatus>("pending_approval");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ApplicationWithRelations | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const [appsRes, usersRes, ministriesRes] = await Promise.all([
      fetch("/api/applications"),
      fetch("/api/users"),
      fetch("/api/ministries"),
    ]);
    const appsJson = await appsRes.json();
    const usersJson = await usersRes.json();
    const ministriesJson = await ministriesRes.json();

    if (!appsRes.ok) {
      setError(appsJson.error ?? "Failed to load applications.");
      setLoading(false);
      return;
    }

    setItems(appsJson.data ?? []);
    setUsers(usersJson.data ?? []);
    setMinistries(ministriesJson.data ?? []);
    setError(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setUserId(users[0]?.id ?? "");
    setMinistryId(ministries[0]?.id ?? "");
    setStatus("pending_approval");
    setNotes("");
    setOpen(true);
  };

  const openEdit = (row: ApplicationWithRelations) => {
    setEditing(row);
    setUserId(row.user_id);
    setMinistryId(row.ministry_id);
    setStatus(row.status);
    setNotes(row.notes ?? "");
    setOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    const payload = { user_id: userId, ministry_id: ministryId, status, notes: notes || null };
    const res = await fetch(
      editing ? `/api/applications/${editing.id}` : "/api/applications",
      {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    const json = await res.json();
    setSaving(false);
    if (!res.ok) {
      setError(json.error ?? "Save failed.");
      return;
    }
    setOpen(false);
    load();
  };

  const performDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/applications/${deleteTarget.id}`, { method: "DELETE" });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error ?? "Delete failed.");
      return;
    }
    setDeleteTarget(null);
    load();
  };

  const userLabel = (row: ApplicationWithRelations) => {
    const u = row.users;
    if (!u) return "Unknown";
    return `${u.first_name} ${u.last_name}`;
  };

  return (
    <>
      <PageHeader
        title="Servant Applications Management"
        description="Review and update servant ministry applications and their status."
        action={
          <Button onClick={openCreate} disabled={!users.length || !ministries.length}>
            <Plus className="mr-2 h-4 w-4" />
            New application
          </Button>
        }
      />

      {error ? (
        <div className="mb-4 rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-800">{error}</div>
      ) : null}

      <Card className="overflow-hidden rounded-2xl border-zinc-200 p-0 shadow-sm">
        {loading ? (
          <p className="p-8 text-sm text-zinc-600">Loading applications…</p>
        ) : items.length === 0 ? (
          <p className="p-8 text-sm text-zinc-600">No applications yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Servant</TableHead>
                <TableHead>Ministry</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Notes</TableHead>
                <TableHead className="w-[120px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium text-zinc-950">{userLabel(row)}</TableCell>
                  <TableCell>{row.ministries?.name ?? "—"}</TableCell>
                  <TableCell>
                    <Badge className={statusClass[row.status] ?? "bg-zinc-100"}>
                      {APPLICATION_STATUS_LABELS[row.status] ?? row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs truncate text-zinc-600">
                    {row.notes || "—"}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => openEdit(row)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => setDeleteTarget(row)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit application" : "New application"}</DialogTitle>
            <DialogDescription>Link a servant to a ministry with a status and optional notes.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Servant</Label>
              <Select value={userId} onChange={(e) => setUserId(e.target.value)}>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.first_name} {u.last_name} ({u.email_address ?? "no email"})
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Ministry</Label>
              <Select value={ministryId} onChange={(e) => setMinistryId(e.target.value)}>
                {ministries.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={status}
                onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
              >
                {SHEPHERD_APPLICATION_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {APPLICATION_STATUS_LABELS[s] ?? s}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
            <Button className="w-full" onClick={handleSave} disabled={saving}>
              {saving ? "Saving…" : "Save application"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete application?"
        description={
          deleteTarget
            ? `Remove the application for ${userLabel(deleteTarget)} to ${deleteTarget.ministries?.name ?? "this ministry"}? This cannot be undone.`
            : ""
        }
        confirmLabel="Delete application"
        cancelLabel="Keep application"
        variant="destructive"
        onConfirm={performDelete}
      />
    </>
  );
}
