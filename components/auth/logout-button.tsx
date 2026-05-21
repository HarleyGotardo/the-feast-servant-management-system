"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

type LogoutButtonProps = ButtonProps & {
  showIcon?: boolean;
  label?: string;
};

export function LogoutButton({
  showIcon = true,
  label = "Log out",
  variant = "ghost",
  size = "sm",
  className,
  ...props
}: LogoutButtonProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        className={className}
        onClick={() => setOpen(true)}
        {...props}
      >
        {showIcon ? <LogOut className="mr-1 h-4 w-4" /> : null}
        {label}
      </Button>

      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Log out?"
        description="You will leave the servant dashboard and return to the public site. You can sign in again anytime."
        confirmLabel="Log out"
        cancelLabel="Stay signed in"
        variant="default"
        onConfirm={handleLogout}
      />
    </>
  );
}
