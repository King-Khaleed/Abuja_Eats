"use client";

import { Utensils, Facebook, Twitter, Instagram } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Utensils className="h-8 w-8 text-primary" />
              <span className="font-bold font-headline text-xl">ABUJA EATS</span>
            </Link>
            <p className="text-muted-foreground">Savor the Soul of Nigeria</p>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/menu" className="text-muted-foreground hover:text-primary transition-colors">Menu</Link></li>
              <li><Link href="/reservations" className="text-muted-foreground hover:text-primary transition-colors">Reservations</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">Our Story</Link></li>
               <li><Link href="/culture" className="text-muted-foreground hover:text-primary transition-colors">Culture</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-lg mb-4">Contact Us</h3>
            <address className="not-italic text-muted-foreground space-y-2">
              <p>123 Adetokunbo Ademola Cres, Wuse II</p>
              <p>Abuja, Nigeria</p>
              <p>
                <a href="tel:+2348012345678" className="hover:text-primary transition-colors">(+234) 801 234 5678</a>
              </p>
              <p>
                <a href="mailto:bookings@abujaeats.com" className="hover:text-primary transition-colors">bookings@abujaeats.com</a>
              </p>
            </address>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors"><Facebook /></a>
              <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors"><Twitter /></a>
              <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors"><Instagram /></a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-muted-foreground">
          <p>&copy; {year} ABUJA EATS. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
