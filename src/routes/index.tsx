import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/real/hero-feast.jpg";
import butterChicken from "@/assets/real/butter-chicken.jpg";
import prawnsBiryani from "@/assets/real/prawns-biryani.jpg";
import chickenTandoori from "@/assets/real/chicken-tandoori.jpg";
import pavBhaji from "@/assets/real/pav-bhaji.jpg";
import chilliChicken from "@/assets/real/chilli-chicken.jpg";
import mixedVeg from "@/assets/real/mixed-veg.jpg";
import { reviews, restaurant } from "@/lib/reviews";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shree Laxmi Vilas — Family Restaurant & Bar, Malad East" },
      { name: "description", content: "Indian, coastal & Chinese — Pomfret Tandoori, biryanis, tandoor and a full bar in Malad East. 4.7★ on Google with 1,529 reviews." },
      { property: "og:title", content: "Shree Laxmi Vilas — Family Restaurant & Bar" },
      { property: "og:description", content: "Pomfret Tandoori, biryanis, tandoor & full bar in Malad East. 4.7★ Google." },
      { property: "og:image", content: hero },
    ],
  }),
  component: Index,
});

const signatures = [
  { img: butterChicken, name: "Butter Chicken", tag: "Most ordered", note: "Rich tomato gravy, slow-simmered" },
  { img: prawnsBiryani, name: "Prawns Biryani", tag: "Coastal special", note: "Fresh prawns, saffron rice" },
  { img: chickenTandoori, name: "Chicken Tandoori", tag: "From the tandoor", note: "Char-grilled, classic marinade" },
  { img: chilliChicken, name: "Chilli Chicken", tag: "Indo-Chinese hero", note: "Crispy, spicy, addictive" },
];

// Light highlight for marquee testimonials
function Highlight({ text, terms }: { text: string; terms: string[] }) {
  let parts: ReactNode[] = [text];
  terms.forEach((t, ti) => {
    const next: ReactNode[] = [];
    parts.forEach((p, pi) => {
      if (typeof p !== "string") return next.push(p);
      const rx = new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "i");
      const split = p.split(rx);
      split.forEach((s, si) =>
        next.push(
          s.toLowerCase() === t.toLowerCase()
            ? <mark key={`${ti}-${pi}-${si}`} className="bg-transparent text-primary font-medium underline decoration-gold/60 decoration-2 underline-offset-2">{s}</mark>
            : s
        )
      );
    });
    parts = next;
  });
  return <>{parts}</>;
}

const HIGHLIGHTS = [
  "authentic taste", "fresh preparation", "ambience", "excellent", "awesome",
  "best veg biryanis", "rich", "aromatic", "fantastic", "delicious", "flavorful",
  "Prawns Fry", "Pomfret Masala", "best service", "highly recommend", "family",
];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <img
          src={hero}
          alt="Authentic Indian feast at Shree Laxmi Vilas — tandoori chicken, biryanis, pav bhaji and Chinese starters"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
        <div className="container-x relative flex min-h-[88vh] flex-col justify-end pb-20 pt-32 text-primary-foreground">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">{restaurant.shortAddress}</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] text-white sm:text-7xl">
            A warm table for <em className="text-gold not-italic">family</em>, friends and old favourites.
          </h1>
          <p className="mt-5 max-w-xl text-base text-white/90">
            Authentic Indian, coastal and Chinese cuisine — with hospitality that
            earns us <strong className="text-gold font-semibold">4.7 stars</strong> from
            <strong className="text-gold font-semibold"> 1,529</strong> guests on Google.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="rounded-full bg-gold px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-foreground hover:opacity-95 transition shadow-lg shadow-gold/30">
              Reserve a table
            </Link>
            <a href={restaurant.phoneHref} className="rounded-full border border-white/60 px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-white hover:bg-white/10">
              Call {restaurant.phone}
            </a>
            <Link to="/menu" className="rounded-full border border-white/60 px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-white hover:bg-white/10">
              See the menu
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {restaurant.tags.map((t) => (
              <span key={t} className="rounded-full border border-white/30 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-white/85">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* RATING STRIP */}
      <section className="border-y border-gold/30 bg-gold-radial">
        <div className="container-x grid gap-6 py-8 sm:grid-cols-4 sm:text-center">
          <div>
            <div className="font-display text-4xl text-primary">4.7<span className="text-gold">★</span></div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Google rating</p>
          </div>
          <div>
            <div className="font-display text-4xl text-primary">1,529</div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Verified reviews</p>
          </div>
          <div>
            <div className="font-display text-4xl text-primary">100+</div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Dishes on the menu</p>
          </div>
          <div>
            <div className="font-display text-4xl text-primary">Till 1 AM</div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Open daily</p>
          </div>
        </div>
      </section>

      {/* GOOGLE SUMMARY */}
      <section className="container-x py-20">
        <div className="mx-auto max-w-3xl rounded-2xl border border-gold/40 bg-card p-8 sm:p-10 shadow-lg shadow-gold/10">
          <div className="flex items-center gap-3">
            <span className="text-gold text-lg">★★★★★</span>
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Google's summary of {restaurant.reviewCount.toLocaleString()} reviews
            </span>
          </div>
          <p className="mt-4 font-display text-2xl leading-relaxed text-foreground sm:text-3xl">
            "Diners love the <span className="text-primary">delicious food</span> — <span className="text-primary">butter chicken</span> and <span className="text-primary">prawn biryani</span> are highlights — and the wide variety of <span className="text-primary">vegetarian options</span>. Guests describe a <span className="text-primary">beautiful, comfortable ambiance</span>, great for <span className="text-primary">families and friends</span>, with attentive, <span className="text-primary">excellent service</span> from the staff."
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="container-x grid gap-12 pb-24 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Our table</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-primary sm:text-5xl">
            Recipes from home, kept exactly the way they were.
          </h2>
          <p className="mt-6 text-foreground/80 leading-relaxed">
            For generations, Shree Laxmi Vilas has cooked the dishes our regulars grew up on —
            slow-roasted tandoor preparations, coastal masalas pounded fresh each morning, biryanis
            layered the long way. The dining room was recently refreshed, but the kitchen hasn't
            changed a thing.
          </p>
          <ul className="mt-8 grid gap-3 text-sm">
            <li className="flex gap-3"><span className="text-gold">✦</span> Dedicated <strong>family section</strong> · non-smoking</li>
            <li className="flex gap-3"><span className="text-gold">✦</span> <strong>Private dining room</strong> for events & celebrations</li>
            <li className="flex gap-3"><span className="text-gold">✦</span> Wide <strong>vegetarian & vegan</strong> options</li>
            <li className="flex gap-3"><span className="text-gold">✦</span> <strong>Full bar</strong> · projector for live sports</li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src={pavBhaji} alt="Cheese pav bhaji thali" loading="lazy" width={800} height={800} className="aspect-square w-full rounded-lg object-cover animate-float-slow shadow-xl shadow-black/10" />
          <img src={mixedVeg} alt="Fresh vegetable curry" loading="lazy" width={800} height={800} className="aspect-square w-full translate-y-8 rounded-lg object-cover animate-float-slower shadow-xl shadow-black/10" />
        </div>
      </section>

      {/* SIGNATURES */}
      <section className="bg-secondary/40 py-24">
        <div className="container-x">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">From the kitchen</p>
              <h2 className="mt-3 font-display text-4xl text-primary sm:text-5xl">Guest favourites</h2>
            </div>
            <Link to="/menu" className="hidden text-sm uppercase tracking-[0.18em] text-primary underline-offset-4 hover:underline sm:inline">
              Full menu →
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {signatures.map((d, i) => (
              <article
                key={d.name}
                className="group relative overflow-hidden rounded-lg bg-card shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold/40"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.name}
                    loading="lazy"
                    width={800}
                    height={800}
                    className={`h-full w-full object-cover transition duration-700 group-hover:scale-110 ${i % 2 === 0 ? "animate-float-slow" : "animate-float-slower"}`}
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold">{d.tag}</p>
                  <h3 className="mt-1 font-display text-2xl text-foreground">{d.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{d.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS — horizontal marquee */}
      <section className="relative overflow-hidden py-24 bg-gold-radial">
        <div className="mx-auto max-w-2xl text-center container-x">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Said by our guests</p>
          <h2 className="mt-3 font-display text-4xl text-primary sm:text-5xl">A 4.7-star welcome</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Real reviews from Google. Hover any card to pause.
          </p>
        </div>

        <div className="marquee mt-14 group" aria-label="Guest reviews carousel">
          <div className="marquee-track gap-6 group-hover:[animation-play-state:paused]">
            {[...reviews, ...reviews].map((r, idx) => (
              <figure
                key={`${r.name}-${idx}`}
                className="marquee-card relative flex w-[340px] shrink-0 flex-col rounded-2xl border border-gold/30 bg-card/95 p-6 transition duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-[0_0_45px_-5px_color-mix(in_oklab,var(--gold)_55%,transparent)]"
              >
                <div className="flex items-center justify-between">
                  <div className="text-gold tracking-widest">★★★★★</div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Google</span>
                </div>
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground/90">
                  "<Highlight text={r.text} terms={HIGHLIGHTS} />"
                </blockquote>
                <figcaption className="mt-5 border-t border-border/60 pt-4 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{r.name}</span>
                  {r.badge && <span className="ml-1 text-gold/80">· {r.badge.split("·")[0].trim()}</span>}
                  <div className="mt-0.5">{r.when}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden">
        <img src={prawnsBiryani} alt="" aria-hidden width={1600} height={900} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="container-x relative py-24 text-center text-primary-foreground">
          <h2 className="font-display text-4xl sm:text-5xl">Save your table for the weekend.</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">
            Family dinners, friends catching the match, or a quiet bar seat — we'll keep one for you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="rounded-full bg-gold px-7 py-3 text-sm uppercase tracking-[0.18em] text-foreground hover:opacity-95 shadow-lg shadow-gold/40">
              Reserve a table
            </Link>
            <a href={restaurant.phoneHref} className="rounded-full border border-white/50 px-7 py-3 text-sm uppercase tracking-[0.18em] text-white hover:bg-white/10">
              Call {restaurant.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
