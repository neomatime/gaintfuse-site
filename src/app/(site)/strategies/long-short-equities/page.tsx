import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/strategies/long-short-equities");

export default function Page() {
  return <ContentPage route="/strategies/long-short-equities" />;
}
