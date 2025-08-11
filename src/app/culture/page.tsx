import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import AiIngredientTooltip from "./ai-ingredient-tooltip";

const glossaryItems = [
  {
    name: 'Garri',
    pronunciation: '/ɡɑːri/',
    description: 'A popular West African food made from cassava tubers.',
  },
  {
    name: 'Fufu',
    pronunciation: '/fuːfuː/',
    description: 'A staple food, common in many countries of West and Central Africa, made by boiling starchy food crops and pounding them.',
  },
  {
    name: 'Iyan (Pounded Yam)',
    pronunciation: '/ijɑ̃/',
    description: 'A Nigerian food native to the Yoruba people. It is prepared by pounding boiled yam with a mortar and pestle.',
  },
  {
    name: 'Egusi',
    pronunciation: '/ɛˈɡusi/',
    description: 'The fat- and protein-rich seeds of certain cucurbitaceous plants (squash, melon, gourd).',
  }
];

const regions = [
  { name: 'Northern Cuisine', description: 'Characterized by grains like millet and sorghum, and a famous spicy meat skewer called Suya.', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'tuwo shinkafa' },
  { name: 'Western Cuisine (Yoruba)', description: 'Known for its elaborate and spicy soups, stews, and the use of palm oil.', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'amala dudu' },
  { name: 'Eastern Cuisine (Igbo)', description: 'Features a lot of vegetable soups, and starchy dishes like fufu and pounded yam.', image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'oha soup' },
  { name: 'Southern Cuisine (Niger Delta)', description: 'Rich in seafood, with unique spices and flavors from the riverine areas.', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'banga soup' },
];

export default function CulturePage() {
  return (
    <div className="bg-background">
      <section className="relative h-[50vh] w-full flex items-center justify-center text-center text-white">
        <Image 
          src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
          alt="A vibrant Nigerian market scene" 
          layout="fill" 
          objectFit="cover" 
          className="brightness-50"
          data-ai-hint="nigerian market"
        />
        <div className="relative z-10 p-4">
          <h1 className="text-5xl md:text-7xl font-bold font-headline">A Taste of Nigeria</h1>
          <p className="mt-4 text-xl md:text-2xl font-body">Exploring the Stories Behind the Flavors</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-headline font-bold text-center mb-6">The Art of Nigerian Food</h2>
          <p className="max-w-3xl mx-auto text-center text-lg text-muted-foreground mb-16">
            Nigerian cuisine is as diverse as its people. It's a tapestry woven from centuries of history, trade, and cultural exchange. Food is central to every Nigerian gathering, from lavish weddings to intimate family dinners. It's a language of love, respect, and community.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {regions.map(region => (
              <Card key={region.name} className="overflow-hidden group">
                 <Image src={region.image} alt={region.name} width={600} height={400} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" data-ai-hint={region.aiHint} />
                <CardHeader>
                  <CardTitle className="font-headline">{region.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{region.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-headline font-bold text-center mb-12">Interactive Food Glossary</h2>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {glossaryItems.map((item) => (
                <AccordionItem key={item.name} value={item.name}>
                  <AccordionTrigger className="text-2xl font-headline py-6">
                    {item.name}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <p className="text-lg text-muted-foreground mb-2">{item.pronunciation}</p>
                    <p className="text-lg mb-6">{item.description}</p>
                    <AiIngredientTooltip ingredientName={item.name} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}
