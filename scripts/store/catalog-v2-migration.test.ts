import { test } from "node:test";
import assert from "node:assert/strict";
import { catalogMigrationDiagnostic, catalogV2Rows, migrateCatalogV2, migrationTarget, CATALOG_V2_MARKER } from "../../lib/store/catalog-v2-migration.ts";

test("catalog migration is opt-in and explicitly bound to a Vercel target",()=>{
  assert.equal(migrationTarget({}),null);
  assert.throws(()=>migrationTarget({STORE_CATALOG_V2_MIGRATION_ENABLED:"true",VERCEL_ENV:"production"}));
  const env={VERCEL:"1",VERCEL_ENV:"preview",STORE_CATALOG_V2_MIGRATION_ENABLED:"true",STORE_CATALOG_V2_MIGRATION_TARGET:"preview"};
  assert.equal(migrationTarget(env),"preview");
  assert.throws(()=>migrationTarget({...env,STORE_CATALOG_V2_MIGRATION_TARGET:"production"}));
});

type MockRow=Record<string,unknown>;
function fake(initial:MockRow[]=[],prior=true){
  const statements:string[]=[], rows=initial.slice(), markers=new Set(prior?["20261027_003"]:[]);
  const query=async(sql:string,params:unknown[]=[])=>{
    statements.push(sql);
    if(sql.startsWith("SELECT version"))return markers.has(String(params[0]))?[{version:params[0]}]:[];
    if(sql.startsWith("SELECT id"))return rows;
    if(sql.startsWith("INSERT INTO products")){
      if(!rows.some(row=>row.id===params[0]||row.slug===params[1]))rows.push({id:params[0],slug:params[1],price:params[2],currency:params[3],status:params[4]});
      return [];
    }
    if(sql.startsWith("INSERT INTO store_schema_migrations"))markers.add(String(params[0]));
    return [];
  };
  return {query,statements,rows,markers};
}

test("scoped migration inserts only correct rows and is idempotent",async()=>{
  const f=fake();await migrateCatalogV2(f.query);await migrateCatalogV2(f.query);
  assert.deepEqual(f.rows,catalogV2Rows);assert.ok(f.markers.has(CATALOG_V2_MARKER));assert.equal(f.statements.at(-1),"COMMIT");
});
test("unknown prior schema or preexisting mismatch fail before insert and roll back",async()=>{
  for(const f of [fake([],false),fake([{...catalogV2Rows[0],price:1}])]){
    await assert.rejects(()=>migrateCatalogV2(f.query));assert.equal(f.statements.at(-1),"ROLLBACK");assert.ok(!f.statements.some(s=>s.startsWith("INSERT")));assert.ok(!f.markers.has(CATALOG_V2_MARKER));
  }
});

test("migration diagnostics reveal only allowlisted fixed codes",()=>{
  assert.equal(catalogMigrationDiagnostic(new Error("CATALOG_V2_PRIOR_MIGRATION_MISSING")),"CATALOG_V2_PRIOR_MIGRATION_MISSING");
  assert.equal(catalogMigrationDiagnostic({message:"secret URL",code:"42501"}),"42501");
  assert.equal(catalogMigrationDiagnostic({message:"secret URL",code:"private token"}),"CATALOG_V2_UNKNOWN");
  assert.equal(catalogMigrationDiagnostic({cause:{code:"ENOTFOUND"}}),"ENOTFOUND");
});
