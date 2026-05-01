"use client";

import { AuthForm } from "@/components/auth/auth-forms";
import { checkSession } from "@/lib/session";

export default function SignUpPage() {

  checkSession();

  return <AuthForm mode="register" />;
}