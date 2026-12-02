import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="wrap" style={{ padding: "5rem 0" }}>
        <span className="hello">
          <b aria-hidden="true">404</b>
          Page not found
        </span>
        <h1 style={{ marginTop: "1rem" }}>We couldn’t find that page</h1>
        <p className="lead" style={{ marginTop: "1rem", marginBottom: "2rem" }}>
          The program or link you’re looking for may have moved. Browse all
          nutrition programs or head back home.
        </p>
        <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn btn-primary" href="/services">
            Browse All Programs
          </Link>
          <Link className="btn btn-ghost" href="/">
            Return Home
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
