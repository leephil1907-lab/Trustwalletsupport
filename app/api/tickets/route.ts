import {NextRequest,NextResponse} from "next/server";
import {createHash,randomBytes} from "node:crypto";
import {z} from "zod";
import {prisma} from "@/lib/prisma";
const schema=z.object({
 wallet:z.string().min(2).max(60),
 category:z.string().min(3).max(80),
 email:z.email().max(254),
 subject:z.string().min(5).max(120),
 description:z.string().min(20).max(5000),
 transactionHash:z.string().regex(/^[A-Za-z0-9_-]{20,180}$/).optional()
});
export async function POST(req:NextRequest){
 if(!process.env.DATABASE_URL)return NextResponse.json({error:"Ticket service is not configured yet. Use the official wallet help link while setup is completed."},{status:503});
 try{
  const parsed=schema.safeParse(await req.json());
  if(!parsed.success)return NextResponse.json({error:"Check the form fields and try again."},{status:400});
  const ip=req.headers.get("x-real-ip")||req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()||"unknown";
  const minute=Math.floor(Date.now()/60000);
  const key=createHash("sha256").update(ip+":"+minute).digest("hex");
  const limit=await prisma.apiRateLimit.upsert({where:{key},create:{key,count:1,windowStartedAt:new Date()},update:{count:{increment:1}}});
  if(limit.count>6)return NextResponse.json({error:"Too many requests. Wait a minute and try again."},{status:429});
  const b=parsed.data;
  const secret=[b.wallet,b.category,b.subject,b.description].join(" ").toLowerCase();
  if(/(seed phrase|recovery phrase|private key|password|one.?time code)/i.test(secret))
   return NextResponse.json({error:"Remove wallet secrets or passwords. Support never needs them."},{status:400});
  const token=randomBytes(32).toString("base64url");
  const reference="WC-"+randomBytes(5).toString("hex").toUpperCase();
  const tokenHash=createHash("sha256").update(token).digest("hex");
  await prisma.ticket.create({data:{reference,tokenHash,email:b.email.toLowerCase(),wallet:b.wallet,category:b.category,subject:b.subject,description:b.description+(b.transactionHash?"\n\nPublic transaction hash: "+b.transactionHash:"")}});
  return NextResponse.json({reference,accessToken:token},{status:201});
 }catch(e){console.error("ticket_create_failed",e);return NextResponse.json({error:"We could not save your request. Please try again shortly."},{status:500});}
}