import { PolicyView, policyMetadata } from "@/components/PolicyView";

export const metadata = policyMetadata("kryptsafe");

export default function Page() {
  return <PolicyView slug="kryptsafe" />;
}
