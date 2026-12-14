import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="not-found wrap">
      <h1>This page doesn&apos;t exist</h1>
      <p>The link may be old. Everything is on the home page now.</p>
      <Link className="button" href="/">Go to the home page</Link>
    </main>
  );
}
