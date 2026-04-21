"use client";

import { useState } from "react";
import {
  EyeIcon,
  EyeOffIcon,
  MailIcon,
  LockIcon,
  CheckIcon,
  ShieldIcon,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

function PasswordInput({
  id,
  placeholder,
}: {
  id: string;
  placeholder: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input
        id={id}
        type={show ? "text" : "password"}
        placeholder={placeholder}
        className="pr-9"
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
      >
        {show ? (
          <EyeOffIcon className="size-4" />
        ) : (
          <EyeIcon className="size-4" />
        )}
      </button>
    </div>
  );
}

const features = [
  "Real-time KPI overview",
  "Protected admin-only access",
  "Connected Firebase data pipeline",
];

export default function AuthPagesPage() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-background shadow-xl">
        <div className="flex flex-col lg:flex-row">

          {/* ── Left: branded panel ── */}
          <div className="flex flex-col justify-between gap-8 bg-gradient-to-br from-primary to-primary/75 p-8 lg:w-[42%]">
            <div className="flex flex-col gap-8">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/20 ring-1 ring-white/25">
                  <ShieldIcon className="size-4 text-white" />
                </div>
                <div className="leading-none">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                    HIVA
                  </p>
                  <p className="text-sm font-bold text-white">VAULT ARC</p>
                </div>
              </div>

              {/* Heading */}
              <div>
                <h1 className="mb-3 text-3xl font-bold leading-tight text-white">
                  Admin Portal
                </h1>
                <p className="text-sm leading-relaxed text-white/70">
                  Access client operations, project delivery, finance, and
                  support workflows from one secure workspace.
                </p>
              </div>

              {/* Feature bullets */}
              <ul className="flex flex-col gap-3">
                {features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-3 text-sm text-white/85"
                  >
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white/15">
                      <CheckIcon className="size-3 text-white" />
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-white/35">
              Copyright 2026 HVA. All rights reserved.
            </p>
          </div>

          {/* ── Right: form panel ── */}
          <div className="flex flex-col justify-center p-8 lg:flex-1">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Secure Login
            </p>
            <h2 className="mb-1 text-2xl font-bold text-foreground">
              Welcome Back
            </h2>
            <p className="mb-6 text-sm text-muted-foreground">
              Sign in with your admin account to continue
            </p>

            <Tabs defaultValue="login">
              <TabsList className="mb-6">
                <TabsTrigger value="login">Log In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
                <TabsTrigger value="reset">Reset</TabsTrigger>
              </TabsList>

              {/* ── Log In ── */}
              <TabsContent value="login">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="loginEmail">Email</Label>
                    <div className="relative">
                      <MailIcon className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="loginEmail"
                        type="email"
                        placeholder="admin@company.com"
                        className="pl-8"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="loginPw">Password</Label>
                      <button
                        type="button"
                        className="text-xs text-primary hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <PasswordInput
                      id="loginPw"
                      placeholder="Enter your password"
                    />
                  </div>
                  <label className="flex items-center gap-2">
                    <Checkbox />
                    <span className="text-sm text-foreground">Remember me</span>
                  </label>
                  <Button className="w-full">
                    <LockIcon className="size-4" />
                    Sign In
                  </Button>
                </div>
              </TabsContent>

              {/* ── Sign Up ── */}
              <TabsContent value="signup">
                <div className="flex flex-col gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="signupFirst">First Name</Label>
                      <Input id="signupFirst" placeholder="John" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="signupLast">Last Name</Label>
                      <Input id="signupLast" placeholder="Doe" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="signupEmail">Email</Label>
                    <Input
                      id="signupEmail"
                      type="email"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="signupPw">Password</Label>
                    <PasswordInput
                      id="signupPw"
                      placeholder="Create a password"
                    />
                  </div>
                  <label className="flex items-start gap-2">
                    <Checkbox className="mt-0.5" />
                    <span className="text-sm text-foreground">
                      I agree to the Terms of Service and Privacy Policy
                    </span>
                  </label>
                  <Button className="w-full">Create Account</Button>
                </div>
              </TabsContent>

              {/* ── Reset ── */}
              <TabsContent value="reset">
                <div className="flex flex-col gap-4">
                  <p className="text-sm text-muted-foreground">
                    Enter your email and we&apos;ll send you a link to reset
                    your password.
                  </p>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="resetEmail">Email</Label>
                    <Input
                      id="resetEmail"
                      type="email"
                      placeholder="john@example.com"
                    />
                  </div>
                  <Button className="w-full">Send Reset Link</Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
