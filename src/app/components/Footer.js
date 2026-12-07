import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-border text-brand-light py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h3 className="text-xl font-bold text-brand-cream mb-3">
            YOUR<span className="text-brand-gold">LIMO</span>
          </h3>
          <p className="text-sm text-card">
            Niagara Region&apos;s Luxury Chauffeur Service.
          </p>
        </div>

        <div>
          <h4 className="text-brand-gold uppercase text-sm tracking-widest mb-3">
            Contact
          </h4>
          <p className="text-sm text-card">
            Phone: <a href="tel:+14164545125">+1 (416) 454-5125</a>
          </p>
          <p className="text-sm text-card">
            Email: <a href="mailto:info@YourLimo.ca">info@YourLimo.ca</a>
          </p>
        </div>

        <div>
          <h4 className="text-brand-gold uppercase text-sm tracking-widest mb-3">
            Service Areas
          </h4>
          <p className="text-sm text-card">
            Niagara Falls · St. Catharines · Toronto · Hamilton
          </p>
        </div>
      </div>

      <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-card">
        <Link href="/services">Services</Link>
        <Link href="/fleet">Fleet</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact and booking</Link>
      </nav>

      <div className="flex justify-center mt-10">
        <Image
          src="/your-limo-logo.png"
          alt="YourLimo logo"
          width={140}
          height={70}
          className="h-10 w-auto object-contain opacity-90"
        />
      </div>

      <p className="text-center text-xs text-brand-gold mt-6">
        © {new Date().getFullYear()} YourLimo.ca — All Rights Reserved.
      </p>
    </footer>
  );
}