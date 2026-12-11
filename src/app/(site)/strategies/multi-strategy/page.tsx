import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/strategies/multi-strategy");

export default function Page() {
  return <ContentPage route="/strategies/multi-strategy" />;
}
