"use client";

import { useRef, useState, type FormEvent } from "react";
import { purchaseTimeframes } from "@/lib/interest-validation";

type Livestock = "Cattle" | "Sheep";
export default function InterestForm({ livestock: initialLivestock, id }: { livestock: Livestock; id: string }) {
  const [livestock, setLivestock] = useState<Livestock>(initialLivestock);
  const [sending, setSending] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState("");
  const submissionId = useRef<string | null>(null);
  const sexes = livestock === "Cattle" ? ["Heifer", "Bull", "Steer"] : ["Ewe", "Ram", "Wether"];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    setSending(true);
    setError("");
    try {
      submissionId.current ??= crypto.randomUUID();
      const response = await fetch("/api/interest-list", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), id: submissionId.current }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn’t save your details. Please try again.");
      setComplete(true);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "We couldn’t save your details. Please try again.");
    } finally { setSending(false); }
  }

  return (
    <div className="interest-form-wrap" id={id}>
      <h3 id={`${id}-heading`}>Join our interest list</h3>
      {complete ? <p role="status">Thank you for joining our interest list. We look forward to sharing upcoming availability with you.</p> : (
        <form className="interest-form" onSubmit={submit} aria-labelledby={`${id}-heading`} aria-describedby={`${id}-disclaimer`}>
          <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
          <label>Cattle or sheep<select name="livestock" value={livestock} onChange={(event) => setLivestock(event.target.value as Livestock)}><option>Cattle</option><option>Sheep</option></select></label>
          <label>Preferred sex<select key={livestock} name="preferredSex" defaultValue="" required><option value="" disabled>Select a preference</option>{sexes.map((sex) => <option key={sex}>{sex}</option>)}<option>No preference</option></select></label>
          <label>Anticipated purchase timeframe<select name="timeframe" defaultValue="" required><option value="" disabled>Select a timeframe</option>{purchaseTimeframes.map((timeframe) => <option key={timeframe}>{timeframe}</option>)}</select></label>
          <label className="form-full">Notes<textarea name="notes" rows={4} maxLength={3000} /></label>
          <div className="form-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          {error && <p className="form-full form-error" role="alert">{error} Your details have not been cleared; you can try again.</p>}
          <button className="button-primary form-full" type="submit" disabled={sending}>{sending ? "Saving…" : "Join the interest list"}</button>
          <div className="form-full" id={`${id}-disclaimer`}>
            <p>By joining our notification list, you agree to receive updates about upcoming calves, lambs and future availability. Joining the list does not reserve an animal or guarantee availability.</p>
            <p>Interested in an animal currently available? We encourage you to <a href="tel:+18702143865">call</a> or <a href="sms:+18702143865">text</a> us directly if you’re ready to discuss purchasing. We would love to connect with you personally.</p>
          </div>
        </form>
      )}
    </div>
  );
}
