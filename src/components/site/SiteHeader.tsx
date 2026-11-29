import { Link } from "@tanstack/react-router";
import { HushMenu } from "./HushMenu";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-5 md:px-10">
      <Link to="/" className="label text-obsidian transition-opacity hover:opacity-60">
        Bald American Princess
      </Link>
      <HushMenu />
    </header>
  );
}
