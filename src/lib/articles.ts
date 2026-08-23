import { getCollection, type CollectionEntry } from "astro:content";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const stepPattern = /^([a-z0-9]+(?:-[a-z0-9]+)*)\/(\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)$/;

export interface ArticleStep {
  entry: CollectionEntry<"articleSteps">;
  number: number;
  slug: string;
  href: string;
}

export interface Article {
  overview: CollectionEntry<"articles">;
  slug: string;
  href: string;
  steps: ArticleStep[];
}

export async function getArticles(): Promise<Article[]> {
  const [overviews, stepEntries] = await Promise.all([
    getCollection("articles"),
    getCollection("articleSteps"),
  ]);

  const stepsByArticle = new Map<string, ArticleStep[]>();

  for (const entry of stepEntries) {
    const match = stepPattern.exec(entry.id);
    if (!match) {
      throw new Error(
        `Invalid article step filename: ${entry.id}. Use 01-step-name.md.`,
      );
    }

    const [, articleSlug, number, stepSlug] = match;
    const steps = stepsByArticle.get(articleSlug) ?? [];
    steps.push({
      entry,
      number: Number(number),
      slug: stepSlug,
      href: `/articles/${articleSlug}/${stepSlug}/`,
    });
    stepsByArticle.set(articleSlug, steps);
  }

  const articles = overviews.map((overview) => {
    const slug = overview.id;
    if (!slugPattern.test(slug)) {
      throw new Error(`Invalid article folder name: ${slug}`);
    }

    const steps = (stepsByArticle.get(slug) ?? []).sort(
      (left, right) => left.number - right.number,
    );
    if (steps.length === 0) {
      throw new Error(`Article ${slug} does not contain any numbered steps.`);
    }

    stepsByArticle.delete(slug);
    return {
      overview,
      slug,
      href: `/articles/${slug}/`,
      steps,
    };
  });

  if (stepsByArticle.size > 0) {
    const orphan = stepsByArticle.keys().next().value;
    throw new Error(`Article steps in ${orphan} do not have an index.md.`);
  }

  return articles.sort(
    (left, right) =>
      right.overview.data.publishedAt.getTime() -
      left.overview.data.publishedAt.getTime(),
  );
}
