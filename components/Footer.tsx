export default function Footer() {
  return (
    <footer className="border-t border-black/20 py-8">
      <div className="shell flex flex-col sm:flex-row justify-between gap-3 text-sm font-semibold">
        <p>© {new Date().getFullYear()} Daryl Lai</p>
        <p className="muted">Built with curiosity in Singapore.</p>
      </div>
    </footer>
  );
}
