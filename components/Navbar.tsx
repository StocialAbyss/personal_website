import ModeToggle from "@/components/ModeToggle";

// The whole nav is the Work / Play switch, floating top centre. It carries its
// own translucent backing so it stays readable over photos and colour blocks.
export default function Navbar() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center pt-4 md:pt-5">
      <nav aria-label="Main" className="site-nav pointer-events-auto rounded-full bg-[var(--nav-bg)] text-fg shadow-[0_6px_24px_rgba(0,0,0,.12)] backdrop-blur-xl">
        <ModeToggle />
      </nav>
    </header>
  );
}
