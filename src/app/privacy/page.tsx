export const metadata = { title: "Privacy Policy — PetNest" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 prose-content">
      <h1 className="font-serif-display text-4xl text-forest mb-6">Privacy Policy</h1>
      <div className="flex flex-col gap-5 text-sm leading-relaxed text-charcoal/75">
        <p>Last updated: January 2026</p>
        <p>
          PetNest (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) values your privacy. This policy explains how we collect, use and protect
          your personal information when you use our website and services.
        </p>
        <h2 className="text-lg font-semibold text-forest mt-2">Information We Collect</h2>
        <p>
          We collect information you provide directly, such as your name, email, phone number, shipping address
          and payment details during checkout, as well as pet profile information you choose to add for
          personalised recommendations.
        </p>
        <h2 className="text-lg font-semibold text-forest mt-2">How We Use Your Information</h2>
        <p>
          We use your information to process orders, provide customer support, send order updates, personalise
          product recommendations, and — with your consent — send marketing communications about deals and new
          arrivals.
        </p>
        <h2 className="text-lg font-semibold text-forest mt-2">Data Security</h2>
        <p>
          We implement industry-standard security measures including encrypted password storage and secure HTTPS
          connections to protect your data. Payment details are processed via secure, PCI-compliant gateways and
          are never stored on our servers.
        </p>
        <h2 className="text-lg font-semibold text-forest mt-2">Your Rights</h2>
        <p>
          You may access, update or request deletion of your personal data at any time by contacting
          support@petnest.in or through your Account Dashboard.
        </p>
        <h2 className="text-lg font-semibold text-forest mt-2">Cookies</h2>
        <p>
          We use cookies to keep you logged in and remember your cart and wishlist preferences. You can disable
          cookies in your browser settings, though some site features may not function correctly.
        </p>
      </div>
    </div>
  );
}
