"use client";
import Link from "next/link";

export default function PageError({ retry }: { retry: () => void }) {
  return (
    <section className="frame band" role="alert">
      <h1 className="heading">This page couldn’t load.</h1>
      <p className="lead">Check your connection or try again in a moment.</p>
      <div className="actions">
        <button className="action primary" type="button" onClick={retry}>
          Try again
        </button>
        <Link className="action" href="/">
          Return home
        </Link>
      </div>
    </section>
  );
}
