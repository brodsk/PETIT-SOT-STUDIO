import {NextResponse} from "next/server";
import {randomUUID} from "node:crypto";
import {createAdminClient} from "../../../../lib/supabase/admin";
import {checkRateLimit, clientIp} from "../../../../lib/rate-limit";
export const runtime="nodejs";
function validEmail(v:string){return v.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);}
async function verify(token:string,ip:string){const secret=process.env.TURNSTILE_SECRET_KEY,site=process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;if(!secret&&!site)return{ok:true,configured:false};if(!secret||!site||!token)return{ok:false,configured:true};const body=new URLSearchParams({secret,response:token});if(ip!=="unknown")body.set("remoteip",ip);const r=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body,cache:"no-store"});if(!r.ok)return{ok:false,configured:true};const d=await r.json();return{ok:d.success===true&&["petitsot.com","www.petitsot.com"].includes(String(d.hostname||"")),configured:true};}
const COMMISSION_PRICE_POINTS=[{area:12*24,price:180},{area:30*40,price:350},{area:40*50,price:500},{area:50*70,price:750},{area:60*80,price:1000},{area:100*120,price:2200}];
function estimateCommissionPrice(w:number,h:number){const area=w*h;if(!Number.isFinite(area)||area<=0)return Number.NaN;const points=COMMISSION_PRICE_POINTS;if(area<=points[0].area)return points[0].price;for(let i=1;i<points.length;i++){const previous=points[i-1],next=points[i];if(area<=next.area){const ratio=(area-previous.area)/(next.area-previous.area);return Math.ceil((previous.price+(next.price-previous.price)*ratio)/10)*10;}}const previous=points[points.length-2],last=points[points.length-1],slope=(last.price-previous.price)/(last.area-previous.area);return Math.ceil((last.price+(area-last.area)*slope)/10)*10;}
function calculate(w:number,h:number){const area=w*h;const price=estimateCommissionPrice(w,h);const days=Math.round(28+(area/1000)*3);return{price,daysMin:days,daysMax:days+7};}
async function notify(reference:string,name:string,email:string,country:string,description:string,style:string,palette:string,width:number,height:number,price:number,hasImage:boolean,locale:"ru"|"en"){
 const ru=locale==="ru",telegram=process.env.TELEGRAM_BOT_TOKEN,ids=[process.env.TELEGRAM_CHAT_ID,...String(process.env.TELEGRAM_ADDITIONAL_CHAT_IDS||"").split(",")].map(x=>String(x||"").trim()).filter((x,i,a)=>x&&a.indexOf(x)===i),key=process.env.RESEND_API_KEY,from=process.env.CONTACT_FROM_EMAIL;
 const message=(ru?[
  "✦ PETIT.SOT STUDIO","НОВАЯ ЗАЯВКА НА КАРТИНУ","━━━━━━━━━━━━━━━━━━","Номер заказа: "+reference,"","КЛИЕНТ","Имя: "+name,"Email: "+email,"Страна: "+(country||"—"),"","КАРТИНА","Размер холста: "+width+" × "+height+" см","Направление: "+(style||"—"),"Предпочтительные цвета: "+(palette||"—"),"Референс: "+(hasImage?"Прикреплён — открыть в админке":"Не прикреплён"),"Предварительная стоимость: €"+price,"","ОПИСАНИЕ",description,"━━━━━━━━━━━━━━━━━━"
 ]:[
  "✦ PETIT.SOT STUDIO","NEW COMMISSION REQUEST","━━━━━━━━━━━━━━━━━━","Reference: "+reference,"","CLIENT","Name: "+name,"Email: "+email,"Country: "+(country||"—"),"","ARTWORK","Canvas: "+width+" × "+height+" cm","Art direction: "+(style||"—"),"Preferred colours: "+(palette||"—"),"Reference photo: "+(hasImage?"Attached — view in admin":"Not attached"),"Preliminary estimate: €"+price,"","DESCRIPTION",description,"━━━━━━━━━━━━━━━━━━"
 ]).join("\n");
 const jobs:Promise<unknown>[]=[];
 if(telegram&&ids.length)for(const id of ids)jobs.push(fetch("https://api.telegram.org/bot"+telegram+"/sendMessage",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:id,text:message}),cache:"no-store"}));
 if(key&&from)jobs.push(fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({from,to:["manager@petitsot.com"],reply_to:email,subject:(ru?"Новая заявка на картину":"New custom painting request")+" — "+reference,text:message}),cache:"no-store"}));
 await Promise.allSettled(jobs);
}
export async function POST(request:Request){let uploadedPath:string|null=null;try{
 const ip=clientIp(request);
 // 5 commission requests per hour per IP: this endpoint accepts an 8 MB
 // upload and triggers notifications (process-local; see lib/rate-limit).
 if(!checkRateLimit(`commission-quote:${ip}`,5,60*60*1000))return NextResponse.json({error:"Too many requests. Please try again later."},{status:429});
 const form=await request.formData(),body=(key:string)=>String(form.get(key)||"");
 if(body("website").trim())return NextResponse.json({ok:true,hidden:true});
 const captcha=await verify(body("turnstileToken"),ip);
 if(!captcha.configured&&process.env.NODE_ENV==="production"){console.error("Commission form CAPTCHA is not configured in production; add TURNSTILE_SECRET_KEY and NEXT_PUBLIC_TURNSTILE_SITE_KEY in Vercel.");return NextResponse.json({error:"Security check is temporarily unavailable. Please email manager@petitsot.com."},{status:503});}
 if(!captcha.ok)return NextResponse.json({error:"Please complete the security check."},{status:400});
 const customerLocale=body("locale")==="ru"?"ru":"en",name=body("name").trim().slice(0,80),email=body("email").trim().toLowerCase(),country=body("country").trim().slice(0,80),description=body("description").trim(),palette=body("palette").trim().slice(0,180),width=Number(body("width")),height=Number(body("height")),style=body("style").trim().slice(0,100),image=form.get("referenceImage");
 if(!name||!validEmail(email)||description.length<20||description.length>1800||!Number.isFinite(width)||!Number.isFinite(height)||![[12,24],[30,40],[40,50],[50,70],[60,80],[100,120]].some(([w,h])=>width===w&&height===h))return NextResponse.json({error:"Please check your details, description and canvas dimensions."},{status:400});
 if(image!==null&&!(image instanceof File))return NextResponse.json({error:"Invalid reference image."},{status:400});
 if(image instanceof File&&(image.size>8*1024*1024||!["image/jpeg","image/png","image/webp"].includes(image.type)))return NextResponse.json({error:"Reference images must be JPG, PNG or WebP and no larger than 8 MB."},{status:400});
 const quote=calculate(width,height),reference="PS-C-"+new Date().getFullYear()+"-"+randomUUID().replace(/-/g,"").slice(0,12).toUpperCase(),db=createAdminClient();
 if(image instanceof File){const bytes=Buffer.from(await image.arrayBuffer()),isJpeg=bytes.length>=3&&bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff,isPng=bytes.length>=8&&bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),isWebp=bytes.length>=12&&bytes.toString("ascii",0,4)==="RIFF"&&bytes.toString("ascii",8,12)==="WEBP";if(!(image.type==="image/jpeg"&&isJpeg)&&!(image.type==="image/png"&&isPng)&&!(image.type==="image/webp"&&isWebp))return NextResponse.json({error:"The uploaded file is not a valid JPG, PNG or WebP image."},{status:400});const ext=image.type==="image/jpeg"?"jpg":image.type==="image/png"?"png":"webp";uploadedPath=new Date().getFullYear()+"/"+reference+"/"+randomUUID()+"."+ext;const {error:uploadError}=await db.storage.from("commission-references").upload(uploadedPath,bytes,{contentType:image.type,upsert:false});if(uploadError)throw uploadError;}
 const {data:row,error}=await db.from("petit_sot_commissions").insert({reference_code:reference,status:"new",customer_name:name,customer_email:email,customer_country:country||null,customer_locale:customerLocale,description,requested_style:style||"Olga Trikhleb oil painting",palette:palette||null,complexity:"medium",width_cm:width,height_cm:height,medium:"Oil on canvas",reference_image_path:uploadedPath,preview_image_path:null,estimated_price_eur:quote.price,estimated_days_min:quote.daysMin,estimated_days_max:quote.daysMax}).select("id,reference_code,width_cm,height_cm,estimated_price_eur,estimated_days_min,estimated_days_max").single();
 if(error)throw error;
 await notify(reference,name,email,country,description,style,palette,width,height,quote.price,Boolean(uploadedPath),customerLocale);
 return NextResponse.json({ok:true,commission:row});
 }catch(e:any){if(uploadedPath){try{const db=createAdminClient();await db.storage.from("commission-references").remove([uploadedPath]);}catch{}}console.error("Commission request failed",e);return NextResponse.json({error:"Could not submit your commission request."},{status:500});}}
