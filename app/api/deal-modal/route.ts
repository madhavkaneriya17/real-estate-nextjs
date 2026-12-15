import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { getJSONFromStorage, saveJSONToStorage } from "@/lib/storage-adapter";

export const dynamic = "force-dynamic";

const DEAL_MODAL_PATH = path.join(process.cwd(), "data", "deal-modal.json");

export interface DealModalConfig {
  active: boolean;
  hotelName: string;
  discountText: string;
  image: string;
  endsAt: string;
  ctaLink: string;
}

const DEFAULT_DEAL_MODAL: DealModalConfig = {
  active: true,
  hotelName: "Saurashtra Horizon Pool Villa",
  discountText: "25% OFF • Weekend Deal",
  image: "/assets/gujarat/saurashtra-diu-pool.jpg",
  endsAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
  ctaLink: "/explore/coastal-haven/swimming-pool",
};

export async function GET() {
  try {
    const config = await getJSONFromStorage<DealModalConfig>(
      "deal-modal",
      DEAL_MODAL_PATH,
      DEFAULT_DEAL_MODAL
    );
    return NextResponse.json(config);
  } catch {
    return NextResponse.json(DEFAULT_DEAL_MODAL);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const updated: DealModalConfig = {
      active: Boolean(body.active),
      hotelName: String(body.hotelName || DEFAULT_DEAL_MODAL.hotelName).trim(),
      discountText: String(body.discountText || DEFAULT_DEAL_MODAL.discountText).trim(),
      image: String(body.image || DEFAULT_DEAL_MODAL.image).trim(),
      endsAt: String(body.endsAt || DEFAULT_DEAL_MODAL.endsAt),
      ctaLink: String(body.ctaLink || DEFAULT_DEAL_MODAL.ctaLink).trim(),
    };
    await saveJSONToStorage<DealModalConfig>("deal-modal", DEAL_MODAL_PATH, updated);
    return NextResponse.json({ success: true, config: updated });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to save deal modal";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
