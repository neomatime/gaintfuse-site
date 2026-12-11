import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/privacy-policy");

export default function Page() {
  return <ContentPage route="/privacy-policy" />;
}
