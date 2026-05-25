import { createFileRoute } from "@tanstack/react-router";
import { menu, restaurant } from "@/lib/reviews";
import butterChicken from "@/assets/real/butter-chicken.jpg";
import prawnsBiryani from "@/assets/real/prawns-biryani.jpg";
import vegBiryani from "@/assets/real/veg-biryani.jpg";
import chilliChicken from "@/assets/real/chilli-chicken.jpg";
import gobi from "@/assets/real/gobi-manchurian.jpg";
import chickenManchurian from "@/assets/real/chicken-manchurian.jpg";
import vegCutlet from "@/assets/real/veg-cutlet.jpg";
import pavBhaji from "@/assets/real/pav-bhaji.jpg";
import mixedVeg from "@/assets/real/mixed-veg.jpg";
import cake from "@/assets/real/cake.jpg";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Shree Laxmi Vilas Family Restaurant, Malad East" },
      { name: "description", content: "Full menu — biryanis, tandoor, coastal specials, Chinese, veg starters. Download the PDF or order on call." },
      { property: "og:title", content: "Menu — Shree Laxmi Vilas" },
      { property: "og:description", content: "Biryanis, tandoor, coastal specials, Chinese & more." },
    ],
  }),
  component: MenuPage,
});

// Map dish name → real image
const DISH_IMAGES: Record<string, string> = {
  "Chicken Biryani": prawnsBiryani,
  "Prawns Biryani": prawnsBiryani,
  "Veg Biryani": vegBiryani,
  "Mutton Biryani": prawnsBiryani,
  "Chicken Tikka Biryani": prawnsBiryani,
  "Chicken Reshmi Pasanda": butterChicken,
  "Chicken Maharaja": butterChicken,
  "Chicken Amritsari": butterChicken,
  "Murgh Musallam": butterChicken,
  "Chicken Chilli": chilliChicken,
  "Chicken Manchurian": chickenManchurian,
  "Chicken 65": chilliChicken,
  "Veg Manchurian": gobi,
  "Veg Lollipop": vegCutlet,
  "Paneer Chilli": gobi,
  "Mushroom Manchurian": gobi,
  "Cake": cake,
};

const POPULAR = new Set([
  "Pomfret Tandoori", "Chicken Tandoori", "Chicken Lollipop (Full)", "Cake",
  "Chicken Biryani", "Prawns Biryani", "Veg Biryani",
  "Chicken Reshmi Pasanda", "Prawns Koliwada", "Chicken Maharaja",
  "Butter Chicken",
]);

function VegDot({ veg }: { veg?: boolean }) {
  return (
    <span
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      className="inline-block h-3 w-3 shrink-0 border"
      style={{
        borderColor: veg ? "rgb(22 101 52)" : "rgb(127 29 29)",
        padding: 2,
      }}
    >
      <span
        className="block h-full w-full rounded-full"
        style={{ backgroundColor: veg ? "rgb(22 101 52)" : "rgb(127 29 29)" }}
      />
    </span>
  );
}

function MenuPage() {
  const sections = Object.entries(menu);
  return (
    <section className="container-x py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">Carte du jour</p>
        <h1 className="mt-3 font-display text-5xl text-primary">The menu</h1>
        <p className="mt-4 text-muted-foreground">
          A 100+ dish menu of Indian, coastal & Chinese favourites. Ask your server for the day's specials.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href="/menu.pdf"
            download="Shree-Laxmi-Vilas-Menu.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs uppercase tracking-[0.18em] text-primary-foreground hover:opacity-95 transition shadow-lg shadow-primary/20"
          >
            ⬇ Download menu (PDF)
          </a>
          <a
            href={restaurant.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-gold px-6 py-3 text-xs uppercase tracking-[0.18em] text-primary hover:bg-gold/15 transition"
          >
            Order on call · {restaurant.phone}
          </a>
        </div>
      </div>

      {/* Highlights gallery */}
      <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { img: butterChicken, name: "Butter Chicken" },
          { img: prawnsBiryani, name: "Prawns Biryani" },
          { img: pavBhaji, name: "Pav Bhaji" },
          { img: mixedVeg, name: "Veg Curry" },
        ].map((d) => (
          <div key={d.name} className="group relative overflow-hidden rounded-xl border border-gold/30 transition hover:shadow-2xl hover:shadow-gold/30">
            <img src={d.img} alt={d.name} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
              <p className="text-xs uppercase tracking-[0.18em] text-gold">Bestseller</p>
              <p className="font-display text-lg">{d.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick nav */}
      <nav className="sticky top-16 z-30 mt-12 -mx-5 border-y border-gold/30 bg-background/90 px-5 backdrop-blur">
        <div className="flex gap-5 overflow-x-auto py-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {sections.map(([s]) => (
            <a key={s} href={`#${s.replace(/\s+/g, "-").toLowerCase()}`} className="whitespace-nowrap hover:text-primary">
              {s}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto mt-14 grid max-w-3xl gap-16">
        {sections.map(([section, items]) => (
          <div key={section} id={section.replace(/\s+/g, "-").toLowerCase()}>
            <h2 className="font-display text-3xl text-primary">{section}</h2>
            <div className="mt-6 divide-y divide-border/60">
              {items.map((it) => {
                const img = DISH_IMAGES[it.name];
                const popular = POPULAR.has(it.name);
                return (
                  <div key={it.name} className="flex items-start gap-4 py-4">
                    <VegDot veg={it.veg} />
                    {img && (
                      <img
                        src={img}
                        alt={it.name}
                        loading="lazy"
                        className="hidden sm:block h-16 w-16 shrink-0 rounded-lg object-cover ring-1 ring-gold/30"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-3">
                        <div className="font-display text-xl text-foreground">
                          {it.name}
                          {popular && <span className="ml-2 align-middle text-[10px] uppercase tracking-[0.18em] text-gold">★ Popular</span>}
                        </div>
                        <div className="hidden flex-1 translate-y-[-3px] border-b border-dotted border-border sm:block" />
                        <div className="whitespace-nowrap text-sm font-medium text-primary">{it.price}</div>
                      </div>
                      {it.note && (
                        <div className="mt-1 text-xs uppercase tracking-[0.18em] text-gold/90">{it.note}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-16 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Prices indicative · Govt. taxes extra · MP = market price
      </p>

      {/* Contact card on menu */}
      <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-gold/40 bg-gold-radial p-8 text-center shadow-lg shadow-gold/15">
        <div className="text-gold text-lg tracking-widest">★★★★★</div>
        <h2 className="mt-3 font-display text-3xl text-primary">Order, reserve or just say hello</h2>
        <p className="mt-2 text-sm text-foreground/80">{restaurant.address}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">{restaurant.hours}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a href={restaurant.phoneHref} className="rounded-full bg-primary px-6 py-3 text-xs uppercase tracking-[0.18em] text-primary-foreground hover:opacity-95 animate-shimmer-gold">
            📞 {restaurant.phone}
          </a>
          <a href={restaurant.shareUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-gold px-6 py-3 text-xs uppercase tracking-[0.18em] text-primary hover:bg-gold/20">
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
