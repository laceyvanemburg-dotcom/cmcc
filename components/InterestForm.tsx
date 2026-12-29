"use client";

import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { preferenceChoices, preferenceLabels, purchaseTimeframes, type InterestInput } from "@/lib/interest-validation";

type Livestock = InterestInput["livestock"];
const InterestListContext = createContext<(() => void) | null>(null);

export function InterestListTrigger({ children = "Get added to the list", className = "button-primary interest-open" }: { children?: ReactNode; className?: string }) {
  const open = useContext(InterestListContext);
  return <button className={className} type="button" onClick={() => open?.()} aria-haspopup="dialog">{children}</button>;
}

export default function InterestForm({ id }: { id: string }) {
  return <div className="interest-form-wrap" id={id}>
    <InterestListTrigger />
    <div className="interest-list-guidance">
      <p>By joining our notification list, you agree to receive updates about upcoming calves, lambs and future availability. Joining the list does not reserve an animal or guarantee availability.</p>
      <p>Interested in an animal currently available? We encourage you to <a href="tel:+18702143865">call</a> or <a href="sms:+18702143865">text</a> us directly if you’re ready to discuss purchasing. We would love to connect with you personally.</p>
    </div>
  </div>;
}

export function InterestListProvider({ children }: { children: ReactNode }) {
  const id = "interest-list";
  const [livestock, setLivestock] = useState<Livestock | "">("");
  const [sending, setSending] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const submissionId = useRef<string | null>(null);
  useEffect(() => {
    const element = dialog.current;
    const restore = () => { document.body.style.overflow = previous; };
    let previous = document.body.style.overflow;
    const lock = () => { previous = document.body.style.overflow; document.body.style.overflow = "hidden"; };
    element?.addEventListener("close", restore);
    element?.addEventListener("cmcc-open", lock);
    return () => { element?.removeEventListener("close", restore); element?.removeEventListener("cmcc-open", lock); restore(); };
  }, []);
  function open() {
    dialog.current?.showModal();
    dialog.current?.dispatchEvent(new Event("cmcc-open"));
  }
  function choices(field: string) {
    return <fieldset className="interest-options" key={field}><legend>{preferenceLabels[field]} <span>(optional)</span></legend>
      <div>{preferenceChoices[field].map((choice) => <label key={choice}><input type={field === "contactTiming" ? "radio" : "checkbox"} name={field} value={choice} />{choice}</label>)}</div>
    </fieldset>;
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload: Record<string, unknown> = { ...Object.fromEntries(data), preferredSex: "No preference" };
    for (const field of Object.keys(preferenceChoices)) payload[field] = data.getAll(field);
    if (!String(data.get("phone") || "").trim() && !String(data.get("email") || "").trim()) {
      setError("Please provide a phone number or an email address so we can reach you.");
      form.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
      return;
    }
    if (data.getAll("contactMethod").includes("Email") && !String(data.get("email") || "").trim()) {
      setError("Please add an email address, or choose calls or texts instead.");
      form.querySelector<HTMLInputElement>('input[name="email"]')?.focus();
      return;
    }
    if ((data.getAll("contactMethod").includes("Text") || data.getAll("contactMethod").includes("Phone call")) && !String(data.get("phone") || "").trim()) {
      setError("Please add a phone number for calls or texts, or choose email.");
      form.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
      return;
    }
    setSending(true); setError("");
    try {
      submissionId.current ??= crypto.randomUUID();
      const response = await fetch("/api/interest-list", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, id: submissionId.current }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn’t save your details. Please try again.");
      setComplete(true);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "We couldn’t save your details. Please try again.");
    } finally { setSending(false); }
  }
  return <InterestListContext.Provider value={open}>
    {children}
    <dialog ref={dialog} className="interest-dialog" aria-labelledby={`${id}-heading`} onClick={(event) => { if (event.target === event.currentTarget && !sending) dialog.current?.close(); }}>
      <button type="button" className="interest-close" onClick={() => dialog.current?.close()} aria-label="Close interest form">Close ×</button>
      <h2 id={`${id}-heading`}>Tell us what you’re looking for</h2>
      {complete ? <p role="status">Thank you! Your preferences have been saved. We look forward to connecting with you.</p> : <>
        <p className="interest-dialog-intro">Choose cows, sheep, or both. Please share your name and a phone number or email address. Phone is preferred, and all animal preferences are optional. Share as much or as little detail as you like.</p>
        <form className="interest-form" onSubmit={submit} aria-labelledby={`${id}-heading`} aria-describedby={`${id}-consent`}>
          <label>Name (required)<input name="name" autoComplete="name" required maxLength={120} /></label>
          <label>Phone (preferred)<input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
          <label>Email (optional)<input name="email" type="email" autoComplete="email" maxLength={254} /></label>
          <fieldset className="interest-options form-full"><legend>I’m interested in (choose one)</legend>
            <div>{([ ["Cattle", "Cows"], ["Sheep", "Sheep"], ["Both", "Both"] ] as const).map(([value, label]) => <label key={value}><input type="radio" name="livestock" value={value} checked={livestock === value} onChange={() => setLivestock(value)} required />{label}</label>)}</div>
          </fieldset>
          {(livestock === "Cattle" || livestock === "Both") && <section className="form-full interest-preferences" aria-label="Cattle preferences"><h3>Cattle preferences</h3>{["cattleTypes", "cattleBreeds", "cattleChondro", "cattleColors", "cattleHorns"].map(choices)}</section>}
          {(livestock === "Sheep" || livestock === "Both") && <section className="form-full interest-preferences" aria-label="Sheep preferences"><h3>Sheep preferences</h3>{["sheepTypes", "sheepBreeds"].map(choices)}</section>}
          <label className="form-full">Anticipated purchase timing (optional)<select name="timeframe" defaultValue="Just exploring"><option value="Just exploring">Not sure yet / just exploring</option>{purchaseTimeframes.filter((value) => value !== "Just exploring").map((value) => <option key={value}>{value}</option>)}</select></label>
          <div className="form-full">{choices("contactTiming")}{choices("contactMethod")}</div>
          <label className="form-full">Anything else? (optional)<textarea name="notes" rows={3} maxLength={1800} placeholder="Specific animals, number of animals, breeding or companion goals, location, or other preferences…" /></label>
          <div className="form-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          {livestock && <aside className="form-full interest-pricing" aria-label="Starting prices">
            <h3>Pricing at a glance</h3>
            {(livestock === "Cattle" || livestock === "Both") && <p>Highland and HighPark calves begin at $7,000.</p>}
            {(livestock === "Sheep" || livestock === "Both") && <p>Wethers begin at $1,000. Ewes begin at $2,000. Breeding rams are priced individually.</p>}
            <p>Each animal is individually priced. Please inquire for specific pricing and availability.</p>
          </aside>}
          <p className="form-full" id={`${id}-consent`}>By joining, you agree to receive updates about upcoming calves, lambs and future availability. Joining does not reserve an animal or guarantee availability.</p>
          {error && <p className="form-full form-error" role="alert">{error} Your details have not been cleared; you can try again.</p>}
          <button className="button-primary form-full" type="submit" disabled={sending}>{sending ? "Saving…" : "Save my preferences"}</button>
        </form>
      </>}
    </dialog>
  </InterestListContext.Provider>;
}
