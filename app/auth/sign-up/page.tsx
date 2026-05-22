"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { MinistrySelect } from "@/components/auth/ministry-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function SignUpPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [ministryId, setMinistryId] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmedEmail, setConfirmedEmail] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setStatus("idle");

    if (password !== confirmPassword) {
      setStatus("error");
      setMessage("Passwords do not match.");
      return;
    }

    if (!ministryId) {
      setStatus("error");
      setMessage("Please select a ministry to apply for.");
      return;
    }

    setIsSubmitting(true);

    const response = await fetch("/api/auth/sign-up", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName,
        middleName,
        lastName,
        mobileNumber,
        birthdate,
        email,
        password,
        ministryId,
      }),
    });

    let result: { error?: string; message?: string } = {};
    try {
      result = await response.json();
    } catch {
      result = {};
    }

    if (!response.ok) {
      setStatus("error");
      setMessage(result?.error ?? "Unable to submit your application.");
      setIsSubmitting(false);
      return;
    }

    setStatus("idle");
    setMessage(null);
    setConfirmedEmail(email);
    setConfirmModalOpen(true);
    setIsSubmitting(false);
  };

  const handleConfirmModalOk = () => {
    setConfirmModalOpen(false);
    router.push("/auth/login");
  };

  return (
    <div className="min-h-screen bg-background px-6 py-14 text-foreground sm:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-amber-800 shadow-sm">
              Apply to serve
            </div>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
                Apply to become a servant at The Feast.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-zinc-700">
                Submit your application with your details and preferred ministry. After you confirm
                your email, you can log in to track your approval status.
              </p>
            </div>
            <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
              <ol className="list-decimal space-y-2 pl-5 text-sm text-zinc-600">
                <li>Fill out the application form</li>
                <li>Confirm your email address</li>
                <li>Log in to view your application status</li>
              </ol>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="default" size="lg" asChild>
                  <Link href="/auth/login">Already have an account?</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/">Back to home</Link>
                </Button>
              </div>
            </div>
          </div>

          <Card className="rounded-[2rem] border-transparent bg-white/95 p-8 shadow-lg h-[760px] max-h-[85vh] overflow-hidden">
            <div className="flex h-full flex-col overflow-hidden">
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold text-zinc-950">Servant application</h2>
                <p className="mt-2 text-sm text-zinc-600">
                  Your application will be reviewed by a shepherd after you confirm your email.
                </p>
              </div>

              <div className="mt-8 overflow-y-auto pr-2">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <MinistrySelect value={ministryId} onChange={setMinistryId} required />

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={firstName}
                        onChange={(event) => setFirstName(event.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="middleName">Middle Name</Label>
                      <Input
                        id="middleName"
                        value={middleName}
                        onChange={(event) => setMiddleName(event.target.value)}
                        placeholder="Optional"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={lastName}
                        onChange={(event) => setLastName(event.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mobileNumber">Mobile Number</Label>
                      <Input
                        id="mobileNumber"
                        value={mobileNumber}
                        onChange={(event) => setMobileNumber(event.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="birthdate">Birthdate</Label>
                      <Input
                        id="birthdate"
                        type="date"
                        value={birthdate}
                        onChange={(event) => setBirthdate(event.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                      />
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                          id="password"
                          type="password"
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Confirm password</Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          value={confirmPassword}
                          onChange={(event) => setConfirmPassword(event.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {message && status === "error" ? (
                    <div className="rounded-3xl bg-rose-100 p-4 text-sm text-rose-800">{message}</div>
                  ) : null}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting || !ministryId}
                  >
                    {isSubmitting ? "Submitting application…" : "Submit application"}
                  </Button>
                </form>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Dialog open={confirmModalOpen} onOpenChange={setConfirmModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <MailCheck className="h-6 w-6" aria-hidden />
            </div>
            <DialogTitle>Application submitted</DialogTitle>
            <DialogDescription>
              A confirmation email was sent to{" "}
              <span className="font-medium text-zinc-950">{confirmedEmail}</span>. Please confirm
              your email, then log in to track your servant application status.
            </DialogDescription>
          </DialogHeader>
          <Button type="button" size="lg" className="mt-4 w-full" onClick={handleConfirmModalOk}>
            Okay
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
