
import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const POSTS_DIRECTORY = path.join(process.cwd(), "content", "posts");

const validDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must use YYYY-MM-DD format.")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);

    return (
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  }, "Date must be a valid calendar date.");

export const postFrontmatterSchema = z.object({
  title: z.string().min(1, "Post title is required."),
  description: z.string().min(1, "Post description is required."),
  date: validDate,
  tags: z.array(z.string().min(1, "Tags cannot be empty.")),
  cover: z.string().optional(),
  draft: z.boolean(),
});

export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>;

export type Post = PostFrontmatter & {
  slug: string;
  content: string;
  readingTime: number;
};

function calculateReadingTime(content: string): number {
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export interface GetAllPostsOptions {
  includeDrafts?: boolean;
}

export function getAllPosts(
  options: GetAllPostsOptions = {},
): Post[] {
  const includeDrafts =
    options.includeDrafts ?? process.env.NODE_ENV !== "production";

  if (!fs.existsSync(POSTS_DIRECTORY)) {
    return [];
  }

  const files = fs
    .readdirSync(POSTS_DIRECTORY)
    .filter((file) => /\.(md|mdx)$/i.test(file));

  const posts = files.map((fileName): Post => {
    const filePath = path.join(POSTS_DIRECTORY, fileName);
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContents);

    const result = postFrontmatterSchema.safeParse(data);

    if (!result.success) {
      const details = result.error.issues
        .map((issue) => {
          const field = issue.path.join(".") || "frontmatter";
          return `${field}: ${issue.message}`;
        })
        .join("; ");

      throw new Error(
        `Invalid front matter in "${fileName}": ${details}`,
      );
    }

    return {
      ...result.data,
      slug: path.basename(fileName, path.extname(fileName)),
      content: content.trim(),
      readingTime: calculateReadingTime(content),
    };
  });

  return posts
    .filter((post) => includeDrafts || !post.draft)
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
}

export function getPostBySlug(
  slug: string,
  options: GetAllPostsOptions = {},
): Post | undefined {
  return getAllPosts(options).find((post) => post.slug === slug);
}


export interface TagSummary {
  name: string;
  slug: string;
  count: number;
}

// Convert a tag name into a URL-friendly slug.
export function createTagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Get every unique tag used by the available posts.
export function getAllTags(): string[] {
  const posts = getAllPosts();

  const tags = posts.flatMap((post) => post.tags);

  return [...new Set(tags)].sort((a, b) =>
    a.localeCompare(b),
  );
}

// Get each tag with the number of posts using it.
export function getTagCounts(): TagSummary[] {
  const posts = getAllPosts();

  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const tag of new Set(post.tags)) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([name, count]) => ({
      name,
      slug: createTagSlug(name),
      count,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

// Find all posts belonging to a particular tag.
export function getPostsByTag(tagSlug: string): Post[] {
  return getAllPosts().filter((post) =>
    post.tags.some(
      (tag) => createTagSlug(tag) === tagSlug,
    ),
  );
}
