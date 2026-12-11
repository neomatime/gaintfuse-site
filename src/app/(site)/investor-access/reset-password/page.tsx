import { ContentPage } from "@/components/editorial/ContentPage";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("/investor-access/reset-password");

export default function Page() {
  return <ContentPage route="/investor-access/reset-password" />;
}
