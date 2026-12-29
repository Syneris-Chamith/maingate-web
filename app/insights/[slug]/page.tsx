import { translations } from "../../i18n";
import InsightArticle from "./article";

export function generateStaticParams() {
  return translations.en.insights.posts.map(({ slug }) => ({ slug }));
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <InsightArticle slug={slug} />;
}
