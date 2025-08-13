import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Utensils, Star, BookOpen } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const featuredDishes = [
  {
    name: 'Jollof Rice',
    description: 'The heart of every celebration, our Jollof is slow-cooked to smoky perfection.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    aiHint: 'Nigerian Jollof Rice',
    price: 'from ₦5,000'
  },
  {
    name: 'Egusi Soup',
    description: 'A rich and savory soup made with ground melon seeds, spinach, and assorted meats.',
    image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    aiHint: 'Nigerian Egusi Soup',
    price: 'from ₦7,500'
  },
  {
    name: 'Suya',
    description: 'Spicy skewered meat, grilled over an open flame. A true taste of Nigerian street food.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    aiHint: 'Nigerian Suya Skewers',
    price: 'from ₦3,500'
  }
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white">
        <Image 
          src="https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop" 
          alt="Nigerian Jollof Rice Hero Background" 
          layout="fill"
          objectFit="cover"
          className="brightness-50"
          priority
        />
        <div className="relative z-10 p-4">
          <h1 className="text-5xl md:text-7xl font-bold font-headline text-primary-foreground">ABUJA EATS</h1>
          <p className="mt-4 text-xl md:text-2xl font-body text-primary-foreground/90">Savor the Soul of Nigeria</p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 transform transition-transform duration-300 hover:scale-105">
            <Link href="/menu">Explore Our Menu</Link>
          </Button>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-headline font-bold mb-4">A Culinary Journey to the Heart of Nigeria</h2>
          <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
            At Abuja Eats, we believe that food is more than just sustenance. It's a story, a celebration, and a connection to our roots. We bring you authentic Nigerian cuisine, prepared with love, tradition, and the freshest local ingredients.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="p-4 bg-primary/10 rounded-full">
                <Utensils className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-semibold mt-4">Authentic Flavors</h3>
              <p className="text-muted-foreground mt-2">Recipes passed down through generations.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-4 bg-primary/10 rounded-full">
                <Star className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-semibold mt-4">Warm Hospitality</h3>
              <p className="text-muted-foreground mt-2">Experience the renowned Nigerian welcome.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-4 bg-primary/10 rounded-full">
                <BookOpen className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-semibold mt-4">Cultural Experience</h3>
              <p className="text-muted-foreground mt-2">More than a meal, a story on every plate.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-headline font-bold text-center mb-12">Our Signature Dishes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDishes.map((dish) => (
              <Card key={dish.name} className="overflow-hidden flex flex-col group transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <Image src={dish.image} alt={dish.name} width={600} height={400} className="w-full h-56 object-cover" data-ai-hint={dish.aiHint} />
                <CardHeader>
                  <CardTitle className="font-headline">{dish.name}</CardTitle>
                  <CardDescription className="text-lg font-semibold text-primary">{dish.price}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{dish.description}</p>
                </CardContent>
                <CardFooter>
                   <Button asChild variant="link" className="p-0 h-auto text-primary/80 group-hover:text-primary transition-colors">
                    <Link href="/menu">View in menu &rarr;</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Snippet */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Interior of Abuja Eats restaurant" width={800} height={600} className="rounded-lg shadow-lg" data-ai-hint="restaurant interior" />
            </div>
            <div>
              <h2 className="text-4xl font-headline font-bold mb-4">From Our Family, To Yours</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Abuja Eats started in a small kitchen with a big dream: to share the vibrant, diverse, and delicious flavors of Nigeria with the world. Every dish we serve is a piece of our heritage, crafted with the same passion and care as our grandmother taught us.
              </p>
              <Button asChild size="lg" className="transform transition-transform duration-300 hover:scale-105">
                <Link href="/about">Read Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-headline font-bold mb-4">Join Us for an Unforgettable Meal</h2>
          <p className="max-w-2xl mx-auto text-lg text-secondary-foreground/80 mb-8">
            Ready to embark on a culinary adventure? Book your table today and let us transport you to the heart of Nigeria.
          </p>
          <Button asChild size="lg" variant="outline" className="bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90 transform transition-transform duration-300 hover:scale-105">
            <Link href="/reservations">Make a Reservation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
