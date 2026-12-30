import { Pool } from "@neondatabase/serverless";
import { migrateCatalogV2, migrationTarget } from "../../lib/store/catalog-v2-migration.ts";

try {
  const target=migrationTarget(process.env);
  if(target){
    // Require the same database configured for application checkout. The migration
    // is scoped and deliberately does not use or request a broader database role.
    const connectionString=process.env.DATABASE_URL;
    if(!connectionString)throw new Error("CATALOG_V2_DATABASE_UNAVAILABLE");
    const pool=new Pool({connectionString,max:1});
    try{
      const client=await pool.connect();
      try{
        await migrateCatalogV2(async(sql,params)=>(await client.query(sql,params)).rows);
      }finally{client.release();}
    }finally{await pool.end();}
    console.log("Catalog v2 migration verified ("+target+"): 2 products and marker.");
  }
}catch{
  // Database driver error messages can contain connection details.
  console.error("Catalog v2 migration stopped: target, permissions, prior schema or product rows failed verification. No checkout activation should follow.");
  process.exitCode=1;
}
