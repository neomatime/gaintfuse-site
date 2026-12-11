import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/investment-approach/philosophy");

export default function Page() {
  return <ContentPage route="/investment-approach/philosophy" />;
}
