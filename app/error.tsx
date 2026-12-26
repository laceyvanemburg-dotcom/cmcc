"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="page-hero">
      <h1>We’ll be right back.</h1>
      <p>We couldn’t load this page. Please try again, or contact the farm for current availability.</p>
      <button type="button" className="button-primary" onClick={reset}>Try again</button>
      <a className="text-link" href="sms:+18702143865">Text the farm</a>
    </main>
  );
}
