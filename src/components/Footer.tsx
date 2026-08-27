import Link from "next/link";
import { PawPrint, ShieldCheck, Truck, CreditCard, Clock } from "lucide-react";

function Facebook(props: { size?: number }) {
  return (
    <svg width={props.size ?? 16} height={props.size ?? 16} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94z" />
    </svg>
  );
}
function Instagram(props: { size?: number }) {
  return (
    <svg width={props.size ?? 16} height={props.size ?? 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function Youtube(props: { size?: number }) {
  return (
    <svg width={props.size ?? 16} height={props.size ?? 16} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
  );
}

const columns = [
  {
    title: "Shop",
    links: [
      { label: "Dog Products", href: "/products?category=dog" },
      { label: "Cat Products", href: "/products?category=cat" },
      { label: "Grooming", href: "/grooming" },
      { label: "Toys", href: "/products?category=toys" },
      { label: "Shop by Breed", href: "/breeds" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Track Order", href: "/track-order" },
      { label: "Return & Refund Policy", href: "/returns" },
      { label: "Shipping Info", href: "/faq#shipping" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-white mt-20">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 border-b border-white/10 pb-10 sm:grid-cols-4">
          <div className="flex flex-col items-center gap-2 text-center">
            <Truck size={26} className="text-orange" />
            <p className="text-xs font-medium">Free shipping above ₹999</p>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <CreditCard size={26} className="text-orange" />
            <p className="text-xs font-medium">COD Available</p>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <ShieldCheck size={26} className="text-orange" />
            <p className="text-xs font-medium">Secure Payments</p>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <Clock size={26} className="text-orange" />
            <p className="text-xs font-medium">24-48hr Dispatch</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-orange text-white">
                <PawPrint size={18} />
              </span>
              <span className="font-serif-display text-xl">PetNest</span>
            </Link>
            <p className="mt-3 text-sm text-white/70">
              Everything your pet loves — food, grooming, toys & accessories, delivered across India.
            </p>
            <div className="mt-4 flex gap-3">
              <a href="#" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-orange transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-orange transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" aria-label="YouTube" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-orange transition-colors">
                <Youtube size={16} />
              </a>
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-semibold mb-3">{col.title}</p>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-white/70 hover:text-orange transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} PetNest. All prices in INR (₹). Made with 🐾 for pet parents across India.
        </div>
      </div>
    </footer>
  );
}
