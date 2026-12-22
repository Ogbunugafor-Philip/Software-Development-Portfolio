"use client";

import { Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import { FormEvent, useState } from "react";

import { DualLogo } from "../../components/common/DualLogo";

type LoginErrors = Partial<Record<"email" | "password" | "role", string>>;

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});

  const validate = (form: HTMLFormElement) => {
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const role = String(data.get("role") ?? "");
    const nextErrors: LoginErrors = {};

    if (!email) nextErrors.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = "Enter a valid email address.";
    if (!password) nextErrors.password = "Password is required.";
    else if (password.length < 8)
      nextErrors.password = "Password must contain at least 8 characters.";
    if (!role) nextErrors.role = "Select a role to continue.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (validate(event.currentTarget)) {
      // Authentication is intentionally delegated to the backend integration.
    }
  };

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden overflow-hidden bg-navy p-12 text-white lg:flex lg:flex-col">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,119,6,0.35),transparent_40%)]" />
        <div className="relative">
          <DualLogo
            className="max-w-xl [&_span]:text-white"
            logoSize={58}
            priority
          />
        </div>
        <div className="relative my-auto max-w-xl">
          <span className="mb-6 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium">
            Secure parish operations
          </span>
          <h1 className="font-heading text-4xl font-bold leading-tight xl:text-5xl">
            Serve your church community with clarity and confidence.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
            One trusted workspace for membership, sacraments, finance, inventory,
            ministry activities, and reporting.
          </p>
        </div>
        <p className="relative text-xs text-slate-400">
          Authorized personnel only. All access attempts may be audited.
        </p>
      </section>

      <section className="flex items-center justify-center p-5 sm:p-10">
        <div className="w-full max-w-md">
          <DualLogo className="mb-10 lg:hidden" logoSize={46} priority />
          <div className="mb-8">
            <div className="mb-4 inline-flex rounded-xl bg-accent/10 p-3 text-accent">
              <LockKeyhole className="h-6 w-6" />
            </div>
            <h2 className="font-heading text-3xl font-bold">Welcome back</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in with your authorized church account.
            </p>
          </div>

          <form noValidate onSubmit={handleSubmit} className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Email address</span>
              <input
                name="email"
                type="email"
                autoComplete="username"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className="h-12 w-full rounded-xl border border-border bg-card px-4 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
                placeholder="admin@parish.org"
                onChange={() =>
                  errors.email &&
                  setErrors((current) => ({ ...current, email: undefined }))
                }
              />
              {errors.email && (
                <span id="email-error" className="mt-1.5 block text-xs text-red-600">
                  {errors.email}
                </span>
              )}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Password</span>
              <span className="relative block">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "password-error" : undefined}
                  className="h-12 w-full rounded-xl border border-border bg-card px-4 pr-12 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
                  placeholder="Enter your password"
                  onChange={() =>
                    errors.password &&
                    setErrors((current) => ({ ...current, password: undefined }))
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-muted-foreground hover:bg-muted"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </span>
              {errors.password && (
                <span id="password-error" className="mt-1.5 block text-xs text-red-600">
                  {errors.password}
                </span>
              )}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Role preview</span>
              <select
                name="role"
                defaultValue=""
                aria-invalid={Boolean(errors.role)}
                aria-describedby={errors.role ? "role-error" : "role-help"}
                className="h-12 w-full rounded-xl border border-border bg-card px-4 outline-none focus:border-accent focus:ring-4 focus:ring-accent/10"
                onChange={() =>
                  errors.role &&
                  setErrors((current) => ({ ...current, role: undefined }))
                }
              >
                <option value="" disabled>
                  Select your access role
                </option>
                <option value="parish-admin">Parish Administrator</option>
                <option value="clergy">Clergy</option>
                <option value="finance-officer">Finance Officer</option>
                <option value="records-officer">Records Officer</option>
                <option value="viewer">Read-only Viewer</option>
              </select>
              <span id="role-help" className="mt-1.5 block text-xs text-muted-foreground">
                Preview only; server permissions determine actual access.
              </span>
              {errors.role && (
                <span id="role-error" className="mt-1 block text-xs text-red-600">
                  {errors.role}
                </span>
              )}
            </label>

            <div className="flex items-center justify-between gap-4 text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 accent-amber-600" />
                Keep me signed in
              </label>
              <button type="button" className="font-semibold text-accent hover:underline">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-primary-foreground shadow-lg shadow-navy/10 transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-accent/20"
            >
              <ShieldCheck className="h-5 w-5" />
              Sign in securely
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
