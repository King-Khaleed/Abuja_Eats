"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Clock, Users, Gift, Utensils, Loader2 } from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { submitReservation } from "./actions";

const reservationSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  partySize: z.string().refine(val => parseInt(val) > 0, { message: "Party size must be at least 1." }),
  date: z.date({ required_error: "A date is required." }),
  time: z.string({ required_error: "A time is required." }),
  occasion: z.string().optional(),
  notes: z.string().max(300, { message: "Notes cannot exceed 300 characters." }).optional(),
});

type ReservationFormValues = z.infer<typeof reservationSchema>;

export default function ReservationsPage() {
  const { toast } = useToast();
  const form = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      partySize: "2",
      occasion: "None",
      notes: "",
    },
  });

  async function onSubmit(data: ReservationFormValues) {
    const result = await submitReservation(data);

    if (result.success) {
      toast({
        title: "Reservation Request Sent!",
        description: "Thank you! We've received your request and will confirm via email shortly.",
      });
      form.reset({
        name: "",
        email: "",
        phone: "",
        partySize: "2",
        occasion: "None",
        notes: "",
        date: undefined,
        time: undefined,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: result.message || "There was a problem with your request. Please try again.",
      });
    }
  }

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-6">
          <h1 className="text-5xl font-bold font-headline">Book Your Table</h1>
          <p className="text-xl text-muted-foreground">
            We can't wait to host you. Fill out the form to request a reservation.
            Please note this is a request, and your booking is not confirmed until you receive a confirmation email from our team.
          </p>
          <div className="space-y-4 text-muted-foreground">
              <div className="flex items-center gap-4"><Users className="text-primary w-6 h-6" /><span>Parties of all sizes welcome.</span></div>
              <div className="flex items-center gap-4"><Gift className="text-primary w-6 h-6" /><span>Celebrating something special? Let us know!</span></div>
              <div className="flex items-center gap-4"><Utensils className="text-primary w-6 h-6" /><span>We cater to all dietary needs.</span></div>
          </div>
          <div className="relative aspect-video w-full mt-8 rounded-lg overflow-hidden shadow-lg">
             <Image src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="A beautifully set table at Abuja Eats" layout="fill" objectFit="cover" data-ai-hint="restaurant table setting" />
          </div>
        </div>
        <div className="p-8 border rounded-lg shadow-lg bg-card">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="e.g. Adaeze Okoro" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input placeholder="you@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                 <FormField control={form.control} name="phone" render={({ field }) => (
                  <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="+234 801 234 5678" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="partySize" render={({ field }) => (
                  <FormItem><FormLabel>Party Size</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select party size" /></SelectTrigger></FormControl>
                      <SelectContent>{Array.from({ length: 12 }, (_, i) => i + 1).map(size => <SelectItem key={size} value={String(size)}>{size} person{size > 1 ? 's' : ''}</SelectItem>)}</SelectContent>
                    </Select>
                  <FormMessage /></FormItem>
                )} />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <FormField control={form.control} name="date" render={({ field }) => (
                  <FormItem className="flex flex-col"><FormLabel>Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button variant={"outline"} className={cn("pl-3 text-left font-normal justify-start", !field.value && "text-muted-foreground")}>
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date(new Date().setHours(0,0,0,0)) || date > new Date(new Date().setFullYear(new Date().getFullYear() + 1))} initialFocus />
                      </PopoverContent>
                    </Popover>
                  <FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="time" render={({ field }) => (
                  <FormItem><FormLabel>Time</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl><SelectTrigger><Clock className="mr-2 h-4 w-4" /><SelectValue placeholder="Select a time" /></SelectTrigger></FormControl>
                      <SelectContent>
                        {['12:00 PM', '1:00 PM', '2:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM'].map(time => <SelectItem key={time} value={time}>{time}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  <FormMessage /></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="occasion" render={({ field }) => (
                <FormItem><FormLabel>Special Occasion (Optional)</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="None" /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="None">None</SelectItem>
                      <SelectItem value="Birthday">Birthday</SelectItem>
                      <SelectItem value="Anniversary">Anniversary</SelectItem>
                      <SelectItem value="Date Night">Date Night</SelectItem>
                      <SelectItem value="Business Meeting">Business Meeting</SelectItem>
                    </SelectContent>
                  </Select>
                <FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="notes" render={({ field }) => (
                <FormItem><FormLabel>Notes (Optional)</FormLabel><FormControl><Textarea placeholder="Any allergies, dietary restrictions, or special requests?" {...field} /></FormControl>
                <FormDescription>We'll do our best to accommodate your needs.</FormDescription><FormMessage /></FormItem>
              )} />
              <Button type="submit" size="lg" className="w-full transform transition-transform duration-300 hover:scale-105" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending Request...</> : "Request Reservation"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
