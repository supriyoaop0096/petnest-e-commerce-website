"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { LogOut, MapPin, PawPrint, Package, Heart, Plus, Trash2 } from "lucide-react";
import { formatINR } from "@/lib/format";

type Address = {
  id: number;
  fullName: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
};
type Pet = { id: number; name: string; species: string; breed: string; ageYears: number };
type OrderItem = { id: number; name: string; image: string; quantity: number; price: string };
type Order = {
  id: number;
  orderNumber: string;
  status: string;
  total: string;
  createdAt: string;
  items: OrderItem[];
};

export default function AccountDashboard({
  user,
  addresses,
  pets,
  orders,
}: {
  user: { name: string; email: string };
  addresses: Address[];
  pets: Pet[];
  orders: Order[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"orders" | "addresses" | "pets">("orders");
  const [addressList, setAddressList] = useState(addresses);
  const [petList, setPetList] = useState(pets);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [showPetForm, setShowPetForm] = useState(false);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  }

  async function addAddress(formData: FormData) {
    const payload = Object.fromEntries(formData.entries());
    const res = await fetch("/api/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (data.address) {
      setAddressList((prev) => [...prev, data.address]);
      setShowAddressForm(false);
    }
  }

  async function removeAddress(id: number) {
    await fetch(`/api/addresses/${id}`, { method: "DELETE" });
    setAddressList((prev) => prev.filter((a) => a.id !== id));
  }

  async function addPet(formData: FormData) {
    const payload = Object.fromEntries(formData.entries());
    const res = await fetch("/api/pet-profiles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (data.pet) {
      setPetList((prev) => [...prev, data.pet]);
      setShowPetForm(false);
    }
  }

  async function removePet(id: number) {
    await fetch(`/api/pet-profiles/${id}`, { method: "DELETE" });
    setPetList((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-serif-display text-3xl text-forest">Hi, {user.name.split(" ")[0]} 👋</h1>
          <p className="text-sm text-charcoal/60">{user.email}</p>
        </div>
        <div className="flex gap-3">
          <Link href="/wishlist" className="flex items-center gap-2 rounded-full border border-forest/15 px-4 py-2 text-sm font-semibold hover:border-orange">
            <Heart size={15} /> Wishlist
          </Link>
          <button onClick={logout} className="flex items-center gap-2 rounded-full border border-forest/15 px-4 py-2 text-sm font-semibold hover:border-red-400 hover:text-red-500">
            <LogOut size={15} /> Logout
          </button>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { key: "orders" as const, label: "Order History", icon: Package },
          { key: "addresses" as const, label: "Saved Addresses", icon: MapPin },
          { key: "pets" as const, label: "Pet Profiles", icon: PawPrint },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
              tab === t.key ? "bg-forest text-white" : "bg-white border border-forest/15 text-charcoal/70"
            }`}
          >
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      {tab === "orders" && (
        <div className="flex flex-col gap-4">
          {orders.length === 0 ? (
            <p className="text-sm text-charcoal/50">No orders yet. <Link href="/products" className="text-orange underline">Start shopping →</Link></p>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="rounded-2xl border border-forest/10 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold">{order.orderNumber}</p>
                    <p className="text-xs text-charcoal/50">{new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                  </div>
                  <span className="rounded-full bg-peach px-3 py-1 text-xs font-semibold capitalize text-forest">{order.status}</span>
                  <Link href={`/track-order?order=${order.orderNumber}`} className="text-xs font-semibold text-orange underline">
                    Track Order
                  </Link>
                </div>
                <div className="mt-3 flex gap-2 overflow-x-auto">
                  {order.items.map((item) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={item.id} src={item.image} alt={item.name} className="h-14 w-14 shrink-0 rounded-lg object-cover" />
                  ))}
                </div>
                <p className="mt-3 text-sm font-bold text-forest">{formatINR(order.total)}</p>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "addresses" && (
        <div className="grid gap-4 sm:grid-cols-2">
          {addressList.map((addr) => (
            <div key={addr.id} className="rounded-2xl border border-forest/10 bg-white p-4">
              <div className="flex justify-between">
                <p className="font-semibold">{addr.fullName}</p>
                <button onClick={() => removeAddress(addr.id)} aria-label="Remove address" className="text-charcoal/40 hover:text-red-500">
                  <Trash2 size={15} />
                </button>
              </div>
              <p className="text-sm text-charcoal/60 mt-1">{addr.line1}, {addr.line2 ? `${addr.line2}, ` : ""}{addr.city}, {addr.state} - {addr.pincode}</p>
              <p className="text-xs text-charcoal/50 mt-1">📞 {addr.phone}</p>
            </div>
          ))}
          {showAddressForm ? (
            <form action={addAddress} className="flex flex-col gap-2 rounded-2xl border border-forest/10 bg-white p-4">
              <input name="fullName" required placeholder="Full Name" className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none" />
              <input name="phone" required placeholder="Phone" className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none" />
              <input name="line1" required placeholder="Address Line 1" className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none" />
              <input name="line2" placeholder="Address Line 2" className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none" />
              <div className="grid grid-cols-3 gap-2">
                <input name="city" required placeholder="City" className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none" />
                <input name="state" required placeholder="State" className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none" />
                <input name="pincode" required placeholder="Pincode" className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none" />
              </div>
              <button className="btn-pop rounded-full bg-forest py-2 text-sm font-semibold text-white">Save Address</button>
            </form>
          ) : (
            <button onClick={() => setShowAddressForm(true)} className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-forest/20 p-6 text-sm font-semibold text-forest hover:bg-cream">
              <Plus size={16} /> Add New Address
            </button>
          )}
        </div>
      )}

      {tab === "pets" && (
        <div className="grid gap-4 sm:grid-cols-2">
          {petList.map((pet) => (
            <div key={pet.id} className="flex items-center gap-3 rounded-2xl border border-forest/10 bg-white p-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-peach text-xl">
                {pet.species === "dog" ? "🐕" : "🐈"}
              </span>
              <div className="flex-1">
                <p className="font-semibold">{pet.name}</p>
                <p className="text-xs text-charcoal/50">{pet.breed} · {pet.ageYears} yrs</p>
              </div>
              <button onClick={() => removePet(pet.id)} aria-label="Remove pet" className="text-charcoal/40 hover:text-red-500">
                <Trash2 size={15} />
              </button>
            </div>
          ))}
          {showPetForm ? (
            <form action={addPet} className="flex flex-col gap-2 rounded-2xl border border-forest/10 bg-white p-4">
              <input name="name" required placeholder="Pet Name" className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none" />
              <select name="species" className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none">
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
              </select>
              <input name="breed" required placeholder="Breed" className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none" />
              <input name="ageYears" type="number" min={0} placeholder="Age (years)" className="rounded-xl border border-forest/15 px-3 py-2 text-sm outline-none" />
              <button className="btn-pop rounded-full bg-forest py-2 text-sm font-semibold text-white">Save Pet Profile</button>
            </form>
          ) : (
            <button onClick={() => setShowPetForm(true)} className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-forest/20 p-6 text-sm font-semibold text-forest hover:bg-cream">
              <Plus size={16} /> Add Pet Profile
            </button>
          )}
        </div>
      )}
    </div>
  );
}
