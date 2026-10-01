import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * levels: outline kurikulum (urutan level & topik). Topik yang belum ada file
 * materinya tetap tampil sebagai "segera hadir".
 */
const levels = defineCollection({
  loader: file('./src/content/levels.json'),
  schema: z.object({
    number: z.number().int().positive(),
    title: z.string(),
    tagline: z.string(),
    topics: z.array(
      z.object({
        slug: z.string().regex(/^[a-z0-9-]+$/),
        title: z.string(),
      }),
    ),
  }),
});

/** topics: materi per topik. Path: src/content/topics/<level-id>/<topic-slug>.md */
const topics = defineCollection({
  loader: glob({ base: './src/content/topics', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    analogy: z.string(),
  }),
});

const testCase = z.object({
  /** Ekspresi Python yang manggil fungsi user, contoh: harga_menu({'teh': 3000}, 'teh') */
  call: z.string(),
  /** Literal Python dalam string ("{'a': 1}", "'teks'", "None"), atau angka/bool langsung. */
  expected: z.union([z.string(), z.number(), z.boolean(), z.null()]),
  /** Keterangan singkat kasus ini (opsional), contoh: "list kosong" */
  label: z.string().optional(),
});

/** problems: soal latihan. Path: src/content/problems/<level-id>/<topic-slug>/<NN-slug>.md */
const problems = defineCollection({
  loader: glob({ base: './src/content/problems', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    difficulty: z.enum(['gampang', 'sedang', 'menantang']),
    patterns: z.array(z.string()).min(1),
    function: z.string().regex(/^[A-Za-z_]\w*$/),
    compare: z.enum(['exact', 'unordered']).default('exact'),
    starter: z.string(),
    tests: z.array(testCase).min(1),
    hints: z.array(z.string()).min(1).max(4),
    solution: z.string(),
    explanation: z.string(),
  }),
});

export const collections = { levels, topics, problems };
