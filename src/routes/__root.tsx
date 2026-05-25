import { useEffect } from "react";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { restaurant } from "@/lib/reviews";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-display text-primary">404</h1>
        <p className="mt-4 text-muted-foreground">This page wandered off the menu.</p>
        <Link to="/" className="mt-6 inline-flex rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
          Back home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <div>
        <h1 className="font-display text-2xl">Something went wrong</h1>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-4 rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground"
        >Try again</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Shree Laxmi Vilas — Family Restaurant & Bar, Malad East" },
      { name: "description", content: "Authentic Indian & coastal cuisine in Malad East. Family dining, bar, and warm hospitality. Rated 4.7 on Google." },
      { property: "og:title", content: "Shree Laxmi Vilas — Family Restaurant & Bar, Malad East" },
      { property: "og:description", content: "Authentic Indian & coastal cuisine in Malad East. Family dining, bar, and warm hospitality. Rated 4.7 on Google." },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:title", content: "Shree Laxmi Vilas — Family Restaurant & Bar, Malad East" },
      { name: "twitter:description", content: "Authentic Indian & coastal cuisine in Malad East. Family dining, bar, and warm hospitality. Rated 4.7 on Google." },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function Header() {
  const { user, isAdmin } = useAuth();
  const link = "relative text-[13px] font-medium text-foreground/70 hover:text-primary transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full";
  const active = { className: link + " text-primary after:w-full" };

  return (
    <header className="sticky top-0 z-40 border-b border-gold/20 bg-background/80 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/50 bg-gold-radial font-display text-base text-primary shadow-sm shadow-gold/20 transition group-hover:shadow-gold/40">L</span>
          <span className="font-display text-lg leading-none text-primary">Shree Laxmi Vilas</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className={link} activeProps={active} activeOptions={{ exact: true }}>Home</Link>
          <Link to="/menu" className={link} activeProps={active}>Menu</Link>
          <Link to="/contact" className={link} activeProps={active}>Visit</Link>
          {isAdmin && <Link to="/admin" className={link} activeProps={active}>Admin</Link>}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <Link
              to="/admin"
              className="hidden sm:inline-flex items-center rounded-full bg-gradient-to-r from-gold/90 to-gold px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground hover:opacity-95 transition shadow-sm shadow-gold/30"
            >
              {isAdmin ? "Admin" : "Account"}
            </Link>
          ) : (
            <Link
              to="/login"
              className="hidden sm:inline-flex items-center rounded-full border border-gold/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary hover:bg-gold/15 transition"
            >
              Log in
            </Link>
          )}
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground hover:opacity-95 transition"
          >
            Reserve
          </Link>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-gold/30 bg-gold-radial">
      <div className="container-x grid gap-8 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <h3 className="font-display text-2xl text-primary">Shree Laxmi Vilas</h3>
          <p className="mt-2 text-xs text-muted-foreground max-w-xs">
            Family restaurant & bar — Indian, coastal & Chinese cuisine in Malad East.
          </p>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="text-gold">★★★★★</span>
            <span className="text-muted-foreground">4.7 · 1,529 Google reviews</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {restaurant.tags.slice(0, 4).map((t) => (
              <span key={t} className="rounded-full border border-gold/40 bg-background/40 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-foreground/70">{t}</span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.22em] text-accent">Visit</h4>
          <p className="mt-3 text-sm leading-relaxed">
            Hera Niwas, Daftary Road,<br />
            Malkani Estate, Pushpa Park,<br />
            Malad East, Mumbai 400097
          </p>
          <a href={restaurant.shareUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-primary underline-offset-4 hover:underline">Open in Google Maps →</a>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.22em] text-accent">Hours & Contact</h4>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li>Mon–Sun · 11 AM – 1 AM</li>
            <li><a href={restaurant.phoneHref} className="hover:text-primary">📞 098192 69169</a></li>
            <li className="text-muted-foreground text-xs">Private dining · Family section · Bar</li>
          </ul>
          <nav className="mt-4 flex flex-col gap-1.5 text-sm">
            <Link to="/" className="hover:text-primary">Home</Link>
            <Link to="/menu" className="hover:text-primary">Menu</Link>
            <Link to="/contact" className="hover:text-primary">Reservations</Link>
          </nav>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.22em] text-accent">Find us</h4>
          <div className="mt-3 overflow-hidden rounded-lg border border-gold/40 shadow-[0_0_30px_-10px_color-mix(in_oklab,var(--gold)_50%,transparent)]">
            <iframe
              title="Map"
              src={restaurant.mapsEmbed}
              className="h-36 w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
      <div className="border-t border-gold/20 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Shree Laxmi Vilas Family Restaurant & Bar · Crafted with warmth
      </div>
    </footer>
  );
}

function AuthListener() {
  const qc = useQueryClient();
  const router = useRouter();
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      qc.invalidateQueries();
      router.invalidate();
    });
    return () => subscription.unsubscribe();
  }, [qc, router]);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthListener />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1"><Outlet /></main>
        <Footer />
      </div>
      <Toaster richColors position="top-center" />
    </QueryClientProvider>
  );
}
