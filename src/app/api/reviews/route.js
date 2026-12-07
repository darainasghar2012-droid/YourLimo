import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  return {
    url: url.replace(/\/+$/, ""),
    key,
  };
}

function supabaseHeaders(key, extra = {}) {
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    ...extra,
  };
}

export async function GET() {
  const config = getSupabaseConfig();
  if (!config) {
    return NextResponse.json(
      { error: "Reviews are temporarily unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const response = await fetch(
      `${config.url}/rest/v1/reviews?select=id,name,rating,review,created_at&order=created_at.desc&limit=50`,
      { headers: supabaseHeaders(config.key), cache: "no-store" }
    );
    if (!response.ok) {
      console.error("Supabase review read failed:", response.status, await response.text());
      return NextResponse.json(
        { error: "Reviews are temporarily unavailable." },
        { status: 502, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(await response.json(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Review service request failed:", error);
    return NextResponse.json(
      { error: "Reviews are temporarily unavailable." },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(request) {
  const config = getSupabaseConfig();
  if (!config) {
    return NextResponse.json(
      { error: "Review publishing is not configured yet." },
      { status: 503 }
    );
  }

  let submitted;
  try {
    submitted = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid review submission." }, { status: 400 });
  }

  if (!submitted || typeof submitted !== "object" || Array.isArray(submitted)) {
    return NextResponse.json({ error: "Invalid review submission." }, { status: 400 });
  }
  if (typeof submitted.website === "string" && submitted.website.trim()) {
    return NextResponse.json({ error: "Review could not be submitted." }, { status: 400 });
  }

  const name = typeof submitted.name === "string" ? submitted.name.trim() : "";
  const review = typeof submitted.review === "string" ? submitted.review.trim() : "";
  const rating = Number(submitted.rating);

  if (name.length > 80 || review.length < 10 || review.length > 1500) {
    return NextResponse.json(
      { error: "Enter a name under 80 characters and a review between 10 and 1,500 characters." },
      { status: 400 }
    );
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Choose a rating from 1 to 5 stars." }, { status: 400 });
  }

  try {
    const response = await fetch(`${config.url}/rest/v1/reviews?select=id,name,rating,review,created_at`, {
      method: "POST",
      headers: supabaseHeaders(config.key, {
        "Content-Type": "application/json",
        Prefer: "return=representation",
      }),
      body: JSON.stringify({ name: name || "Guest", rating, review }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Supabase review write failed:", response.status, await response.text());
      return NextResponse.json(
        { error: "We couldn't publish your review. Please try again." },
        { status: 502 }
      );
    }

    const [savedReview] = await response.json();
    return NextResponse.json(savedReview, { status: 201 });
  } catch (error) {
    console.error("Review service request failed:", error);
    return NextResponse.json(
      { error: "We couldn't publish your review. Please try again." },
      { status: 502 }
    );
  }
}
