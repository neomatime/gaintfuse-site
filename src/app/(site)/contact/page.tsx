import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/contact");

export default function Page() {
  return <ContentPage route="/contact" />;
}
