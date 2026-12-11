import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/responsibility/net-zero");

export default function Page() {
  return <ContentPage route="/responsibility/net-zero" />;
}
