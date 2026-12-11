import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/responsibility/esg-impact-investing");

export default function Page() {
  return <ContentPage route="/responsibility/esg-impact-investing" />;
}
