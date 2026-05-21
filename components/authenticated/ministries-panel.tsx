"use client";

import { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import type { Ministry } from "@/types/database";
import { PageHeader } from "@/components/authenticated/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function MinistriesPanel() {
  const [items, setItems] = useState<Ministry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Ministry | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Ministry | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/ministries");
    const json = await res.json();
    if (!res.ok) {
      setError(json.error ?? "Failed to load ministries.");
      setLoading(false);
      return;
    }
    setItems(json.data ?? []);
    setError(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setDescription("");
    setOpen(true);
  };

  const openEdit = (row: Ministry) => {
    setEditing(row);
    setName(row.name);
    setDescription(row.description);
    setOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    const payload = { name, description };
    const res = await fetch(
      editing ? `/api/ministries/${editing.id}` : "/api/ministries",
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
    const res = await fetch(`/api/ministries/${deleteTarget.id}`, { method: "DELETE" });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error ?? "Delete failed.");
      return;
    }
    setDeleteTarget(null);
    load();
  };

  return (
    <>
      <PageHeader
        title="Ministry Management"
        description="Create and maintain ministry teams servants can apply to or join."
        action={
          <Button onClick={openCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Add ministry
          </Button>
        }
      />

      {error ? (
        <div className="mb-4 rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-800">{error}</div>
      ) : null}

      <Card className="overflow-hidden rounded-2xl border-zinc-200 p-0 shadow-sm">
        {loading ? (
          <p className="p-8 text-sm text-zinc-600">Loading ministries…</p>
        ) : items.length === 0 ? (
          <p className="p-8 text-sm text-zinc-600">No ministries yet. Add your first ministry.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="w-[120px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium text-zinc-950">{row.name}</TableCell>
                  <TableCell className="max-w-md text-zinc-600">{row.description}</TableCell>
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
            <DialogTitle>{editing ? "Edit ministry" : "New ministry"}</DialogTitle>
            <DialogDescription>Ministry details appear in applications and user assignments.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="ministry-name">Name</Label>
              <Input id="ministry-name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ministry-desc">Description</Label>
              <Textarea
                id="ministry-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
            <Button className="w-full" onClick={handleSave} disabled={saving}>
              {saving ? "Saving…" : "Save ministry"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete ministry?"
        description={
          deleteTarget
            ? `"${deleteTarget.name}" will be permanently removed. Related applications may also be deleted.`
            : ""
        }
        confirmLabel="Delete ministry"
        cancelLabel="Keep ministry"
        variant="destructive"
        onConfirm={performDelete}
      />
    </>
  );
}
