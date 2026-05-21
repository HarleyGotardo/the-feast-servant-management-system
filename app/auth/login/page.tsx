"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setStatus("idle");
    setIsSubmitting(true);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    let result: any = {};
    try {
      const contentLength = response.headers.get("content-length");
      const contentType = response.headers.get("content-type");
      if (contentLength === "0" || !contentType || !contentType.includes("application/json")) {
        result = {};
      } else {
        result = await response.json();
      }
    } catch (e) {
      result = {};
    }

    if (!response.ok) {
      setStatus("error");
      setMessage(result?.error ?? "Unable to sign in.");
      setIsSubmitting(false);
      return;
    }

    setStatus("success");
    setMessage(result?.message || "Signed in successfully. Redirecting...");
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-background px-6 py-14 text-foreground sm:px-10 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-amber-800 shadow-sm">
              Welcome back
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Log in to your servant account.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-zinc-700">
              Use the email address you registered with to sign in and manage your servant profile.
            </p>
          </div>

          <Card className="rounded-[2rem] border-transparent bg-white/95 p-8 shadow-lg">
            <form className="space-y-6" onSubmit={handleSubmit}>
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
              </div>

              {message ? (
                <div className={`rounded-3xl p-4 text-sm ${status === "error" ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"}`}>
                  {message}
                </div>
              ) : null}

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Signing in..." : "Sign in"}
              </Button>
            </form>

            <div className="mt-6 flex flex-col gap-3 text-sm text-zinc-700 sm:flex-row sm:items-center sm:justify-between">
              <p>New to The Feast?</p>
              <Button variant="outline" size="sm" asChild>
                <Link href="/auth/sign-up">Create a new account</Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
