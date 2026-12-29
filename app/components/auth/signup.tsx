"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type SignupProps = {
  onSwitch: () => void;
};

const fieldClassName =
  "mt-2 block w-full rounded-lg border border-foreground/10 bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-foreground/25 focus:border-primary/70 focus:ring-2 focus:ring-primary/15";

export default function Signup({ onSwitch }: SignupProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    if (formData.get("password") !== formData.get("confirm-password")) {
      setMessage("Those passwords don't match. Please try again.");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <>
      <div className="mb-7">
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-primary">
          START YOUR NEXT SET
        </p>
        <h2 className="text-3xl font-semibold tracking-tight">Create account</h2>
        <p className="mt-2 text-sm leading-6 text-foreground/50">
          One place for every song, set, and stage.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="signup-name"
            className="text-sm font-medium text-foreground/80"
          >
            Name
          </label>
          <input
            id="signup-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            className={fieldClassName}
          />
        </div>

        <div>
          <label
            htmlFor="signup-email"
            className="text-sm font-medium text-foreground/80"
          >
            Email address
          </label>
          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            className={fieldClassName}
          />
        </div>

        <div>
          <label
            htmlFor="signup-password"
            className="text-sm font-medium text-foreground/80"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="signup-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              minLength={8}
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

        <div>
          <label
            htmlFor="signup-confirm-password"
            className="text-sm font-medium text-foreground/80"
          >
            Confirm password
          </label>
          <input
            id="signup-confirm-password"
            name="confirm-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Enter your password again"
            minLength={8}
            required
            className={fieldClassName}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-background transition hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99]"
        >
          Create account
        </button>

        <p aria-live="polite" className="min-h-5 text-sm text-secondary">
          {message}
        </p>
        <p className="rounded-lg border border-secondary/20 bg-secondary/5 px-3 py-2 text-xs leading-5 text-foreground/55">
          Demo preview — your details are not sent or stored.
        </p>
      </form>

      <p className="mt-3 border-t border-foreground/10 pt-5 text-center text-sm text-foreground/50">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="font-semibold text-primary transition hover:text-secondary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Sign in
        </button>
      </p>
    </>
  );
}
