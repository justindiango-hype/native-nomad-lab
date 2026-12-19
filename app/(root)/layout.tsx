// Tiny root layout used only by the "/" redirect page. The real site lives under /en/ and /ar/.
export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#E9DDCD" }}>{children}</body>
    </html>
  );
}
