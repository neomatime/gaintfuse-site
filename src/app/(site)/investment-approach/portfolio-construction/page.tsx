import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/investment-approach/portfolio-construction");

export default function Page() {
  return <ContentPage route="/investment-approach/portfolio-construction" />;
}
