import { translations } from "../../i18n";
import SolutionDetail from "./solution-detail";

export function generateStaticParams() {
  return translations.en.solutions.items.map(({ slug }) => ({ slug }));
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <SolutionDetail slug={slug} />;
}
