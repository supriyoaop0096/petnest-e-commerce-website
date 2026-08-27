import { RotateCcw, PackageCheck, Wallet } from "lucide-react";

export const metadata = { title: "Return & Refund Policy — PetNest" };

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-serif-display text-4xl text-forest mb-6">Return &amp; Refund Policy</h1>

      <div className="grid gap-4 sm:grid-cols-3 mb-10">
        <div className="rounded-2xl border border-forest/10 bg-white p-5 text-center">
          <RotateCcw size={26} className="mx-auto text-orange" />
          <p className="mt-2 font-semibold text-sm">7-Day Returns</p>
        </div>
        <div className="rounded-2xl border border-forest/10 bg-white p-5 text-center">
          <PackageCheck size={26} className="mx-auto text-orange" />
          <p className="mt-2 font-semibold text-sm">Unopened & Unused</p>
        </div>
        <div className="rounded-2xl border border-forest/10 bg-white p-5 text-center">
          <Wallet size={26} className="mx-auto text-orange" />
          <p className="mt-2 font-semibold text-sm">Refund in 5-7 Days</p>
        </div>
      </div>

      <div className="flex flex-col gap-5 text-sm leading-relaxed text-charcoal/75">
        <h2 className="text-lg font-semibold text-forest">Eligibility for Returns</h2>
        <p>
          Products can be returned within 7 days of delivery, provided they are unused, unopened and in their
          original packaging with all tags intact. For hygiene reasons, opened food, treats and grooming products
          cannot be returned unless defective or damaged in transit.
        </p>
        <h2 className="text-lg font-semibold text-forest">How to Initiate a Return</h2>
        <p>
          Go to My Account → Order History, select the relevant order and click &quot;Request Return&quot;, or contact our
          support team at support@petnest.in with your Order ID.
        </p>
        <h2 className="text-lg font-semibold text-forest">Refund Timeline</h2>
        <p>
          Once we receive and inspect the returned item, refunds are processed within 5-7 business days to your
          original payment method. COD orders are refunded via bank transfer or store credit.
        </p>
        <h2 className="text-lg font-semibold text-forest">Damaged or Incorrect Items</h2>
        <p>
          If you receive a damaged, defective or incorrect item, please contact us within 48 hours of delivery
          with photos of the product for a free replacement or full refund.
        </p>
        <h2 className="text-lg font-semibold text-forest">Exchanges</h2>
        <p>
          Size exchanges for apparel are free of charge within 7 days of delivery, subject to stock availability.
        </p>
      </div>
    </div>
  );
}
