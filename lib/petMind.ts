import { neon } from "@neondatabase/serverless";
import { getBlogDatabaseUrl, requireBlogDatabaseUrl } from "./blog/database";
export type Cut = {
  title: string;
  description: string;
  video: string;
  image: string;
};
export type Episode = {
  id: number;
  animal: "dog" | "cat";
  published: boolean;
  ko: Cut;
  en: Cut;
};
const originals: Episode[] = [
  [
    1,
    "dog",
    "현관까지 따라오는 이유",
    "열쇠 소리에 달려온 강아지. 문이 닫힌 뒤에는 어떻게 지낼까요?",
    "OF8naoelJiw",
    "Why follow me to the door?",
    "The keys jingle and your dog comes running. What happens once the door closes?",
    "2EhDnXFNpUY",
  ],
  [
    2,
    "cat",
    "모모의 느린 눈인사",
    "모모가 눈을 천천히 감았다 뜹니다. 우리도 같은 눈인사를 건네볼까요?",
    "MSC27j3S3YQ",
    "A slow blink from Momo",
    "Momo closes her eyes for a moment. Try a gentle blink back and see what happens.",
    "rfuErEoSbl4",
  ],
  [
    3,
    "dog",
    "왜 고개를 갸우뚱할까?",
    "익숙한 장난감 이름을 듣고 귀를 쫑긋. 어떤 말에 고개를 기울일까요?",
    "GDuX6RQpFXQ",
    "Why the head tilt?",
    "A familiar toy has a name. Listen for the word that makes those ears perk up.",
    "xQ7oH2FeEPQ",
  ],
  [
    4,
    "dog",
    "엄마의 한 시간, 루루의 사계절",
    "잠깐 장을 보러 간 사이, 현관 앞에서 기다리는 루루에게는 사계절이 흘렀습니다.",
    "LUBizwRkjes",
    "One hour, four seasons",
    "Mom goes out for an hour. At the front door, Lulu watches four seasons drift by.",
    "tOTSGBCrdFc",
  ],
  [
    5,
    "cat",
    "모모가 꾹꾹이하는 이유",
    "잠깐 쉬려는 엄마 곁에서 바빠진 두 앞발. 오늘은 누가 먼저 잠들까요?",
    "m2k0vHXbS4A",
    "Why cats make biscuits",
    "Momo kneads the blanket while Mom takes a break. Who will fall asleep first?",
    "qjSgUVcb8rU",
  ],
  [
    6,
    "dog",
    "강아지는 왜 내 옷 위에서 잘까?",
    "푹신한 침대를 두고 지안의 니트 위에 누운 루루. 익숙한 냄새에는 어떤 의미가 있을까요?",
    "xYEL-znyMO8",
    "Why does my dog sleep on my clothes?",
    "Lulu settles on Jian’s sweater instead of the dog bed. What might a familiar scent mean to a dog?",
    "QBvlk-HwgSg",
  ],
].map(([num, kind, kt, kd, kv, et, ed, ev]) => ({
  id: Number(num),
  animal: kind === "cat" ? "cat" : "dog",
  published: true,
  ko: {
    title: String(kt),
    description: String(kd),
    video: String(kv),
    image: "/pet-mind/ko" + num + ".webp",
  },
  en: {
    title: String(et),
    description: String(ed),
    video: String(ev),
    image: "/pet-mind/en" + num + ".webp",
  },
}));
export async function episodes() {
  const items = new Map(originals.map((e) => [e.id, e]));
  if (getBlogDatabaseUrl()) {
    try {
      const sql = neon(requireBlogDatabaseUrl());
      const rows = await sql`SELECT id, episode FROM pet_mind_episodes`;
      for (const row of rows) {
        if (row.episode) items.set(row.id, row.episode);
        else items.delete(row.id);
      }
    } catch (err) {
      if ((err as { code?: string }).code !== "42P01") throw err;
    }
  }
  return [...items.values()].sort((a, b) => b.id - a.id);
}
export async function writeEpisode(id: number, episode: Episode | null) {
  const sql = neon(requireBlogDatabaseUrl());
  await sql.transaction([
    sql`CREATE TABLE IF NOT EXISTS pet_mind_episodes (id integer PRIMARY KEY,episode jsonb)`,
    sql`INSERT INTO pet_mind_episodes(id,episode) VALUES (${id},${episode ? JSON.stringify(episode) : null}::jsonb) ON CONFLICT(id) DO UPDATE SET episode=EXCLUDED.episode`,
  ]);
}
