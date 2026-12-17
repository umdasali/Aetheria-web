import { AppView, appMetadata } from "@/components/AppView";

export const metadata = appMetadata("kryptsafe");

export default function Page() {
  return <AppView slug="kryptsafe" />;
}
