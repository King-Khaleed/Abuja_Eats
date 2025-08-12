"use client";

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Flame, Leaf, WheatOff } from 'lucide-react';
import Image from 'next/image';

const menuData = {
  appetizers: [
    { name: 'Spring Rolls', price: 2500, spice: 'mild', vegetarian: true, glutenFree: false, image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'nigerian spring rolls' },
    { name: 'Spicy Gizzard', price: 3500, spice: 'hot', vegetarian: false, glutenFree: true, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'gizdodo food' },
  ],
  mains: [
    { name: 'Jollof Rice with Chicken', price: 6000, spice: 'medium', vegetarian: false, glutenFree: true, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'jollof rice chicken' },
    { name: 'Egusi Soup with Pounded Yam', price: 7500, spice: 'medium', vegetarian: false, glutenFree: true, image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'egusi pounded yam' },
    { name: 'Vegetable Soup (Efo Riro)', price: 7000, spice: 'medium', vegetarian: true, glutenFree: true, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'efo riro' },
    { name: 'Fried Rice with Turkey', price: 6500, spice: 'mild', vegetarian: false, glutenFree: true, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'nigerian fried rice' },
  ],
  sides: [
    { name: 'Pounded Yam', price: 1500, spice: 'mild', vegetarian: true, glutenFree: true, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'pounded yam' },
    { name: 'Dodo (Fried Plantain)', price: 1500, spice: 'mild', vegetarian: true, glutenFree: true, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'fried plantain' },
  ],
  drinks: [
    { name: 'Zobo (Hibiscus Tea)', price: 1000, spice: 'mild', vegetarian: true, glutenFree: true, image: 'https://images.unsplash.com/photo-1594736797933-d0800fcb6c4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'zobo drink' },
    { name: 'Chapman', price: 1500, spice: 'mild', vegetarian: true, glutenFree: true, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', aiHint: 'chapman drink' },
  ],
};

const allCategories = Object.keys(menuData) as (keyof typeof menuData)[];

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState<keyof typeof menuData>('mains');
  const [spiceLevel, setSpiceLevel] = useState('all');
  const [dietary, setDietary] = useState({ vegetarian: false, glutenFree: false });

  const [combo, setCombo] = useState({ main: '', side: '', drink: '' });

  const filteredItems = useMemo(() => {
    // When the tab changes, we need to filter the items for that tab
    const itemsToFilter = menuData[activeTab] || [];
    return itemsToFilter.filter(item => {
      const spiceMatch = spiceLevel === 'all' || item.spice === spiceLevel;
      const vegetarianMatch = !dietary.vegetarian || item.vegetarian;
      const glutenFreeMatch = !dietary.glutenFree || item.glutenFree;
      return spiceMatch && vegetarianMatch && glutenFreeMatch;
    });
  }, [activeTab, spiceLevel, dietary]);
  
  const comboPrice = useMemo(() => {
    const mainPrice = menuData.mains.find(item => item.name === combo.main)?.price || 0;
    const sidePrice = menuData.sides.find(item => item.name === combo.side)?.price || 0;
    const drinkPrice = menuData.drinks.find(item => item.name === combo.drink)?.price || 0;
    return mainPrice + sidePrice + drinkPrice;
  }, [combo]);

  const handleDietaryChange = (key: keyof typeof dietary) => {
    setDietary(prev => ({ ...prev, [key]: !prev[key] }));
  };
  
  return (
    <div className="container mx-auto px-4 py-16">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-bold font-headline">Our Menu</h1>
        <p className="text-xl text-muted-foreground mt-4">Discover the rich and diverse flavors of Nigeria.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <aside className="lg:col-span-1 lg:sticky top-24 h-fit">
          <h2 className="text-2xl font-headline font-semibold mb-6">Filter Your Cravings</h2>
          <div className="space-y-8">
            <div>
              <Label className="text-lg font-semibold block mb-4">Spice Level</Label>
              <RadioGroup value={spiceLevel} onValueChange={setSpiceLevel}>
                <div className="flex items-center space-x-2"><RadioGroupItem value="all" id="spice-all" /><Label htmlFor="spice-all">All</Label></div>
                <div className="flex items-center space-x-2"><RadioGroupItem value="mild" id="spice-mild" /><Label htmlFor="spice-mild">Mild</Label></div>
                <div className="flex items-center space-x-2"><RadioGroupItem value="medium" id="spice-medium" /><Label htmlFor="spice-medium">Medium</Label></div>
                <div className="flex items-center space-x-2"><RadioGroupItem value="hot" id="spice-hot" /><Label htmlFor="spice-hot">Hot</Label></div>
              </RadioGroup>
            </div>
            <div>
              <Label className="text-lg font-semibold block mb-4">Dietary Options</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="vegetarian" checked={dietary.vegetarian} onCheckedChange={() => handleDietaryChange('vegetarian')} />
                  <Label htmlFor="vegetarian">Vegetarian</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="gluten-free" checked={dietary.glutenFree} onCheckedChange={() => handleDietaryChange('glutenFree')} />
                  <Label htmlFor="gluten-free">Gluten-Free</Label>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="lg:col-span-3">
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as keyof typeof menuData)} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
              {allCategories.map(category => (
                <TabsTrigger key={category} value={category} className="capitalize py-2 text-md">{category}</TabsTrigger>
              ))}
            </TabsList>
            
            {allCategories.map(category => (
              <TabsContent key={category} value={category}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                  {(menuData[category] || []).filter(item => {
                      const spiceMatch = spiceLevel === 'all' || item.spice === spiceLevel;
                      const vegetarianMatch = !dietary.vegetarian || item.vegetarian;
                      const glutenFreeMatch = !dietary.glutenFree || item.glutenFree;
                      return spiceMatch && vegetarianMatch && glutenFreeMatch;
                    }).map(item => (
                    <Card key={item.name} className="overflow-hidden flex flex-col group transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                      <Image src={item.image} alt={item.name} width={600} height={400} className="w-full h-56 object-cover" data-ai-hint={item.aiHint} />
                      <CardHeader>
                        <CardTitle className="font-headline">{item.name}</CardTitle>
                        <CardDescription className="text-lg font-semibold text-primary">₦{item.price.toLocaleString()}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow flex items-center gap-4">
                        <div className={`flex items-center gap-1 ${item.spice === 'medium' ? 'text-orange-500' : ''} ${item.spice === 'hot' ? 'text-red-600' : ''}`}>
                          <Flame size={16} /> <span className="capitalize text-sm">{item.spice}</span>
                        </div>
                        {item.vegetarian && <div className="flex items-center gap-1 text-green-600"><Leaf size={16} /><span className="text-sm">V</span></div>}
                        {item.glutenFree && <div className="flex items-center gap-1 text-blue-600"><WheatOff size={16} /><span className="text-sm">GF</span></div>}
                      </CardContent>
                    </Card>
                  ))}
                   {filteredItems.length === 0 && <p className="text-muted-foreground md:col-span-2 text-center py-8">No dishes match your current filters.</p>}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <section id="build-meal" className="mt-24 p-8 bg-muted/50 rounded-lg">
            <h2 className="text-3xl font-bold font-headline text-center mb-2">Build Your Perfect Meal</h2>
            <p className="text-center text-muted-foreground mb-8">Create your own combo and enjoy a special price!</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Select onValueChange={value => setCombo(prev => ({...prev, main: value}))}>
                <SelectTrigger><SelectValue placeholder="Choose a Main" /></SelectTrigger>
                <SelectContent>{menuData.mains.map(item => <SelectItem key={item.name} value={item.name}>{item.name}</SelectItem>)}</SelectContent>
              </Select>
              <Select onValueChange={value => setCombo(prev => ({...prev, side: value}))}>
                <SelectTrigger><SelectValue placeholder="Choose a Side" /></SelectTrigger>
                <SelectContent>{menuData.sides.map(item => <SelectItem key={item.name} value={item.name}>{item.name}</SelectItem>)}</SelectContent>
              </Select>
              <Select onValueChange={value => setCombo(prev => ({...prev, drink: value}))}>
                <SelectTrigger><SelectValue placeholder="Choose a Drink" /></SelectTrigger>
                <SelectContent>{menuData.drinks.map(item => <SelectItem key={item.name} value={item.name}>{item.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold font-headline">
                Total Price: <span className="text-primary">₦{comboPrice.toLocaleString()}</span>
              </p>
              <Button className="mt-4" size="lg" disabled={comboPrice === 0}>Add to Order</Button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
