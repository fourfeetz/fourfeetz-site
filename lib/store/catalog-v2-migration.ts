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
  if(env.VERCEL!=="1" || (env.VERCEL_ENV!=="production"&&env.VERCEL_ENV!=="preview") || env.STORE_CATALOG_V2_MIGRATION_TARGET!==env.VERCEL_ENV) throw new Error("CATALOG_V2_MIGRATION_TARGET_MISMATCH");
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
