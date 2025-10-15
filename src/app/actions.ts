"use server";

import { z } from "zod";

const bookRoomSchema = z.object({
  roomId: z.string(),
  startDate: z.date(),
  endDate: z.date(),
  totalPrice: z.number(),
});

export async function bookRoom(data: z.infer<typeof bookRoomSchema>) {
  const validatedFields = bookRoomSchema.safeParse(data);

  if (!validatedFields.success) {
    return { success: false, message: "Invalid data provided." };
  }

  console.log("Booking successful:", validatedFields.data);
  // In a real app, you would save this to a database
  
  // Simulate network delay
  await new Promise(res => setTimeout(res, 1000));

  return { success: true, message: "Room booked successfully!" };
}


const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1), // Basic check for presence
});

export async function login(data: z.infer<typeof loginSchema>) {
    const validatedFields = loginSchema.safeParse(data);

    if (!validatedFields.success) {
        return { success: false, message: "Invalid credentials." };
    }

    console.log("Login attempt:", validatedFields.data.email);
    // Real app: find user, check password hash, create session
    await new Promise(res => setTimeout(res, 1000));

    return { success: true, message: "Logged in successfully!" };
}

const registerSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
});

export async function register(data: z.infer<typeof registerSchema>) {
    const validatedFields = registerSchema.safeParse(data);

    if (!validatedFields.success) {
        return { success: false, message: "Invalid registration details." };
    }

    console.log("Registering new user:", validatedFields.data.email);
    // Real app: check if user exists, hash password, create user
    await new Promise(res => setTimeout(res, 1000));
    
    return { success: true, message: "Registration successful!" };
}
