"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-MT">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: 48, textAlign: "center" }}>
        <h1 style={{ fontSize: 24 }}>Application error</h1>
        <p style={{ color: "#64748b", marginTop: 16 }}>
          Please refresh the page or contact Joseph Bezzina &amp; Co Ltd by phone.
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            marginTop: 24,
            padding: "12px 24px",
            background: "#ea580c",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
