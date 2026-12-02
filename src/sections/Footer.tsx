export function Footer() {
  return (
    <footer className="border-t border-(--color-border)/70 bg-(--color-canvas)/90 px-6 py-6 md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs text-(--color-text-secondary) sm:flex-row sm:items-center sm:justify-between">
        <p>Designed &amp; built by Harsha Bullavar</p>
        <p>&copy; {new Date().getFullYear()} Harsha Bullavar. All rights reserved.</p>
      </div>
    </footer>
  );
}
