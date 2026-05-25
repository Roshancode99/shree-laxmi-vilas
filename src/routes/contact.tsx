import { createFileRoute } from "@tanstack/react-router";
import { restaurant } from "@/lib/reviews";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Visit & Reserve — Shree Laxmi Vilas, Malad East" },
      { name: "description", content: `Find directions, hours and reservations for ${restaurant.name} at ${restaurant.shortAddress}.` },
      { property: "og:title", content: "Visit & Reserve — Shree Laxmi Vilas" },
      { property: "og:description", content: "Reservations, hours and directions in Malad East." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="relative bg-gold-radial">
      <div className="container-x py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Come over</p>
          <h1 className="mt-3 font-display text-5xl text-primary">Reserve a table</h1>
          <div className="mt-4 flex justify-center text-gold text-xl tracking-widest">★★★★★</div>
          <p className="mt-3 text-muted-foreground">
            Drop us a note and we'll confirm your table within the hour — or call us straight away.
          </p>
          <a
            href={restaurant.phoneHref}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs uppercase tracking-[0.18em] text-primary-foreground hover:opacity-90 animate-shimmer-gold"
          >
            📞 Call {restaurant.phone}
          </a>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-2">
          <form
            className="space-y-4 rounded-2xl border border-gold/40 bg-card/90 p-7 shadow-xl shadow-gold/10 backdrop-blur"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you — we'll confirm your booking shortly.");
            }}
          >
            {[
              { label: "Your name", type: "text", required: true },
              { label: "Phone", type: "tel", required: true },
              { label: "Date & time", type: "datetime-local", required: true },
              { label: "Guests", type: "number", required: true },
            ].map((f) => (
              <label key={f.label} className="block">
                <span className="text-xs uppercase tracking-[0.2em] text-accent">{f.label}</span>
                <input
                  type={f.type}
                  required={f.required}
                  className="mt-1 w-full rounded-md border border-gold/40 bg-background/70 px-3 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                />
              </label>
            ))}
            <label className="block">
              <span className="text-xs uppercase tracking-[0.2em] text-accent">Notes</span>
              <textarea
                rows={3}
                className="mt-1 w-full rounded-md border border-gold/40 bg-background/70 px-3 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                placeholder="Family section preferred, birthday, private dining room, etc."
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-primary via-primary to-accent px-6 py-3 text-sm uppercase tracking-[0.18em] text-primary-foreground transition hover:opacity-95 hover:shadow-lg hover:shadow-gold/40"
            >
              Request reservation
            </button>
          </form>

          <div className="space-y-7">
            <div className="rounded-2xl border border-gold/40 bg-card/80 p-6 backdrop-blur">
              <h2 className="font-display text-2xl text-primary">Address</h2>
              <p className="mt-2 text-sm text-foreground/80">{restaurant.address}</p>
              <a href={restaurant.shareUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs uppercase tracking-[0.18em] text-accent hover:text-primary">Directions →</a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gold/40 bg-card/80 p-5">
                <h3 className="text-[10px] uppercase tracking-[0.22em] text-accent">Hours</h3>
                <p className="mt-2 text-sm">Open daily<br />11 AM – 1 AM</p>
              </div>
              <div className="rounded-2xl border border-gold/40 bg-card/80 p-5">
                <h3 className="text-[10px] uppercase tracking-[0.22em] text-accent">Call</h3>
                <a href={restaurant.phoneHref} className="mt-2 block text-sm hover:text-primary">{restaurant.phone}</a>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-gold/40 shadow-xl shadow-gold/20">
              <iframe
                title="Map of Shree Laxmi Vilas"
                src={restaurant.mapsEmbed}
                className="h-72 w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
