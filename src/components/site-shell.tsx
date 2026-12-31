import { AnnouncementBar } from "./business-sections";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { CalmProvider } from "./motion";
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <CalmProvider>
      <AnnouncementBar />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </CalmProvider>
  );
}
