import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const { email } = await request.json();

  if (!email || typeof email !== "string") {
    return NextResponse.json(
      { error: "Email invalide." },
      { status: 400 }
    );
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json(
      { error: "Configuration Supabase manquante." },
      { status: 500 }
    );
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("waitlist").insert({ email });

  if (error && error.code !== "23505") {
    return NextResponse.json(
      { error: "Impossible d'ajouter à la liste." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
