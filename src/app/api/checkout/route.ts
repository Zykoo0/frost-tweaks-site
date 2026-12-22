import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";
import { products } from "@/lib/products";

// Checkout stays disabled until real Stripe Price IDs and adult/business payment setup exist.
export async function POST() {
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user)return NextResponse.json({error:"Sign in required."},{status:401});
  const product=products.find(p=>p.slug==="frost-tweaks-pro");
  if(!product)return NextResponse.json({error:"Product not found."},{status:404});
  return NextResponse.json({error:"Payments are not enabled yet. Configure a verified Stripe Price ID, webhook and business/payment account before enabling checkout."},{status:501});
}