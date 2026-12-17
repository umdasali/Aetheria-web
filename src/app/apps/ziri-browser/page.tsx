import { AppView, appMetadata } from "@/components/AppView";

export const metadata = appMetadata("ziri-browser");

export default function Page() {
  return <AppView slug="ziri-browser" />;
}
