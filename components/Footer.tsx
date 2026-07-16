import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-ink-borderSoft">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-5 py-8 text-center font-mono text-xs text-text-faint sm:flex-row sm:text-left md:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js
          &amp; Tailwind.
        </p>
        <p className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-mint" />
          exit code 0
        </p>
      </div>
    </footer>
  );
}
