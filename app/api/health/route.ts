import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
export const dynamic="force-dynamic";
export async function GET(){
 if(!process.env.DATABASE_URL)return NextResponse.json({status:"not_ready",database:"not_configured"},{status:503});
 try{await prisma.$queryRaw`SELECT 1`;return NextResponse.json({status:"ok",database:"connected"});}
 catch{return NextResponse.json({status:"not_ready",database:"unavailable"},{status:503});}
}