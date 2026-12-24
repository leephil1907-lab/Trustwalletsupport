import {NextRequest,NextResponse} from "next/server";
import {createHash,timingSafeEqual} from "node:crypto";
import {prisma} from "@/lib/prisma";
export async function GET(req:NextRequest,{params}:{params:Promise<{reference:string}>}){
 if(!process.env.DATABASE_URL)return NextResponse.json({error:"Ticket tracking is not configured."},{status:503});
 const {reference}=await params;
 const token=req.headers.get("authorization")?.replace(/^Bearer\s+/i,"")||"";
 if(!token)return NextResponse.json({error:"Access token required."},{status:401});
 const ticket=await prisma.ticket.findUnique({where:{reference},select:{reference:true,tokenHash:true,email:true,wallet:true,category:true,subject:true,status:true,createdAt:true,updatedAt:true}});
 if(!ticket)return NextResponse.json({error:"Ticket not found."},{status:404});
 const actual=Buffer.from(createHash("sha256").update(token).digest("hex"),"hex");
 const expected=Buffer.from(ticket.tokenHash,"hex");
 if(actual.length!==expected.length||!timingSafeEqual(actual,expected))return NextResponse.json({error:"Invalid ticket access token."},{status:403});
 const {tokenHash,...safe}=ticket;
 return NextResponse.json(safe,{headers:{"Cache-Control":"no-store"}});
}