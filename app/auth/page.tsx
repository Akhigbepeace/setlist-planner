"use client";

import { useState } from "react";
import Login from "../components/auth/login";
import Signup from "../components/auth/signup";

export default function AuthPage() {
  const [view, setView] = useState<"login" | "signup">("login");

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-foreground/10 bg-background/90 p-6 shadow-2xl shadow-background/30 backdrop-blur sm:p-9">
      {view === "login" ? (
        <Login onSwitch={() => setView("signup")} />
      ) : (
        <Signup onSwitch={() => setView("login")} />
      )}
    </div>
  );
}
