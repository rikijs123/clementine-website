import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { api } from "@/lib/api";
import { Pencil, Trash2, Plus, LogOut, Save, X, Upload, KeyRound, Eye, EyeOff } from "lucide-react";

type Tab = "menu" | "gallery" | "hours" | "business" | "testimonials" | "password";

interface MenuItem { id: number; category: string; name: string; description: string; price: string; imageUrl?: string; active: boolean; }
interface GalleryImage { id: number; imageUrl: string; caption: string; }
interface Testimonial { id: number; authorName: string; text: string; rating: number; }
interface BusinessInfo { [key: string]: string; }
interface OpeningHour { id?: number; dayLv: string; hours: string; }
interface AdminUser { id: number; username: string; passwordChanged: boolean; passwordChangeCount: number; }

const MENU_CATEGORIES = [
  { value: "brokastis", label: "Brokastis" },
  { value: "otrie", label: "Otrie ēdieni" },
  { value: "deserti", label: "Deserti" },
  { value: "dzērieni", label: "Dzērieni" },
];

function useAdminGuard() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    api.get("/admin/me").then((u: AdminUser) => { setUser(u); setChecked(true); }).catch(() => { setLocation("/admin/login"); });
  }, [setLocation]);
  return { user, checked };
}

// ─── MENU TAB ────────────────────────────────────────────────────────────────
function MenuTab() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [editing, setEditing] = useState<Partial<MenuItem> | null>(null);
  const [loading, setLoading] = useState(false);

  const load = () => api.get("/menu-items/all").then(setItems);
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    setLoading(true);
    try {
      if (editing.id) {
        await api.put(`/menu-items/${editing.id}`, editing);
      } else {
        await api.post("/menu-items", editing);
      }
      setEditing(null);
      load();
    } finally { setLoading(false); }
  };

  const del = async (id: number) => {
    if (!confirm("Dzēst šo vienumu?")) return;
    await api.delete(`/menu-items/${id}`);
    load();
  };

  const categoryLabel = (cat: string) => MENU_CATEGORIES.find(c => c.value === cat)?.label ?? cat;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-[#2D2D2D]">Ēdienkarte</h2>
        <button onClick={() => setEditing({ category: "brokastis", name: "", description: "", price: "5.00", active: true })}
          className="flex items-center gap-2 bg-[#F4A261] text-white px-4 py-2 rounded-lg hover:bg-[#e8935a] transition-colors text-sm"
          data-testid="button-add-menu-item">
          <Plus size={16} /> Pievienot
        </button>
      </div>

      {MENU_CATEGORIES.map(cat => {
        const catItems = items.filter(i => i.category === cat.value);
        return (
          <div key={cat.value} className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-[#A8B5A0] uppercase tracking-wide">{cat.label}</h3>
              <button
                onClick={() => setEditing({ category: cat.value, name: "", description: "", price: "5.00", active: true })}
                className="flex items-center gap-1 text-xs text-[#F4A261] hover:text-[#e8935a] border border-[#F4A261]/40 hover:border-[#F4A261] px-2 py-1 rounded-lg transition-colors"
                data-testid={`button-add-to-${cat.value}`}
              >
                <Plus size={12} /> Pievienot
              </button>
            </div>
            <div className="space-y-2">
              {catItems.length === 0 ? (
                <button
                  onClick={() => setEditing({ category: cat.value, name: "", description: "", price: "5.00", active: true })}
                  className="w-full border-2 border-dashed border-gray-200 rounded-xl p-4 text-sm text-gray-400 hover:border-[#F4A261]/50 hover:text-[#F4A261] transition-colors flex items-center justify-center gap-2"
                >
                  <Plus size={14} /> Pievienot pirmo {cat.label.toLowerCase()} vienumu
                </button>
              ) : catItems.map(item => (
                <div key={item.id} className={`flex items-center gap-3 bg-white border rounded-xl p-3 ${!item.active ? "opacity-50" : ""}`} data-testid={`card-menu-item-${item.id}`}>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[#2D2D2D] text-sm truncate">{item.name}</p>
                    {item.description && <p className="text-xs text-gray-400 truncate">{item.description}</p>}
                  </div>
                  <span className="text-[#F4A261] font-semibold text-sm whitespace-nowrap">{Number(item.price).toFixed(2)} €</span>
                  <button onClick={() => setEditing(item)} className="text-gray-400 hover:text-[#F4A261] p-1" data-testid={`button-edit-menu-item-${item.id}`}><Pencil size={14} /></button>
                  <button onClick={() => del(item.id)} className="text-gray-400 hover:text-red-500 p-1" data-testid={`button-delete-menu-item-${item.id}`}><Trash2 size={14} /></button>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
            <h3 className="font-semibold text-lg mb-4">{editing.id ? "Rediģēt vienumu" : "Jauns vienums"}</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Kategorija</label>
                <select value={editing.category} onChange={e => setEditing({ ...editing, category: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50">
                  {MENU_CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Nosaukums</label>
                <input value={editing.name || ""} onChange={e => setEditing({ ...editing, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Apraksts (neobligāts)</label>
                <input value={editing.description || ""} onChange={e => setEditing({ ...editing, description: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Cena (€)</label>
                <input type="number" step="0.01" value={editing.price || ""} onChange={e => setEditing({ ...editing, price: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50" />
              </div>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" checked={editing.active ?? true} onChange={e => setEditing({ ...editing, active: e.target.checked })} />
                Redzams vietnē
              </label>
            </div>
            <div className="flex gap-2 mt-5">
              <button onClick={() => setEditing(null)} className="flex-1 border border-gray-200 rounded-lg py-2 text-sm hover:bg-gray-50"><X size={14} className="inline mr-1" />Atcelt</button>
              <button onClick={save} disabled={loading} className="flex-1 bg-[#F4A261] text-white rounded-lg py-2 text-sm hover:bg-[#e8935a] disabled:opacity-50" data-testid="button-save-menu-item">
                <Save size={14} className="inline mr-1" />{loading ? "Saglabā..." : "Saglabāt"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── GALLERY TAB ──────────────────────────────────────────────────────────────
function GalleryTab() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = () => api.get("/gallery").then(setImages);
  useEffect(() => { load(); }, []);

  const uploadImage = async (file: File) => {
    setUploading(true);
    try {
      const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(`${BASE}/api/storage/upload`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `HTTP ${res.status}`);
      }
      const { imageUrl } = await res.json();
      await api.post("/gallery", { imageUrl, caption: "" });
      load();
    } finally { setUploading(false); }
  };

  const del = async (id: number) => {
    if (!confirm("Dzēst šo bildi?")) return;
    await api.delete(`/gallery/${id}`);
    load();
  };

  const updateCaption = async (img: GalleryImage, caption: string) => {
    await api.put(`/gallery/${img.id}`, { caption });
    setImages(prev => prev.map(i => i.id === img.id ? { ...i, caption } : i));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-[#2D2D2D]">Galerija</h2>
        <button onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="flex items-center gap-2 bg-[#F4A261] text-white px-4 py-2 rounded-lg hover:bg-[#e8935a] transition-colors text-sm disabled:opacity-50"
          data-testid="button-upload-image">
          <Upload size={16} /> {uploading ? "Augšupielādē..." : "Pievienot bildi"}
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden"
          onChange={e => { const f = e.target.files?.[0]; if (f) uploadImage(f); e.target.value = ""; }} />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map(img => (
          <div key={img.id} className="relative group rounded-xl overflow-hidden border border-gray-100" data-testid={`card-gallery-image-${img.id}`}>
            <img src={img.imageUrl} alt={img.caption} className="w-full h-40 object-cover" />
            <div className="p-2">
              <input value={img.caption} onChange={e => updateCaption(img, e.target.value)}
                placeholder="Paraksts..."
                className="w-full text-xs border-b border-gray-100 focus:outline-none focus:border-[#F4A261] pb-1 bg-transparent" />
            </div>
            <button onClick={() => del(img.id)} className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity" data-testid={`button-delete-image-${img.id}`}>
              <Trash2 size={12} />
            </button>
          </div>
        ))}
        {images.length === 0 && <p className="col-span-3 text-gray-400 text-sm text-center py-8">Nav pievienotu bilžu</p>}
      </div>
    </div>
  );
}

// ─── HOURS TAB ────────────────────────────────────────────────────────────────
function HoursTab() {
  const [hours, setHours] = useState<OpeningHour[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { api.get("/opening-hours").then(setHours); }, []);

  const update = (idx: number, field: "dayLv" | "hours", val: string) => {
    setHours(prev => prev.map((h, i) => i === idx ? { ...h, [field]: val } : h));
  };

  const addRow = () => setHours(prev => [...prev, { dayLv: "", hours: "" }]);
  const removeRow = (idx: number) => setHours(prev => prev.filter((_, i) => i !== idx));

  const save = async () => {
    setSaving(true);
    await api.put("/opening-hours", hours.filter(h => h.dayLv.trim() && h.hours.trim()));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-[#2D2D2D] mb-6">Darba laiki</h2>
      <div className="space-y-2 mb-4">
        {hours.map((h, idx) => (
          <div key={idx} className="flex gap-2 items-center">
            <input value={h.dayLv} onChange={e => update(idx, "dayLv", e.target.value)}
              placeholder="Diena (piem. Pirmdiena)"
              className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50" />
            <input value={h.hours} onChange={e => update(idx, "hours", e.target.value)}
              placeholder="Laiks (piem. 8:00–19:00)"
              className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50" />
            <button onClick={() => removeRow(idx)} className="text-gray-400 hover:text-red-500 p-1"><Trash2 size={14} /></button>
          </div>
        ))}
      </div>
      <div className="flex gap-3">
        <button onClick={addRow} className="flex items-center gap-2 border border-[#F4A261] text-[#F4A261] px-4 py-2 rounded-lg text-sm hover:bg-[#F4A261]/5">
          <Plus size={14} /> Pievienot rindu
        </button>
        <button onClick={save} disabled={saving}
          className="flex items-center gap-2 bg-[#F4A261] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#e8935a] disabled:opacity-50"
          data-testid="button-save-hours">
          {saved ? "✓ Saglabāts!" : saving ? "Saglabā..." : <><Save size={14} /> Saglabāt</>}
        </button>
      </div>
    </div>
  );
}

// ─── BUSINESS TAB ─────────────────────────────────────────────────────────────
function BusinessTab() {
  const [info, setInfo] = useState<BusinessInfo>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { api.get("/business-info").then(setInfo); }, []);

  const set = (key: string, val: string) => setInfo(prev => ({ ...prev, [key]: val }));

  const save = async () => {
    setSaving(true);
    await api.put("/business-info", info);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const fields: { key: string; label: string; multiline?: boolean }[] = [
    { key: "name", label: "Kafejnīcas nosaukums" },
    { key: "address", label: "Adrese" },
    { key: "phone", label: "Tālrunis" },
    { key: "email", label: "E-pasts" },
    { key: "instagram", label: "Instagram URL" },
    { key: "facebook", label: "Facebook URL" },
    { key: "reg_nr", label: "Reģistrācijas numurs" },
    { key: "about_story", label: "Par mums — teksts", multiline: true },
    { key: "about_quote", label: "Citāts", multiline: true },
    { key: "about_quote_author", label: "Citāta autors" },
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold text-[#2D2D2D] mb-6">Uzņēmuma dati</h2>
      <div className="space-y-4 max-w-2xl">
        {fields.map(f => (
          <div key={f.key}>
            <label className="block text-xs font-medium text-gray-600 mb-1">{f.label}</label>
            {f.multiline ? (
              <textarea value={info[f.key] || ""} onChange={e => set(f.key, e.target.value)} rows={4}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50 resize-none" />
            ) : (
              <input value={info[f.key] || ""} onChange={e => set(f.key, e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50" />
            )}
          </div>
        ))}
        <button onClick={save} disabled={saving}
          className="flex items-center gap-2 bg-[#F4A261] text-white px-6 py-2.5 rounded-lg text-sm hover:bg-[#e8935a] disabled:opacity-50"
          data-testid="button-save-business">
          {saved ? "✓ Saglabāts!" : saving ? "Saglabā..." : <><Save size={14} /> Saglabāt izmaiņas</>}
        </button>
      </div>
    </div>
  );
}

// ─── TESTIMONIALS TAB ─────────────────────────────────────────────────────────
function TestimonialsTab() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [editing, setEditing] = useState<Partial<Testimonial> | null>(null);

  const load = () => api.get("/testimonials").then(setItems);
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    if (editing.id) { await api.put(`/testimonials/${editing.id}`, editing); }
    else { await api.post("/testimonials", editing); }
    setEditing(null);
    load();
  };

  const del = async (id: number) => {
    if (!confirm("Dzēst šo atsauksmi?")) return;
    await api.delete(`/testimonials/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-[#2D2D2D]">Viesu atsauksmes</h2>
        <button onClick={() => setEditing({ authorName: "", text: "", rating: 5 })}
          className="flex items-center gap-2 bg-[#F4A261] text-white px-4 py-2 rounded-lg hover:bg-[#e8935a] text-sm"
          data-testid="button-add-testimonial">
          <Plus size={16} /> Pievienot
        </button>
      </div>
      <div className="space-y-3">
        {items.map(t => (
          <div key={t.id} className="bg-white border rounded-xl p-4 flex gap-3" data-testid={`card-testimonial-${t.id}`}>
            <div className="flex-1">
              <p className="font-medium text-sm text-[#2D2D2D]">{t.authorName}</p>
              <p className="text-xs text-gray-500 mt-0.5">{"⭐".repeat(t.rating)}</p>
              <p className="text-sm text-gray-600 mt-1">{t.text}</p>
            </div>
            <div className="flex gap-1 shrink-0">
              <button onClick={() => setEditing(t)} className="text-gray-400 hover:text-[#F4A261] p-1" data-testid={`button-edit-testimonial-${t.id}`}><Pencil size={14} /></button>
              <button onClick={() => del(t.id)} className="text-gray-400 hover:text-red-500 p-1" data-testid={`button-delete-testimonial-${t.id}`}><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h3 className="font-semibold text-lg mb-4">{editing.id ? "Rediģēt atsauksmi" : "Jauna atsauksme"}</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Vārds</label>
                <input value={editing.authorName || ""} onChange={e => setEditing({ ...editing, authorName: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Vērtējums (1–5)</label>
                <input type="number" min={1} max={5} value={editing.rating || 5} onChange={e => setEditing({ ...editing, rating: Number(e.target.value) })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Atsauksme</label>
                <textarea value={editing.text || ""} onChange={e => setEditing({ ...editing, text: e.target.value })} rows={3}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50 resize-none" />
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <button onClick={() => setEditing(null)} className="flex-1 border border-gray-200 rounded-lg py-2 text-sm hover:bg-gray-50"><X size={14} className="inline mr-1" />Atcelt</button>
              <button onClick={save} className="flex-1 bg-[#F4A261] text-white rounded-lg py-2 text-sm hover:bg-[#e8935a]" data-testid="button-save-testimonial"><Save size={14} className="inline mr-1" />Saglabāt</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PASSWORD TAB ─────────────────────────────────────────────────────────────
function PasswordTab({ user }: { user: AdminUser }) {
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [changesLeft, setChangesLeft] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const changeCount = user.passwordChangeCount ?? 0;
  const changesRemaining = changesLeft !== null ? changesLeft : (2 - changeCount);

  const save = async () => {
    setError("");
    if (newPwd !== confirmPwd) { setError("Paroles nesakrīt"); return; }
    if (newPwd.length < 6) { setError("Parolei jābūt vismaz 6 simboliem"); return; }
    setLoading(true);
    try {
      const res = await api.post("/admin/change-password", { newPassword: newPwd }) as { changesRemaining: number };
      setChangesLeft(res.changesRemaining);
      setNewPwd("");
      setConfirmPwd("");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Kļūda");
    } finally { setLoading(false); }
  };

  if (changesRemaining <= 0) {
    return (
      <div>
        <h2 className="text-xl font-semibold text-[#2D2D2D] mb-4">Paroles maiņa</h2>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 max-w-md">
          <p className="text-amber-800 text-sm">
            <strong>Paroles maiņas limits sasniegts.</strong> Paroli var nomainīt tikai <strong>divas reizes</strong>. Ja nepieciešamas izmaiņas, sazinieties ar sistēmas administratoru.
          </p>
        </div>
      </div>
    );
  }

  if (changesLeft !== null && changesLeft > 0) {
    return (
      <div>
        <h2 className="text-xl font-semibold text-[#2D2D2D] mb-4">Paroles maiņa</h2>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 max-w-md">
          <p className="text-green-800 text-sm">✓ Parole veiksmīgi nomainīta! Atlikušas <strong>{changesLeft}</strong> paroles maiņas reizes.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-[#2D2D2D] mb-2">Paroles maiņa</h2>
      <p className="text-sm text-amber-600 bg-amber-50 border border-amber-200 rounded-lg p-3 mb-6 max-w-md">
        ⚠️ Atlikušas <strong>{changesRemaining} paroles maiņas reizes</strong> no 2 pieļaujamajām.
      </p>
      <div className="space-y-4 max-w-sm">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Jaunā parole</label>
          <div className="relative">
            <input type={show ? "text" : "password"} value={newPwd} onChange={e => setNewPwd(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50 pr-10" />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-2.5 text-gray-400">{show ? <EyeOff size={14} /> : <Eye size={14} />}</button>
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Apstiprināt jauno paroli</label>
          <input type={show ? "text" : "password"} value={confirmPwd} onChange={e => setConfirmPwd(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50" />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={save} disabled={loading}
          className="flex items-center gap-2 bg-[#F4A261] text-white px-6 py-2.5 rounded-lg text-sm hover:bg-[#e8935a] disabled:opacity-50"
          data-testid="button-save-password">
          <KeyRound size={14} /> {loading ? "Saglabā..." : "Mainīt paroli"}
        </button>
      </div>
    </div>
  );
}

// ─── MAIN DASHBOARD ───────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { user, checked } = useAdminGuard();
  const [tab, setTab] = useState<Tab>("menu");

  const logout = async () => {
    await api.post("/admin/logout", {});
    setLocation("/admin/login");
  };

  if (!checked) return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDF6EC]">
      <div className="w-8 h-8 border-4 border-[#F4A261] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const tabs: { id: Tab; label: string }[] = [
    { id: "menu", label: "Ēdienkarte" },
    { id: "gallery", label: "Galerija" },
    { id: "hours", label: "Darba laiki" },
    { id: "business", label: "Uzņēmums" },
    { id: "testimonials", label: "Atsauksmes" },
    { id: "password", label: "Parole" },
  ];

  return (
    <div className="min-h-screen bg-[#FDF6EC]">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-['Playfair_Display'] text-xl text-[#2D2D2D]">Clementine</span>
            <span className="text-gray-300">|</span>
            <span className="text-sm text-gray-500">Administrācija</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" target="_blank" className="text-sm text-[#A8B5A0] hover:text-[#F4A261] transition-colors">Skatīt vietni →</a>
            <button onClick={logout} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-500 transition-colors" data-testid="button-logout">
              <LogOut size={14} /> Iziet
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex gap-1 mb-6 bg-white rounded-xl p-1 border border-gray-100 overflow-x-auto">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${tab === t.id ? "bg-[#F4A261] text-white" : "text-gray-600 hover:text-[#F4A261]"}`}
              data-testid={`tab-${t.id}`}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          {tab === "menu" && <MenuTab />}
          {tab === "gallery" && <GalleryTab />}
          {tab === "hours" && <HoursTab />}
          {tab === "business" && <BusinessTab />}
          {tab === "testimonials" && <TestimonialsTab />}
          {tab === "password" && user && <PasswordTab user={user} />}
        </div>
      </div>
    </div>
  );
}
