import { after } from "next/server";
import { assertSameOrigin, BlogRequestError, readJson } from "@/lib/blog/security";
import { verifyBot } from "@/lib/comments/bot";
import { validateInquiry } from "@/lib/inquiries/validation";
import { createInquiry } from "@/lib/inquiries/repository";
import { sendOwnerNotice } from "@/lib/inquiries/notify";
const headers={"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
export async function POST(request:Request){
  try{
    assertSameOrigin(request);
    const body=await readJson(request,16_000);
    const input=validateInquiry(body);
    const ip=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()??"unknown";
    await verifyBot(body.botToken,ip);
    const saved=await createInquiry(input,`${ip}:${request.headers.get("user-agent")??""}`);
    after(()=>sendOwnerNotice("inquiry",saved.id).catch(()=>undefined));
    return Response.json({ok:true,reference:saved.reference},{status:201,headers});
  }catch(e){
    const known=e instanceof BlogRequestError;
    const code=known&&["INVALID_INPUT","BOT_CHECK_FAILED","INQUIRY_RATE_LIMIT","CROSS_SITE_REQUEST","REQUEST_TOO_LARGE","UNSUPPORTED_MEDIA_TYPE","INVALID_JSON"].includes(e.code)?e.code:"INQUIRY_UNAVAILABLE";
    const status=code==="INQUIRY_UNAVAILABLE"?503:known?e.status:503;
    return Response.json({error:code},{status,headers});
  }
}
