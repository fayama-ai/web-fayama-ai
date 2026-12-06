import { HomeView } from "@/views/home";
import { LanguageRedirect } from "@/components/language-redirect";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "/");

export default function Page() {
  return (
    <>
      <LanguageRedirect />
      <HomeView />
    </>
  );
}
