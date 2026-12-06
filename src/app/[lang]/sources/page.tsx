import { SourcesView } from "@/views/sources";
import { isLang } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return isLang(lang) ? pageMetadata(lang, "/sources") : {};
}

export default SourcesView;
