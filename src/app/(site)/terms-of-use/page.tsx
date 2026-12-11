import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/terms-of-use");

export default function Page() {
  return <ContentPage route="/terms-of-use" />;
}
