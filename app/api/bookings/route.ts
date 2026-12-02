import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { getJSONFromStorage, saveJSONToStorage } from "@/lib/storage-adapter";

export const dynamic = "force-dynamic";

const BOOKINGS_PATH = path.join(process.cwd(), "data", "bookings.json");

export interface BookingRecord {
  id: string;
  propertyId: string;
  propertyTitle: string;
  regionName: string;
  typeName: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  guests: number;
  durationType: "days" | "months";
  durationCount: number;
  checkInDate: string;
  totalAmount: number;
  notes?: string;
  status?: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
}

export async function GET() {
  try {
    const bookings = await getJSONFromStorage<BookingRecord[]>("bookings", BOOKINGS_PATH, []);
    return NextResponse.json({ bookings });
  } catch {
    return NextResponse.json({ bookings: [] });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      propertyId,
      propertyTitle,
      regionName,
      typeName,
      customerName,
      customerPhone,
      customerEmail,
      guests,
      durationType,
      durationCount,
      checkInDate,
      totalAmount,
      notes,
    } = body;

    if (!propertyId || !customerName || !customerPhone || !checkInDate || !durationCount) {
      return NextResponse.json(
        { error: "Please fill in all required booking details." },
        { status: 400 }
      );
    }

    const existing = await getJSONFromStorage<BookingRecord[]>("bookings", BOOKINGS_PATH, []);

    const newBooking: BookingRecord = {
      id: `BK-${Date.now().toString(36).toUpperCase()}`,
      propertyId,
      propertyTitle: propertyTitle || "Gujarat Luxury Property",
      regionName: regionName || "Gujarat",
      typeName: typeName || "Rental",
      customerName: String(customerName).trim(),
      customerPhone: String(customerPhone).trim(),
      customerEmail: String(customerEmail || "").trim(),
      guests: Number(guests) || 2,
      durationType: durationType === "months" ? "months" : "days",
      durationCount: Number(durationCount) || 1,
      checkInDate: String(checkInDate),
      totalAmount: Number(totalAmount) || 0,
      notes: notes ? String(notes).trim() : "",
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    await saveJSONToStorage<BookingRecord[]>("bookings", BOOKINGS_PATH, [
      newBooking,
      ...existing,
    ]);

    return NextResponse.json({
      success: true,
      booking: newBooking,
      message: "Your rental booking request has been confirmed!",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to submit booking";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !["pending", "confirmed", "completed", "cancelled"].includes(status)) {
      return NextResponse.json(
        { error: "Valid booking id and status are required." },
        { status: 400 }
      );
    }

    const existing = await getJSONFromStorage<BookingRecord[]>("bookings", BOOKINGS_PATH, []);
    const updated = existing.map((b) => (b.id === id ? { ...b, status } : b));

    await saveJSONToStorage<BookingRecord[]>("bookings", BOOKINGS_PATH, updated);
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update booking";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Booking id is required." }, { status: 400 });
    }

    const existing = await getJSONFromStorage<BookingRecord[]>("bookings", BOOKINGS_PATH, []);
    const filtered = existing.filter((b) => b.id !== id);
    await saveJSONToStorage<BookingRecord[]>("bookings", BOOKINGS_PATH, filtered);

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to delete booking";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
