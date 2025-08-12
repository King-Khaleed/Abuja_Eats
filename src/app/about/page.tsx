import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const chefs = [
  {
    name: 'Chef Adanna',
    role: 'Executive Chef',
    bio: 'With over 20 years of experience, Chef Adanna is the heart of our kitchen, bringing family recipes to life with a modern twist.',
    image: 'https://images.pexels.com/photos/6646991/pexels-photo-6646991.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
    aiHint: 'black african female chef'
  },
  {
    name: 'Chef Emeka',
    role: 'Grill Master',
    bio: 'The king of Suya and all things grilled. Chef Emeka\'s secret spice blend has been passed down for generations.',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    aiHint: 'black african male chef'
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-[50vh] w-full flex items-center justify-center text-center text-white">
        <Image 
          src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
          alt="Nigerian spices and ingredients" 
          layout="fill" 
          objectFit="cover" 
          className="brightness-50"
          data-ai-hint="nigerian spices"
        />
        <div className="relative z-10 p-4">
          <h1 className="text-5xl md:text-7xl font-bold font-headline">Our Story</h1>
          <p className="mt-4 text-xl md:text-2xl font-body">A Legacy of Flavor and Tradition</p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl font-headline font-bold mb-6">More Than a Meal, It's a Memory.</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Abuja Eats was born from a simple desire: to share the warmth and richness of Nigerian culture through its food. Our journey began in our grandmother's kitchen in a bustling Lagos market, surrounded by the vibrant colors and aromas of fresh yams, peppers, and palm oil. She taught us that cooking wasn't just about following a recipe; it was about pouring your heart into the pot, about feeding the soul as much as the body.
                </p>
                <p>
                  Today, we carry that philosophy in every dish we create. We source our ingredients from local farmers who share our commitment to quality and sustainability. We honor traditional cooking methods while embracing a touch of modern creativity. Our restaurant is more than just a place to eat—it's a gathering spot, a celebration of community, and a home away from home for all who walk through our doors.
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <Image src="https://images.unsplash.com/photo-1599599810769-bcde5a160d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="A family cooking together" width={800} height={1000} className="rounded-lg shadow-xl" data-ai-hint="family cooking" />
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Chefs Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-headline font-bold text-center mb-12">Meet Our Culinary Artists</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {chefs.map((chef) => (
              <Card key={chef.name} className="text-center p-6 border-2 border-transparent hover:border-primary transition-all duration-300">
                <CardHeader className="p-0">
                  <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-primary">
                    <AvatarImage src={chef.image} alt={chef.name} data-ai-hint={chef.aiHint} />
                    <AvatarFallback>{chef.name.split(' ')[1].charAt(0)}</AvatarFallback>
                  </Avatar>
                  <CardTitle className="font-headline text-2xl">{chef.name}</CardTitle>
                  <p className="text-primary font-semibold">{chef.role}</p>
                </CardHeader>
                <CardContent className="mt-4 p-0">
                  <p className="text-muted-foreground">{chef.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
