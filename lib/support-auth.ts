import {createHmac,timingSafeEqual} from "node:crypto";
import {cookies} from "next/headers";
const COOKIE="trustwalletsupport_staff";
function secret(){return process.env.SUPPORT_SESSION_SECRET||""}
export function createStaffSession(){const key=secret();if(!key)throw new Error("SUPPORT_SESSION_SECRET is not configured");const expires=Date.now()+12*60*60*1000;const payload=String(expires);const sig=createHmac("sha256",key).update(payload).digest("hex");return {value:payload+"."+sig,maxAge:12*60*60};}
export async function isStaff(){const key=secret();if(!key)return false;const jar=await cookies();const value=jar.get(COOKIE)?.value||"";const [exp,sig,...rest]=value.split(".");if(rest.length||!exp||!sig||!/^\d+$/.test(exp)||Number(exp)<Date.now())return false;const expected=createHmac("sha256",key).update(exp).digest();let actual:Buffer;try{actual=Buffer.from(sig,"hex")}catch{return false}return actual.length===expected.length&&timingSafeEqual(actual,expected);}
export const staffCookieName=COOKIE;