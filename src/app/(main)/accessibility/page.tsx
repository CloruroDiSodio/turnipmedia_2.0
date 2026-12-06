import Accessibility from "../../../components/pages/Accessibility/Accessibility";
import { pageMetadata } from "../../seo";

export const metadata = pageMetadata({
  title: "Accessibility",
  description:
    "Accessibility statement for turnipmedia.net, in English and Italian: WCAG 2.2 AA target, what is in place, known limitations and how to report a problem.",
  path: "/accessibility/",
});

export default function AccessibilityPage() {
  return <Accessibility />;
}
