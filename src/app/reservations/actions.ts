"use server";

import { z } from "zod";

const reservationSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  phone: z.string(),
  partySize: z.string(),
  date: z.date(),
  time: z.string(),
  occasion: z.string().optional(),
  notes: z.string().optional(),
});

export async function submitReservation(data: z.infer<typeof reservationSchema>) {
  const parsedData = reservationSchema.safeParse(data);

  if (!parsedData.success) {
    return { success: false, message: "Invalid data provided." };
  }

  // In a real application, you would use a service like Resend, SendGrid, or Nodemailer
  // to send an email to the restaurant.
  // For this example, we will just simulate a success response.
  console.log("New reservation request received:");
  console.log(parsedData.data);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Simulate a potential failure
  // if (Math.random() > 0.8) {
  //   return { success: false, message: "Failed to connect to email server." };
  // }
  
  return { success: true };
}
