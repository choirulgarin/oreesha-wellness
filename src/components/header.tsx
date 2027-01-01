import Link from "next/link";
import { Logo } from "./logo";

export function Header() {
  return (
    <header className="bg-plum text-cream">
      <div className="mx-auto max-w-3xl px-5 pt-7 md:px-8 md:pt-10">
        <Link href="/" aria-label="Oreesha Wellness, beranda" className="inline-block">
          <Logo markClassName="text-apricot" />
        </Link>
      </div>
    </header>
  );
}
