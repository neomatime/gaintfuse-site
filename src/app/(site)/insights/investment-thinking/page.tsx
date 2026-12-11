import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/insights/investment-thinking");

export default function Page() {
  return <ContentPage route="/insights/investment-thinking" />;
}
