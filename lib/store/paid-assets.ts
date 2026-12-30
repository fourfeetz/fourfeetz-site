import { getStoreProductById, type StoreLanguage } from "../store.ts";
export type PaidAsset = Readonly<{ pathname: string; filename: string; locale: StoreLanguage; mimeType: "application/pdf" | "application/zip" }>;
const mappings: Record<string, Partial<Record<StoreLanguage, { env: string; filename: string; mimeType: PaidAsset["mimeType"]; enable?: string }>>> = {
  "pet-video-starter-pack": { ko: {env:"STORE_PAID_PDF_KO_BLOB_PATH",filename:"fourfeetz-ai-pet-video-starter-guide-ko.pdf",mimeType:"application/pdf"}, en:{env:"STORE_PAID_PDF_EN_BLOB_PATH",filename:"fourfeetz-ai-pet-video-starter-guide-en.pdf",mimeType:"application/pdf"} },
  "pet-creator-pack": { ko:{env:"STORE_CREATOR_PDF_KO_BLOB_PATH",filename:"fourfeetz-pet-creator-pack-ko.pdf",mimeType:"application/pdf"},en:{env:"STORE_CREATOR_PDF_EN_BLOB_PATH",filename:"fourfeetz-pet-creator-pack-en.pdf",mimeType:"application/pdf"} },
  "pet-business-content-kit": {ko:{env:"STORE_BUSINESS_ZIP_KO_BLOB_PATH",filename:"fourfeetz-pet-business-content-kit-ko.zip",mimeType:"application/zip",enable:"STORE_BUSINESS_ZIP_KO_ENABLED"},en:{env:"STORE_BUSINESS_ZIP_EN_BLOB_PATH",filename:"fourfeetz-pet-business-content-kit-en.zip",mimeType:"application/zip",enable:"STORE_BUSINESS_ZIP_EN_ENABLED"}},
  "pet-care-record-kit": {ko:{env:"STORE_CARE_ZIP_KO_BLOB_PATH",filename:"fourfeetz-pet-care-record-kit-ko.zip",mimeType:"application/zip",enable:"STORE_CARE_ZIP_KO_ENABLED"},en:{env:"STORE_CARE_ZIP_EN_BLOB_PATH",filename:"fourfeetz-pet-care-record-kit-en.zip",mimeType:"application/zip",enable:"STORE_CARE_ZIP_EN_ENABLED"}},
};
export function getPaidAsset(productId:string,locale:StoreLanguage,env:Readonly<Record<string,string|undefined>>=process.env):PaidAsset|null {
  const product=getStoreProductById(productId);
  if(product?.kind!=="digital-download"||(product.koreanOnly&&locale!=="ko"))return null;
  const config=mappings[product.slug]?.[locale]; if(!config)return null;
  // The activation flag gates sales separately; previous orders retain access to mapped files.
  const pathname=env[config.env]; if(!pathname||pathname.length>500||/^https?:\/\//i.test(pathname)||pathname.startsWith("/")||pathname.includes(".."))return null;
  if(config.mimeType==="application/zip"&&!pathname.endsWith(".zip"))return null;
  return {pathname,locale,filename:config.filename,mimeType:config.mimeType};
}
export function canSellPaidAsset(productId:string,locale:StoreLanguage,env:Readonly<Record<string,string|undefined>>=process.env):boolean {
  const product=getStoreProductById(productId);
  if(!product||!getPaidAsset(productId,locale,env))return false;
  const config=mappings[product.slug]?.[locale];
  return !config?.enable||env[config.enable]==="true";
}
