"use server";

import { z } from "zod";
import { findUser, addVisitLog, getUsers, toggleUserBlock, getVisitLogs, addUser } from "@/lib/data";
import type { VisitPurpose } from "./types";
import { redirect } from "next/navigation";
import { adminTrendInsights } from "@/ai/flows/admin-trend-insights";
import { format, eachDayOfInterval, startOfHour } from "date-fns";

// --- Visitor Actions ---
const LoginSchema = z.union([
  z.object({ 
    type: z.literal("id"), 
    value: z.string().min(1, "ID is required"),
    password: z.string().min(1, "Password is required"),
  }),
  z.object({ 
    type: z.literal("email"), 
    value: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
  }),
]);

export async function loginVisitor(prevState: any, formData: FormData) {
  const validatedFields = LoginSchema.safeParse({
    type: formData.get("type"),
    value: formData.get("value"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    const firstError = validatedFields.error.errors[0].message;
    return { error: firstError ?? "Invalid input. Please check all fields." };
  }

  const { type, value, password } = validatedFields.data;
  const user = await findUser(type === "id" ? value : undefined, type === "email" ? value : undefined);

  if (!user || user.password !== password) {
    return { error: "Invalid credentials." };
  }

  if (user.isBlocked) {
    return { error: "Access denied. Please see the librarian.", blocked: true };
  }

  return { data: user };
}

export async function logVisit(userId: string, purpose: VisitPurpose) {
  try {
    const newLog = await addVisitLog(userId, purpose);
    return { data: newLog };
  } catch (error) {
    return { error: "Failed to log visit." };
  }
}

const RegisterSchema = z.object({
  id: z.string().min(1, "ID is required"),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  college: z.string().min(1, "College/Office is required"),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export async function registerVisitor(prevState: any, formData: FormData) {
  const validatedFields = RegisterSchema.safeParse({
    id: formData.get("id"),
    name: formData.get("name"),
    email: formData.get("email"),
    college: formData.get("college"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    const firstError = validatedFields.error.errors[0].message;
    return { error: firstError ?? "Invalid input. Please check all fields." };
  }

  try {
    const newUser = await addUser(validatedFields.data);
    return { data: newUser };
  } catch (error) {
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: "An unknown error occurred during registration." };
  }
}


// --- Admin Actions ---
const AdminLoginSchema = z.object({
  password: z.string(),
});

export async function authenticateAdmin(prevState: any, formData: FormData) {
  const validatedFields = AdminLoginSchema.safeParse({
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return { error: "Invalid input." };
  }

  // In a real app, you'd use a more secure method like next-auth.
  // For this demo, we'll use a simple hardcoded password.
  if (validatedFields.data.password !== "password123") {
    return { error: "Incorrect password." };
  }

  redirect("/admin/dashboard");
}


export async function adminToggleUserBlock(userId: string) {
    try {
        const user = await toggleUserBlock(userId);
        return { data: user };
    } catch(e) {
        const error = e as Error;
        return { error: error.message };
    }
}

export async function getAdminData() {
    const [users, visits] = await Promise.all([getUsers(), getVisitLogs()]);
    return { users, visits };
}

export async function getAITrendInsights(startDate: Date, endDate: Date) {
  const logs = await getVisitLogs();

  const filteredLogs = logs.filter(log => log.timestamp >= startDate && log.timestamp <= endDate);

  // Process data for AI
  const dailyVisitorCounts: { [key: string]: number } = {};
  const dates = eachDayOfInterval({ start: startDate, end: endDate });
  dates.forEach(date => {
    dailyVisitorCounts[format(date, 'yyyy-MM-dd')] = 0;
  });
  filteredLogs.forEach(log => {
    const dateStr = format(log.timestamp, 'yyyy-MM-dd');
    if(dailyVisitorCounts[dateStr] !== undefined) {
      dailyVisitorCounts[dateStr]++;
    }
  });

  const hourlyVisitCounts: { [key: string]: number } = {};
  for (let i=8; i < 20; i++) { // Assuming library hours 8 AM to 8 PM
    const hourKey = `${String(i).padStart(2, '0')}:00-${String(i+1).padStart(2, '0')}:00`;
    hourlyVisitCounts[hourKey] = 0;
  }
  filteredLogs.forEach(log => {
      const hour = log.timestamp.getHours();
      if(hour >= 8 && hour < 20) {
        const hourKey = `${String(hour).padStart(2, '0')}:00-${String(hour+1).padStart(2, '0')}:00`;
        hourlyVisitCounts[hourKey]++;
      }
  });


  const purposeCounts: { [key: string]: number } = {};
  filteredLogs.forEach(log => {
    purposeCounts[log.purpose] = (purposeCounts[log.purpose] || 0) + 1;
  });

  const input = {
    customDateRange: `from ${format(startDate, 'yyyy-MM-dd')} to ${format(endDate, 'yyyy-MM-dd')}`,
    dailyVisitorCounts: Object.entries(dailyVisitorCounts).map(([date, count]) => ({ date, count })),
    hourlyVisitCounts: Object.entries(hourlyVisitCounts).map(([hour, count]) => ({ hour, count })),
    purposeCounts: Object.entries(purposeCounts).map(([purpose, count]) => ({ purpose, count })),
  };

  try {
    const result = await adminTrendInsights(input);
    return { data: result.summary };
  } catch (error) {
    console.error("AI insight generation failed:", error);
    return { error: "Could not generate AI insights at this time." };
  }
}
