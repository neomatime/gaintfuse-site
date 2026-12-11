import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/strategies/fixed-income");

export default function Page() {
  return <ContentPage route="/strategies/fixed-income" />;
}
