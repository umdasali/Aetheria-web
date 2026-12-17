import { PolicyView, policyMetadata } from "@/components/PolicyView";

export const metadata = policyMetadata("billziri");

export default function Page() {
  return <PolicyView slug="billziri" />;
}
