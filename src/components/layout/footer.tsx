import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-foreground/10 border-t">
      <div className="text-foreground/60 mx-auto max-w-5xl px-4 py-6 text-sm">
        {siteConfig.name}
      </div>
    </footer>
  );
}
