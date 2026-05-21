"use client";

import { useCallback, useEffect, useState } from "react";
import { Pencil, UserPlus, X } from "lucide-react";
import type { Ministry, UserWithMinistries } from "@/types/database";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

export function UsersPanel() {
  const [items, setItems] = useState<UserWithMinistries[]>([]);
  const [ministries, setMinistries] = useState<Ministry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [assignOpen, setAssignOpen] = useState(false);
  const [editing, setEditing] = useState<UserWithMinistries | null>(null);
  const [assignUserId, setAssignUserId] = useState("");
  const [assignMinistryId, setAssignMinistryId] = useState("");
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [saving, setSaving] = useState(false);
  const [removeTarget, setRemoveTarget] = useState<{
    linkId: number;
    ministryName: string;
    userName: string;
  } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const [usersRes, ministriesRes] = await Promise.all([
      fetch("/api/users"),
      fetch("/api/ministries"),
    ]);
    const usersJson = await usersRes.json();
    const ministriesJson = await ministriesRes.json();

    if (!usersRes.ok) {
      setError(usersJson.error ?? "Failed to load users.");
      setLoading(false);
      return;
    }

    setItems(usersJson.data ?? []);
    setMinistries(ministriesJson.data ?? []);
    setError(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openEdit = (row: UserWithMinistries) => {
    setEditing(row);
    setFirstName(row.first_name);
    setMiddleName(row.middle_name ?? "");
    setLastName(row.last_name);
    setMobileNumber(row.mobile_number);
    setEmailAddress(row.email_address ?? "");
    setBirthdate(row.birthdate);
    setEditOpen(true);
  };

  const openAssign = (userId: string) => {
    setAssignUserId(userId);
    setAssignMinistryId(ministries[0]?.id ?? "");
    setAssignOpen(true);
  };

  const handleSaveProfile = async () => {
    if (!editing) return;
    setSaving(true);
    const res = await fetch("/api/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editing.id,
        first_name: firstName,
        middle_name: middleName || null,
        last_name: lastName,
        mobile_number: mobileNumber,
        email_address: emailAddress || null,
        birthdate,
      }),
    });
    const json = await res.json();
    setSaving(false);
    if (!res.ok) {
      setError(json.error ?? "Update failed.");
      return;
    }
    setEditOpen(false);
    load();
  };

  const handleAssign = async () => {
    setSaving(true);
    const res = await fetch("/api/users-ministries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: assignUserId,
        ministry_id: assignMinistryId,
      }),
    });
    const json = await res.json();
    setSaving(false);
    if (!res.ok) {
      setError(json.error ?? "Could not assign ministry.");
      return;
    }
    setAssignOpen(false);
    load();
  };

  const performRemoveMinistry = async () => {
    if (!removeTarget) return;
    const res = await fetch(`/api/users-ministries/${removeTarget.linkId}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error ?? "Remove failed.");
      return;
    }
    setRemoveTarget(null);
    load();
  };

  return (
    <>
      <PageHeader
        title="User Management"
        description="View servants, update profiles, and manage which ministries they belong to."
      />

      {error ? (
        <div className="mb-4 rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-800">{error}</div>
      ) : null}

      <Card className="overflow-hidden rounded-2xl border-zinc-200 p-0 shadow-sm">
        {loading ? (
          <p className="p-8 text-sm text-zinc-600">Loading users…</p>
        ) : items.length === 0 ? (
          <p className="p-8 text-sm text-zinc-600">No users in the system yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Ministries</TableHead>
                <TableHead className="w-[160px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium text-zinc-950">
                    {row.first_name} {row.middle_name ? `${row.middle_name} ` : ""}
                    {row.last_name}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-zinc-600">{row.email_address ?? "—"}</div>
                    <div className="text-xs text-zinc-500">{row.mobile_number}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-2">
                      {(row.users_ministries ?? []).length === 0 ? (
                        <span className="text-sm text-zinc-500">None</span>
                      ) : (
                        row.users_ministries.map((link) => (
                          <Badge key={link.id} className="gap-1 bg-amber-100 pr-1 text-amber-900">
                            {link.ministries?.name ?? "Ministry"}
                            <button
                              type="button"
                              className="rounded-full p-0.5 hover:bg-zinc-200"
                              onClick={() =>
                                setRemoveTarget({
                                  linkId: link.id,
                                  ministryName: link.ministries?.name ?? "this ministry",
                                  userName: `${row.first_name} ${row.last_name}`,
                                })
                              }
                              aria-label="Remove ministry"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => openEdit(row)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => openAssign(row.id)}>
                        <UserPlus className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Update servant contact and personal details.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>First name</Label>
              <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Middle name</Label>
              <Input value={middleName} onChange={(e) => setMiddleName(e.target.value)} />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Last name</Label>
              <Input value={lastName} onChange={(e) => setLastName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Mobile</Label>
              <Input value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Birthdate</Label>
              <Input type="date" value={birthdate} onChange={(e) => setBirthdate(e.target.value)} />
            </div>
          </div>
          <Button className="mt-4 w-full" onClick={handleSaveProfile} disabled={saving}>
            {saving ? "Saving…" : "Save profile"}
          </Button>
        </DialogContent>
      </Dialog>

      <Dialog open={assignOpen} onOpenChange={setAssignOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign ministry</DialogTitle>
            <DialogDescription>Add this servant to a ministry team.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Ministry</Label>
              <Select value={assignMinistryId} onChange={(e) => setAssignMinistryId(e.target.value)}>
                {ministries.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </Select>
            </div>
            <Button className="w-full" onClick={handleAssign} disabled={saving}>
              {saving ? "Assigning…" : "Assign ministry"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!removeTarget}
        onOpenChange={(open) => !open && setRemoveTarget(null)}
        title="Remove ministry assignment?"
        description={
          removeTarget
            ? `Remove ${removeTarget.ministryName} from ${removeTarget.userName}? They can be assigned again later.`
            : ""
        }
        confirmLabel="Remove assignment"
        cancelLabel="Cancel"
        variant="destructive"
        onConfirm={performRemoveMinistry}
      />
    </>
  );
}
