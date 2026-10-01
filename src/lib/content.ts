import { getCollection, type CollectionEntry } from 'astro:content';

export type ProblemEntry = CollectionEntry<'problems'>;
export type TopicEntry = CollectionEntry<'topics'>;

export interface ProblemInfo {
  entry: ProblemEntry;
  level: string;
  topic: string;
  /** slug tanpa prefix nomor, jadi urutan soal bisa diubah tanpa ngerusak URL/progress */
  slug: string;
  order: number;
  /** kunci unik, dipakai buat URL dan localStorage progress */
  key: string;
  url: string;
}

export interface TopicInfo {
  level: string;
  slug: string;
  title: string;
  url: string;
  entry?: TopicEntry;
  problems: ProblemInfo[];
}

export interface LevelInfo {
  id: string;
  number: number;
  title: string;
  tagline: string;
  topics: TopicInfo[];
}

export const topicUrl = (level: string, topic: string) => `/belajar/${level}/${topic}/`;

function toProblemInfo(entry: ProblemEntry): ProblemInfo {
  const [level, topic, file] = entry.id.split('/');
  const match = file.match(/^(\d+)-(.+)$/);
  const order = match ? Number(match[1]) : 999;
  const slug = match ? match[2] : file;
  const key = `${level}/${topic}/${slug}`;
  return { entry, level, topic, slug, order, key, url: `/belajar/${key}/` };
}

/** Seluruh kurikulum: level → topik (+ materi kalau ada) → soal (urut). */
export async function getCurriculum(): Promise<LevelInfo[]> {
  const [levels, topics, problems] = await Promise.all([
    getCollection('levels'),
    getCollection('topics'),
    getCollection('problems'),
  ]);
  const topicById = new Map(topics.map((t) => [t.id, t]));
  const problemInfos = problems.map(toProblemInfo);

  return levels
    .sort((a, b) => a.data.number - b.data.number)
    .map((level) => ({
      id: level.id,
      number: level.data.number,
      title: level.data.title,
      tagline: level.data.tagline,
      topics: level.data.topics.map((t) => {
        const entry = topicById.get(`${level.id}/${t.slug}`);
        return {
          level: level.id,
          slug: t.slug,
          title: entry?.data.title ?? t.title,
          url: topicUrl(level.id, t.slug),
          entry,
          problems: problemInfos
            .filter((p) => p.level === level.id && p.topic === t.slug)
            .sort((a, b) => a.order - b.order),
        };
      }),
    }));
}

export const difficultyLabel: Record<ProblemEntry['data']['difficulty'], string> = {
  gampang: 'Gampang',
  sedang: 'Sedang',
  menantang: 'Menantang',
};
