export const metadata = { title: "Terms & Conditions — PetNest" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-serif-display text-4xl text-forest mb-6">Terms &amp; Conditions</h1>
      <div className="flex flex-col gap-5 text-sm leading-relaxed text-charcoal/75">
        <p>Last updated: January 2026</p>
        <p>
          By accessing or using PetNest, you agree to be bound by these Terms &amp; Conditions. Please read them
          carefully before placing an order.
        </p>
        <h2 className="text-lg font-semibold text-forest mt-2">1. Use of Our Website</h2>
        <p>
          You agree to use PetNest only for lawful purposes and in a manner that does not infringe the rights of,
          restrict or inhibit anyone else&apos;s use of the site.
        </p>
        <h2 className="text-lg font-semibold text-forest mt-2">2. Pricing &amp; Payment</h2>
        <p>
          All prices are listed in Indian Rupees (₹) and are inclusive of applicable taxes unless stated
          otherwise. We reserve the right to modify prices at any time without prior notice.
        </p>
        <h2 className="text-lg font-semibold text-forest mt-2">3. Order Acceptance</h2>
        <p>
          Receipt of an order confirmation does not guarantee acceptance. We reserve the right to cancel any
          order due to stock unavailability, pricing errors, or suspected fraudulent activity.
        </p>
        <h2 className="text-lg font-semibold text-forest mt-2">4. Intellectual Property</h2>
        <p>
          All content on this site, including text, graphics, logos and images, is the property of PetNest and
          protected by applicable intellectual property laws.
        </p>
        <h2 className="text-lg font-semibold text-forest mt-2">5. Limitation of Liability</h2>
        <p>
          PetNest is not liable for any indirect, incidental or consequential damages arising from the use of our
          products or website.
        </p>
        <h2 className="text-lg font-semibold text-forest mt-2">6. Governing Law</h2>
        <p>These terms are governed by the laws of India, with jurisdiction in Bengaluru, Karnataka.</p>
      </div>
    </div>
  );
}
