import { HostvibePricingSection } from "@/components/hostvibe/pricing";

type PricingSectionProps = {
  allowedTabIds?: readonly string[];
};

export default function PricingSection({ allowedTabIds }: PricingSectionProps) {
  return <HostvibePricingSection allowedTabIds={allowedTabIds} />;
}
