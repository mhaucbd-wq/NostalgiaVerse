"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#f7f0df",
          color: "#241a38",
          fontFamily: "Segoe UI, Arial, sans-serif",
          padding: "1.5rem",
        }}
      >
        <main
          style={{
            maxWidth: 560,
            border: "2px solid #241a38",
            borderRadius: 28,
            background: "#fffaf0",
            boxShadow: "6px 6px 0 #d7c8ac",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          <p style={{ fontFamily: "monospace", fontSize: 12, letterSpacing: "0.15em" }}>
            NOSTALGIAVERSE · UNEXPECTED ERROR
          </p>
          <h1 style={{ fontSize: 36, lineHeight: 1.05, margin: "1rem 0" }}>
            Something slipped out of the memory box.
          </h1>
          <p style={{ color: "#6f6578", lineHeight: 1.7 }}>
            The error has been contained. You can try again, or return to the
            homepage. No personal information is shown here.
          </p>
          {error.digest && (
            <p style={{ color: "#6f6578", fontSize: 12 }}>
              Reference: {error.digest}
            </p>
          )}
          <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
            <button
              type="button"
              onClick={reset}
              style={{
                border: "2px solid #241a38",
                borderRadius: 12,
                background: "#241a38",
                color: "#f7f0df",
                padding: "0.8rem 1.1rem",
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <a
              href="/en"
              style={{
                border: "2px solid #241a38",
                borderRadius: 12,
                color: "#241a38",
                padding: "0.8rem 1.1rem",
                fontWeight: 800,
                textDecoration: "none",
              }}
            >
              Back to home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
