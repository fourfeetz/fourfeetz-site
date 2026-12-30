import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { Pool } from "@neondatabase/serverless";
import { requireBlogMigrationDatabaseUrl } from "../../lib/blog/database.ts";

if(process.env.INQUIRY_MIGRATION_ENABLED==="true"){
  let pool:Pool|undefined;
  try {
    const target=process.env.VERCEL_ENV;
    if(process.env.VERCEL!=="1"||!["production","preview"].includes(String(target))||process.env.INQUIRY_MIGRATION_TARGET!==target)throw new Error("INQUIRY_MIGRATION_WRONG_TARGET");
    const url=requireBlogMigrationDatabaseUrl();
    const source=await readFile(resolve(process.cwd(),"docs/inquiry-schema.sql"),"utf8");
    pool=new Pool({connectionString:url,max:1,connectionTimeoutMillis:15000});
    const client=await pool.connect();
    try{
      await client.query("begin");await client.query(source);
      const result=await client.query("select table_name from information_schema.tables where table_schema=current_schema() and table_name=any($1::text[])",[["site_inquiries","site_inquiry_rate_limits","site_notification_queue"]]);
      if(result.rows.length!==3)throw new Error("INQUIRY_TABLES_MISSING");
      await client.query("commit");
      console.log("Private inquiry schema verified ("+target+"): 3 isolated tables.");
    }catch(e){await client.query("rollback").catch(()=>undefined);throw e}finally{client.release()}
  }catch{
    console.error("Private inquiry schema migration failed. Deployment stopped without activation.");
    process.exitCode=1;
  }finally{if(pool)await pool.end()}
}
