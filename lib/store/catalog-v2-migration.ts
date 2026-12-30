export const CATALOG_V2_MARKER = "20261229_004";
const previousMarker = "20261027_003";
export const catalogV2Rows = [
  {id:"3f1ff879-9a8b-4d61-a78a-e47f2c330004", slug:"pet-business-content-kit", price:39000, currency:"KRW", status:"coming-soon"},
  {id:"3f1ff879-9a8b-4d61-a78a-e47f2c330005", slug:"pet-care-record-kit", price:9900, currency:"KRW", status:"coming-soon"},
] as const;

type Row = Record<string, unknown>;
type Query = (sql: string, params?: unknown[]) => Promise<readonly Row[]>;
export function migrationTarget(env: Readonly<Record<string,string|undefined>>): "production"|"preview"|null {
  if(env.STORE_CATALOG_V2_MIGRATION_ENABLED!=="true")return null;
  if(env.VERCEL!=="1")throw new Error("CATALOG_V2_VERCEL_ENV_MISSING");
  if(env.VERCEL_ENV!=="production"&&env.VERCEL_ENV!=="preview")throw new Error("CATALOG_V2_VERCEL_TARGET_INVALID");
  if(env.STORE_CATALOG_V2_MIGRATION_TARGET!==env.VERCEL_ENV)throw new Error("CATALOG_V2_MIGRATION_TARGET_MISMATCH");
  return env.VERCEL_ENV;
}

function assertRows(rows:readonly Row[], exact:boolean) {
  if(rows.length>catalogV2Rows.length||(exact&&rows.length!==catalogV2Rows.length))throw new Error("CATALOG_V2_PRODUCT_MISMATCH");
  const seen=new Set<string>();
  for(const row of rows){
    const expected=catalogV2Rows.find(r=>r.id===row.id&&r.slug===row.slug);
    if(!expected||seen.has(expected.id)||Number(row.price)!==expected.price||row.currency!==expected.currency||row.status!==expected.status)throw new Error("CATALOG_V2_PRODUCT_MISMATCH");
    seen.add(expected.id);
  }
}

export async function migrateCatalogV2(query:Query) {
  const ids=catalogV2Rows.map(row=>row.id),slugs=catalogV2Rows.map(row=>row.slug);
  const select="SELECT id::text, slug, price, currency, status FROM products WHERE id = ANY($1::uuid[]) OR slug = ANY($2::text[]) ORDER BY id FOR UPDATE";
  await query("BEGIN ISOLATION LEVEL SERIALIZABLE");
  try {
    const previous=await query("SELECT version FROM store_schema_migrations WHERE version = $1", [previousMarker]);
    if(previous.length!==1||previous[0]?.version!==previousMarker)throw new Error("CATALOG_V2_PRIOR_MIGRATION_MISSING");
    const marker=await query("SELECT version FROM store_schema_migrations WHERE version = $1", [CATALOG_V2_MARKER]);
    assertRows(await query(select,[ids,slugs]), marker.length===1);
    for(const row of catalogV2Rows)await query("INSERT INTO products (id, slug, price, currency, status) VALUES ($1, $2, $3, $4, $5) ON CONFLICT DO NOTHING",[row.id,row.slug,row.price,row.currency,row.status]);
    assertRows(await query(select,[ids,slugs]),true);
    await query("INSERT INTO store_schema_migrations (version) VALUES ($1) ON CONFLICT (version) DO NOTHING",[CATALOG_V2_MARKER]);
    const confirmed=await query("SELECT version FROM store_schema_migrations WHERE version = $1",[CATALOG_V2_MARKER]);
    if(confirmed.length!==1||confirmed[0]?.version!==CATALOG_V2_MARKER)throw new Error("CATALOG_V2_MARKER_MISSING");
    await query("COMMIT");
  }catch(error){
    await query("ROLLBACK").catch(()=>undefined);
    throw error;
  }
}

// Only explicitly allowlisted tokens are printable. Never emit provider messages,
// detail, stack, URL, hostname, query text, env values or arbitrary error codes.
const safeInternalErrors = new Set([
  "CATALOG_V2_VERCEL_ENV_MISSING", "CATALOG_V2_VERCEL_TARGET_INVALID",
  "CATALOG_V2_MIGRATION_TARGET_MISMATCH", "CATALOG_V2_DATABASE_UNAVAILABLE",
  "CATALOG_V2_PRODUCT_MISMATCH", "CATALOG_V2_PRIOR_MIGRATION_MISSING", "CATALOG_V2_MARKER_MISSING",
]);
const safeDriverCodes = new Set([
  "08000","08001","08003","08004","08006","08007","08P01","28P01","28000",
  "42501","42P01","42703","3D000","3F000","23514","23505","23503","40001","40P01",
  "57014","53300","57P01","57P03","ECONNREFUSED","ECONNRESET","ETIMEDOUT",
  "ENOTFOUND","EAI_AGAIN","UND_ERR_CONNECT_TIMEOUT","UND_ERR_SOCKET",
]);
export function catalogMigrationDiagnostic(error:unknown):string {
  let current:unknown=error;
  for(let depth=0;depth<3;depth++){
    if(!current||typeof current!=="object")break;
    const info=current as {message?:unknown;code?:unknown;cause?:unknown};
    if(typeof info.message==="string"&&safeInternalErrors.has(info.message))return info.message;
    if(typeof info.code==="string"&&safeDriverCodes.has(info.code))return info.code;
    current=info.cause;
  }
  return "CATALOG_V2_UNKNOWN";
}
