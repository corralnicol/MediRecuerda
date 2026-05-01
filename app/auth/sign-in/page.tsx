"use client";

import { AuthForm } from "@/components/auth/auth-forms";
import { checkSession } from "@/lib/session";

export default function SignInPage() {

  checkSession();

  return <AuthForm mode="login" />;
}