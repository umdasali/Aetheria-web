import { PolicyView, policyMetadata } from "@/components/PolicyView";

export const metadata = policyMetadata("aetheria");

export default function Page() {
  return <PolicyView slug="aetheria" />;
}
