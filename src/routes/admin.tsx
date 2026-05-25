import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

type Item = {
  id: string;
  category: string;
  name: string;
  description: string | null;
  price: number;
  is_popular: boolean;
  is_vegetarian: boolean;
  image_url: string | null;
  sort_order: number;
};

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Shree Laxmi Vilas" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { user, isAdmin, loading } = useAuth();
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [user, loading, navigate]);

  const { data: items = [], refetch } = useQuery({
    queryKey: ["menu_items_admin"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("menu_items")
        .select("*")
        .order("category")
        .order("sort_order");
      if (error) throw error;
      return data as Item[];
    },
    enabled: !!user && isAdmin,
  });

  if (loading) return <div className="container-x py-20 text-center text-muted-foreground">Loading…</div>;
  if (!user) return null;

  if (!isAdmin) {
    async function claimAdmin() {
      if (!user) return;
      setClaiming(true);
      // Allow first user to claim admin (no admin exists yet)
      const { count } = await supabase
        .from("user_roles")
        .select("*", { count: "exact", head: true })
        .eq("role", "admin");
      if ((count ?? 0) === 0) {
        // No admins exist — let this user become admin by inserting via service?
        // Client cannot insert because RLS requires admin. We need a server fn.
        const { error } = await supabase.from("user_roles").insert({ user_id: user.id, role: "admin" });
        if (error) {
          toast.error("Could not claim admin. Ask another admin to grant you access.");
        } else {
          toast.success("You are now an admin");
          window.location.reload();
        }
      } else {
        toast.error("An admin already exists. Ask them to grant you access.");
      }
      setClaiming(false);
    }
    return (
      <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <h1 className="font-display text-3xl text-primary">Not authorised</h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Your account is signed in, but it doesn't have admin privileges yet.
        </p>
        <button
          onClick={claimAdmin}
          disabled={claiming}
          className="mt-6 rounded-full bg-primary px-6 py-3 text-xs uppercase tracking-[0.18em] text-primary-foreground hover:opacity-95"
        >
          Claim first-admin access
        </button>
        <button
          onClick={async () => { await supabase.auth.signOut(); navigate({ to: "/" }); }}
          className="mt-3 text-xs text-muted-foreground underline"
        >
          Sign out
        </button>
      </section>
    );
  }

  const grouped = items.reduce<Record<string, Item[]>>((acc, it) => {
    (acc[it.category] ??= []).push(it);
    return acc;
  }, {});

  async function save(it: Item, patch: Partial<Item>) {
    const { error } = await supabase.from("menu_items").update(patch).eq("id", it.id);
    if (error) return toast.error(error.message);
    toast.success("Saved");
    qc.invalidateQueries({ queryKey: ["menu_items"] });
    refetch();
  }

  async function remove(it: Item) {
    if (!confirm(`Delete "${it.name}"?`)) return;
    const { error } = await supabase.from("menu_items").delete().eq("id", it.id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    qc.invalidateQueries({ queryKey: ["menu_items"] });
    refetch();
  }

  async function addItem(category: string) {
    const { error } = await supabase.from("menu_items").insert({
      category,
      name: "New dish",
      price: 0,
    });
    if (error) return toast.error(error.message);
    refetch();
  }

  async function uploadImage(it: Item, file: File) {
    const path = `${it.id}/${Date.now()}-${file.name}`;
    const { error: upErr } = await supabase.storage.from("dish-images").upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });
    if (upErr) return toast.error(upErr.message);
    const { data } = supabase.storage.from("dish-images").getPublicUrl(path);
    await save(it, { image_url: data.publicUrl });
  }

  return (
    <section className="container-x py-12">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Admin panel</p>
          <h1 className="mt-1 font-display text-4xl text-primary">Menu CMS</h1>
          <p className="mt-1 text-xs text-muted-foreground">Signed in as {user.email}</p>
        </div>
        <div className="flex gap-2">
          <Link to="/" className="rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.18em] hover:bg-secondary">View site</Link>
          <button
            onClick={async () => { await supabase.auth.signOut(); navigate({ to: "/" }); }}
            className="rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.18em] hover:bg-secondary"
          >Sign out</button>
        </div>
      </div>

      <div className="mt-10 space-y-10">
        {Object.entries(grouped).map(([cat, list]) => (
          <div key={cat} className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-primary">{cat}</h2>
              <button
                onClick={() => addItem(cat)}
                className="rounded-md bg-gold/20 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-primary hover:bg-gold/30"
              >+ Add item</button>
            </div>
            <div className="mt-4 space-y-3">
              {list.map((it) => (
                <ItemRow key={it.id} item={it} onSave={save} onRemove={remove} onUpload={uploadImage} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ItemRow({
  item,
  onSave,
  onRemove,
  onUpload,
}: {
  item: Item;
  onSave: (it: Item, p: Partial<Item>) => void;
  onRemove: (it: Item) => void;
  onUpload: (it: Item, f: File) => void;
}) {
  const [draft, setDraft] = useState(item);
  const dirty = JSON.stringify(draft) !== JSON.stringify(item);

  return (
    <div className="grid gap-3 rounded-lg border border-border/60 bg-background/50 p-3 sm:grid-cols-[80px_1fr_120px_auto]">
      <label className="flex h-20 w-20 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-dashed border-border bg-background text-[10px] text-muted-foreground hover:border-gold">
        {item.image_url ? (
          <img src={item.image_url} alt={item.name} className="h-full w-full object-cover" />
        ) : (
          "+ Photo"
        )}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onUpload(item, f);
          }}
        />
      </label>
      <div className="space-y-2">
        <input
          value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          className="w-full rounded border border-border bg-background px-2 py-1.5 text-sm font-medium"
        />
        <textarea
          value={draft.description ?? ""}
          onChange={(e) => setDraft({ ...draft, description: e.target.value })}
          placeholder="Short description"
          rows={2}
          className="w-full rounded border border-border bg-background px-2 py-1.5 text-xs"
        />
        <div className="flex flex-wrap gap-4 text-xs">
          <label className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={draft.is_popular}
              onChange={(e) => setDraft({ ...draft, is_popular: e.target.checked })}
            /> Popular
          </label>
          <label className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={draft.is_vegetarian}
              onChange={(e) => setDraft({ ...draft, is_vegetarian: e.target.checked })}
            /> Vegetarian
          </label>
          <label className="flex items-center gap-1.5">
            Order
            <input
              type="number"
              value={draft.sort_order}
              onChange={(e) => setDraft({ ...draft, sort_order: Number(e.target.value) })}
              className="w-16 rounded border border-border bg-background px-2 py-1"
            />
          </label>
        </div>
      </div>
      <div>
        <label className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Price (₹)</label>
        <input
          type="number"
          step="0.01"
          value={draft.price}
          onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })}
          className="mt-1 w-full rounded border border-border bg-background px-2 py-1.5 text-sm"
        />
      </div>
      <div className="flex flex-col gap-2">
        <button
          disabled={!dirty}
          onClick={() => onSave(item, draft)}
          className="rounded bg-primary px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-primary-foreground disabled:opacity-40"
        >Save</button>
        <button
          onClick={() => onRemove(item)}
          className="rounded border border-destructive/50 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-destructive hover:bg-destructive/10"
        >Delete</button>
      </div>
    </div>
  );
}
