import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/insights");

export default function Page() {
  return <ContentPage route="/insights" />;
}
