import { Truck, CreditCard, ShieldCheck, Clock } from "lucide-react";

const badges = [
  { icon: CreditCard, label: "Cash on Delivery", sub: "Pay when it arrives" },
  { icon: Truck, label: "Free Shipping", sub: "On orders above ₹999" },
  { icon: ShieldCheck, label: "Secure Payments", sub: "UPI, Cards & more" },
  { icon: Clock, label: "24-48hr Dispatch", sub: "Fast & reliable" },
];

export default function TrustBadges() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {badges.map((b) => (
        <div key={b.label} className="flex items-center gap-3 rounded-2xl border border-forest/10 bg-white p-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-peach text-orange">
            <b.icon size={20} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold leading-tight">{b.label}</p>
            <p className="text-xs text-charcoal/50 truncate">{b.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
