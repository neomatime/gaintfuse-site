import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/about/clients");

export default function Page() {
  return <ContentPage route="/about/clients" />;
}
