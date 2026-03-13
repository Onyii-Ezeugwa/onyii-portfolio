export function Footer() {
  return (
    <footer className="py-8 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Onyinyechi Ezeugwa. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/60">
            Designed &amp; Built with purpose.
          </p>
        </div>
      </div>
    </footer>
  );
}
