import Privacy from "../../../components/pages/Privacy/Privacy";
import { pageMetadata } from "../../seo";

export const metadata = pageMetadata({
  title: "Privacy",
  description:
    "Privacy notice for turnipmedia.net, in English and Italian: no cookies, no analytics, only the hosting provider's technical logs.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return <Privacy />;
}
