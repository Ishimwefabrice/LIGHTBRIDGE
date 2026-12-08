"use client";

import { FormEvent, useState } from "react";

const roles = ["Volunteer", "Partner", "Supporter / Donor", "Skills / Ideas"];

export function JoinForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");
      setStatus("ok");
      setMessage("Thank you. Your interest was received. We will contact you.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Could not send. Try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm">
          <span className="font-medium tracking-wide text-[var(--teal)]">Full name</span>
          <input className="input" name="name" required placeholder="Your full name" />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="font-medium tracking-wide text-[var(--teal)]">Email or phone</span>
          <input
            className="input"
            name="contact"
            required
            placeholder="email@example.com or +250..."
          />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm">
          <span className="font-medium tracking-wide text-[var(--teal)]">City</span>
          <input className="input" name="city" placeholder="Kigali" />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="font-medium tracking-wide text-[var(--teal)]">How do you want to help?</span>
          <select className="input" name="role" required defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="grid gap-2 text-sm">
        <span className="font-medium tracking-wide text-[var(--teal)]">Message</span>
        <textarea
          className="input min-h-32 resize-y"
          name="message"
          placeholder="Tell us how you want to support LIGHTBRIDGE..."
        />
      </label>

      <button className="btn btn-primary w-full md:w-auto" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send join request"}
      </button>

      {message ? (
        <p
          className={`text-sm ${status === "ok" ? "text-[var(--teal-mid)]" : "text-red-700"}`}
          role="status"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
