import { AppView, appMetadata } from "@/components/AppView";

export const metadata = appMetadata("billziri");

export default function Page() {
  return <AppView slug="billziri" />;
}
