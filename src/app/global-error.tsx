"use client";

/** Last-resort boundary when the root layout itself fails. Plain markup on purpose. */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f6f7fb", color: "#111", display: "grid", placeItems: "center", minHeight: "100vh" }}>
        <main style={{ textAlign: "center", padding: 24 }}>
          <h1 style={{ fontSize: 32, fontWeight: 500, margin: "0 0 12px" }}>Cra hit a snag</h1>
          <p style={{ color: "#555", margin: "0 0 20px" }}>Something failed while loading the site.</p>
          <button onClick={reset} style={{ height: 44, padding: "0 20px", borderRadius: 999, border: 0, background: "#000", color: "#fff", fontSize: 16, cursor: "pointer" }}>
            Try again
          </button>
          {error.digest ? <p style={{ color: "#999", fontSize: 12, marginTop: 24 }}>Reference {error.digest}</p> : null}
        </main>
      </body>
    </html>
  );
}
