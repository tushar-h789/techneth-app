import rawData from '@/data/demo-data.json';
import { DashboardData, Profile, Contact } from '@/types';

/**
 * Mocks an API call to get all dashboard data.
 * In a real application, this would use fetch() or an ORM like Prisma/Supabase.
 */
export async function getDashboardData(): Promise<DashboardData> {
  // Simulate network delay for realism (optional, but good for demonstrating loading states if needed)
  // await new Promise((resolve) => setTimeout(resolve, 300));
  return rawData as DashboardData;
}

/**
 * Gets a flat list of all contacts for easy searching.
 */
export async function getAllContacts(): Promise<Contact[]> {
  const data = await getDashboardData();
  return [...data.contacts.new, ...data.contacts.favorites];
}

/**
 * Gets the detail of a specific profile by ID.
 * Returns the default active profile if not found.
 */
export async function getProfileById(id: string): Promise<Profile> {
  const data = await getDashboardData();
  const allContacts = [...data.contacts.new, ...data.contacts.favorites];
  const found = allContacts.find(c => c.id === id);
  
  if (found) {
     // A real API might fetch additional deep info here based on ID.
     // In our static data, we just return the full profile structure.
     return found as Profile;
  }
  
  return data.activeProfile as Profile;
}
