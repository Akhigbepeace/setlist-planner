"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type LoginProps = {
  onSwitch: () => void;
};

const fieldClassName =
  "mt-2 block w-full rounded-lg border border-foreground/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-foreground/25 focus:border-primary/70 focus:ring-2 focus:ring-primary/15";

export default function Login({ onSwitch }: LoginProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/dashboard");
  }

  return (
    <>
      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-primary">
          WELCOME BACK
        </p>
        <h2 className="text-3xl font-semibold tracking-tight">Sign in</h2>
        <p className="mt-2 text-sm leading-6 text-foreground/50">
          Pick up right where your next set begins.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="login-email"
            className="text-sm font-medium text-foreground/80"
          >
            Email address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            className={fieldClassName}
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="login-password"
              className="text-sm font-medium text-foreground/80"
            >
              Password
            </label>
          </div>
          <div className="relative">
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              className={`${fieldClassName} pr-20`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((isVisible) => !isVisible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-3 my-auto h-fit rounded px-2 py-1 text-xs font-medium text-foreground/45 transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-background transition hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99]"
        >
          Sign in
        </button>

        <p className="rounded-lg border border-secondary/20 bg-secondary/5 px-3 py-2 text-xs leading-5 text-foreground/55">
          Demo preview — your details are not sent or stored.
        </p>
      </form>

      <p className="mt-4 border-t border-foreground/10 pt-6 text-center text-sm text-foreground/50">
        New to Setlist Planner?{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="font-semibold text-primary transition hover:text-secondary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Create an account
        </button>
      </p>
    </>
  );
}
