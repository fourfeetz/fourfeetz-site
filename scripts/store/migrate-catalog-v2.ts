import { Pool } from "@neondatabase/serverless";
import { migrateCatalogV2, migrationTarget, catalogMigrationDiagnostic } from "../../lib/store/catalog-v2-migration.ts";

let phase="target";
try {
  const target=migrationTarget(process.env);
  if(target){
    // Require the same database configured for application checkout. The migration
    // is scoped and deliberately does not use or request a broader database role.
    phase="database-configuration";
    const connectionString=process.env.DATABASE_URL;
    if(!connectionString)throw new Error("CATALOG_V2_DATABASE_UNAVAILABLE");
    phase="connect";
    const pool=new Pool({connectionString,max:1,connectionTimeoutMillis:15000});
    try{
      const client=await pool.connect();
      try{
        phase="transaction";
        await migrateCatalogV2(async(sql,params)=>(await client.query(sql,params)).rows);
      }finally{client.release();}
    }finally{await pool.end();}
    console.log("Catalog v2 migration verified ("+target+"): 2 products and marker.");
  }
}catch(error){
  // Database driver error messages can contain connection details.
  console.error("Catalog v2 migration stopped: phase="+phase+" code="+catalogMigrationDiagnostic(error)+". No checkout activation should follow.");
  process.exitCode=1;
}
