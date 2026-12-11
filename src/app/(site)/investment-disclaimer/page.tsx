import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/investment-disclaimer");

export default function Page() {
  return <ContentPage route="/investment-disclaimer" />;
}
