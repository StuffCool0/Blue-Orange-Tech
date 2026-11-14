import type { Metadata } from "next";
import { LoginForm } from "@/components/site/admin-forms";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 pt-16">
      <LoginForm />
    </div>
  );
}
