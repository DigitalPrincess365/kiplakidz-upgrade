import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  const ascend = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-obsidian/10 bg-white px-6 pt-16 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="label text-obsidian/40">Correspondence</p>
            <a href="mailto:hello@radiant.studio" className="link-line display mt-4 block text-2xl">
              hello@radiant.studio
            </a>
          </div>
          <div>
            <p className="label text-obsidian/40">Elsewhere</p>
            <ul className="mt-4 space-y-2 text-sm text-obsidian/70">
              <li>Instagram — @baldamericanprincess</li>
              <li>Are.na — princess</li>
              <li>Letterboxd — princess</li>
            </ul>
          </div>
          <div>
            <p className="label text-obsidian/40">The Site</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/chronicle" className="link-line text-obsidian/70">
                  The Chronicle
                </Link>
              </li>
              <li>
                <Link to="/atelier" className="link-line text-obsidian/70">
                  The Atelier
                </Link>
              </li>
              <li>
                <Link to="/reflection" className="link-line text-obsidian/70">
                  The Reflection
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-obsidian/10 pt-6 pb-10 text-[0.7rem] tracking-wide text-obsidian/40 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Bald American Princess</span>
          <span>Kept slowly, in soft pink and black</span>
        </div>

        <button
          type="button"
          onClick={ascend}
          className="display block w-full cursor-pointer text-center text-[clamp(4.5rem,19vw,15rem)] leading-[0.82] text-obsidian transition-opacity duration-500 hover:opacity-50"
          aria-label="Return to the top of the page"
        >
          ASCEND
        </button>
        <div className="h-6" />
      </div>
    </footer>
  );
}
