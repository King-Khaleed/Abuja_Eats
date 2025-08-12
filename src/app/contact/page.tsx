import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  return (
    <div>
      <section className="relative h-[50vh] w-full flex items-center justify-center text-center text-white">
        <Image 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
          alt="Exterior of Abuja Eats restaurant" 
          layout="fill" 
          objectFit="cover" 
          className="brightness-50"
          data-ai-hint="restaurant exterior"
        />
        <div className="relative z-10 p-4">
          <h1 className="text-5xl md:text-7xl font-bold font-headline">Get In Touch</h1>
          <p className="mt-4 text-xl md:text-2xl font-body">We'd love to hear from you</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">Our Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="w-full h-96 md:h-[500px] rounded-lg overflow-hidden mt-4">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126254.17238273157!2d7.394310500000001!3d9.0579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0baf7da48d0d%3A0x99a8fe4168c50bc8!2sAbuja%2C%20Federal%20Capital%20Territory%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1627834567890!5m2!1sen!2sus" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen={true}
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Abuja Eats Location">
                    </iframe>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Contact Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-primary mt-1" />
                    <address className="not-italic text-muted-foreground">
                      123 Adetokunbo Ademola Crescent<br />
                      Wuse II, Abuja, Nigeria
                    </address>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="h-6 w-6 text-primary" />
                    <a href="tel:+2348012345678" className="text-muted-foreground hover:text-primary">(+234) 801 234 5678</a>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="h-6 w-6 text-primary" />
                    <a href="mailto:info@abujaeats.com" className="text-muted-foreground hover:text-primary">info@abujaeats.com</a>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Opening Hours</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-muted-foreground">
                    <div className="flex justify-between"><span>Monday - Friday</span> <span>12:00 PM - 10:00 PM</span></div>
                    <div className="flex justify-between"><span>Saturday</span> <span>12:00 PM - 11:00 PM</span></div>
                    <div className="flex justify-between"><span>Sunday</span> <span>2:00 PM - 9:00 PM</span></div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Follow Us</CardTitle>
                </CardHeader>
                <CardContent className="flex space-x-6">
                  <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary"><Facebook size={28} /></a>
                  <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary"><Twitter size={28} /></a>
                  <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary"><Instagram size={28} /></a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
