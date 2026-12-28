import { createClient } from "./supabase/server";
import { localizeMedium } from "./medium";

export type PublicWork={slug:string;title:string;titleRu:string;titleEn:string;titleSk:string;year:string;medium:string;size:string;widthCm?:number;heightCm?:number;depthCm?:number;description:string;descriptionRu:string;descriptionEn:string;descriptionSk:string;price:number;currency:string;status:string;available:boolean;sold:boolean;imageUrl?:string;thumbnailUrl?:string;images:string[];thumbnailImages:string[];imageAlts:{en:string[];ru:string[];sk:string[]};id?:string;etsyListingUrl?:string|null;sasheListingUrl?:string|null};

export const fallbackWorks:PublicWork[]=[];

const RU_TITLES: Record<string,string> = {
  "storm-light": "Грозовой свет",
  "pink-anthuriums": "Розовые антуриумы",
  "anthuriums": "Розовые антуриумы",
  "mountain-road": "Горная дорога",
  "road-in-the-fog": "Горная дорога",
  "coastal-sunset": "Закат на побережье",
  "mallorca": "Закат на побережье",
  "meadow": "Луг",
  "evening": "Вечер",
  "sunset": "Закат в деревне",
  "sunset-in-the-village": "Закат в деревне",
  "fog": "Туман",
  "tuman": "Туман",
  "nice": "Ницца",
  "angel": "Ангел",
  "rain": "Дождь в городе",
  "rain-in-the-city": "Дождь в городе",
  "road": "Дорога",
};

const SASHE_LISTINGS: Record<string,string> = {
  "meadow": "https://www.sashe.sk/petitsot/detail/originalny-olejomalovany-obraz-meadow-horska-luka-s-ovcami",
  "sunset": "https://www.sashe.sk/petitsot/detail/originalny-olejomalovany-obraz-sunset-in-the-village-zapad-slnka-na-dedine",
  "sunset-in-the-village": "https://www.sashe.sk/petitsot/detail/originalny-olejomalovany-obraz-sunset-in-the-village-zapad-slnka-na-dedine",
  "evening": "https://www.sashe.sk/petitsot/detail/originalny-olejomalovany-obraz-evening-vecerna-krajina",
  "nice": "https://www.sashe.sk/petitsot/detail/originalny-olejomalovany-obraz-nice-pohlad-na-more",
  "angel": "https://www.sashe.sk/petitsot/detail/originalny-olejomalovany-obraz-angel-padly-anjel",
  "road": "https://www.sashe.sk/petitsot/detail/originalny-olejomalovany-obraz-road-krajinny-motiv",
  "fog": "https://www.sashe.sk/petitsot/detail/originalny-olejomalovany-obraz-fog-krajina-v-hmle",
  "rain-in-the-city": "https://www.sashe.sk/petitsot/detail/originalny-olejomalovany-obraz-rain-in-the-city-mestsky-motiv",
  "rain": "https://www.sashe.sk/petitsot/detail/originalny-olejomalovany-obraz-rain-in-the-city-mestsky-motiv",
};

function mapWork(w:any,supabase:any,extraImages:string[]=[],extraThumbnails:string[]=[],extraAlts:any[]=[]):PublicWork{
 const size=[w.width_cm,w.height_cm,w.depth_cm].filter((x:any)=>x!=null&&x!=="").join(" × ");
 const imageUrl=(w.web_image_path||w.image_path)?supabase.storage.from("petit-sot-artworks").getPublicUrl(w.web_image_path||w.image_path).data.publicUrl:undefined;
 const thumbnailUrl=(w.thumbnail_path||w.web_image_path||w.image_path)?supabase.storage.from("petit-sot-artworks").getPublicUrl(w.thumbnail_path||w.web_image_path||w.image_path).data.publicUrl:undefined;
 const slug=String(w.slug||"").toLowerCase().replace(/_/g,"-");
 const sasheListingUrl=SASHE_LISTINGS[slug] || SASHE_LISTINGS[slug.replace(/_/g,"-")] || null;
 const titleEn=String(w.title_en||w.title||"").trim().replaceAll("Olya Trikhleb","Olga Trikhleb").replaceAll("Olga Trihleb","Olga Trikhleb");
 const titleSk=String(w.title_sk||"").trim()||titleEn;
 const titleRuRaw=String(w.title_ru||"").trim();
 // Some rows carry the English SEO title in title_ru; a Russian title
 // without any Cyrillic is not a translation, so prefer the dictionary.
 const titleRu=(titleRuRaw&&/[Ѐ-ӿ]/.test(titleRuRaw)?titleRuRaw:"")||RU_TITLES[slug]||titleRuRaw||String(w.title||"");
 const shortTitle=(value:string)=>value.trim().replace(/\s*\\|\s*PETIT\.SOT\s*$/i,"").replace(/\s+[—–-]\s+(?:Original|картина|акриловая|оригинальная|originálny|originálne).*$/i,"").trim();
 const shortEn=shortTitle(titleEn), shortRu=shortTitle(titleRu), shortSk=shortTitle(titleSk);
 const year=String(w.year??"—");
 const imageAlts={
  en:[`${shortEn}, ${localizeMedium(w.medium,"en")}, ${year}, by Olga Trikhleb`,...extraAlts.map((item:any,index:number)=>String(item.alt_en||"").trim()||`${shortEn} — photo ${index+2}`)],
  ru:[`${shortRu}, ${localizeMedium(w.medium,"ru")}, ${year}, автор Ольга Трихлеб`,...extraAlts.map((item:any,index:number)=>String(item.alt_ru||"").trim()||`${shortRu} — фото ${index+2}`)],
  sk:[`${shortSk}, ${localizeMedium(w.medium,"sk")}, ${year}, autorka Olga Trikhleb`,...extraAlts.map((item:any,index:number)=>String(item.alt_sk||"").trim()||`${shortSk} — fotografia ${index+2}`)]
 };
 const descriptionEn=String(w.description_en||w.ai_description||w.description||"").replaceAll("Olya Trikhleb","Olga Trikhleb").replaceAll("Olga Trihleb","Olga Trikhleb");
 const descriptionSk=String(w.description_sk||"").trim();
 return {id:w.id,slug,title:w.title,titleRu,titleEn,titleSk,year,medium:w.medium||"—",size:size?size+" cm":"—",widthCm:w.width_cm!=null?Number(w.width_cm):undefined,heightCm:w.height_cm!=null?Number(w.height_cm):undefined,depthCm:w.depth_cm!=null?Number(w.depth_cm):undefined,description:w.description||w.ai_description||"",descriptionRu:String(w.description_ru||"").trim()||w.description||"",descriptionEn,descriptionSk,price:Number(w.price_eur||0),currency:"EUR",status:String(w.status||"archived"),available:w.status==="available",sold:w.status==="sold",imageUrl,thumbnailUrl,images:imageUrl?[imageUrl,...extraImages]:extraImages,thumbnailImages:thumbnailUrl?[thumbnailUrl,...(extraThumbnails.length?extraThumbnails:extraImages)]:extraThumbnails,imageAlts,etsyListingUrl:w.etsy_listing_url||null,sasheListingUrl};
}

export async function getWorks():Promise<PublicWork[]>{
 if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)return fallbackWorks;
 try{
   const supabase=await createClient();
   const {data,error}=await supabase.from("petit_sot_artworks").select("*").in("status",["available","sold","archived"]).order("created_at",{ascending:false});
   if(error)return fallbackWorks;
   if(!data||data.length===0)return [];
   const ids=data.map((w:any)=>w.id);
   const {data:gallery}=await supabase.from("petit_sot_artwork_images").select("*").in("artwork_id",ids).order("sort_order",{ascending:true});
   const byArtwork=new Map<string,string[]>();
   const thumbnailsByArtwork=new Map<string,string[]>();
   const altsByArtwork=new Map<string,any[]>();
   for(const item of gallery||[]){
    const url=supabase.storage.from("petit-sot-artworks").getPublicUrl(item.web_image_path||item.image_path).data.publicUrl;
    const thumb=supabase.storage.from("petit-sot-artworks").getPublicUrl(item.thumbnail_path||item.web_image_path||item.image_path).data.publicUrl;
    const list=byArtwork.get(item.artwork_id)||[]; list.push(url); byArtwork.set(item.artwork_id,list);
    const thumbList=thumbnailsByArtwork.get(item.artwork_id)||[]; thumbList.push(thumb); thumbnailsByArtwork.set(item.artwork_id,thumbList);
    const altList=altsByArtwork.get(item.artwork_id)||[]; altList.push(item); altsByArtwork.set(item.artwork_id,altList);
   }
   const works=data.map(w=>mapWork(w,supabase,byArtwork.get(w.id)||[],thumbnailsByArtwork.get(w.id)||[],altsByArtwork.get(w.id)||[]));
   // Available works first, then sold, then archive. Array.sort is stable,
   // so the created_at order is preserved within each group.
   const rank=(w:PublicWork)=>w.available?0:w.sold?1:2;
   return works.sort((a,b)=>rank(a)-rank(b));
 }catch{return fallbackWorks;}
}

export async function getWork(slug:string){
 const works=await getWorks();
 const normalized=slug.toLowerCase().replace(/_/g,"-");
 return works.find(w=>w.slug.toLowerCase().replace(/_/g,"-")===normalized)||null;
}


export function formatWorkSize(work: Pick<PublicWork, "widthCm" | "heightCm" | "depthCm" | "size">, locale: string): string {
  const unit = locale === "ru" ? "см" : "cm";
  const num = (value: number) => {
    const text = Number.isInteger(value) ? String(value) : String(value);
    return locale === "ru" || locale === "sk" ? text.replace(".", ",") : text;
  };
  const parts = [work.widthCm, work.heightCm, work.depthCm].filter((value): value is number => value != null && value > 0);
  if (parts.length >= 2) return parts.map(num).join(" × ") + " " + unit;
  return work.size && work.size !== "—" ? work.size.replace(/\bcm\b/, unit) : "";
}

export { localizeMedium };
