import { AboutView } from "@/views/about";
import { isLang } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return isLang(lang) ? pageMetadata(lang, "/about") : {};
}

export default AboutView;
