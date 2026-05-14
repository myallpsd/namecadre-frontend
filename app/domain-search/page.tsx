import { Suspense } from "react";
import HostvibeHeader from "@/components/hostvibe/header";
import { DomainSearchExperience } from "@/components/hostvibe/domain-search";
import { HostvibeFooter } from "@/components/hostvibe/shared";

export default function DomainSearchPage() {
  return (
    <>
      <HostvibeHeader />
      <main className="bg-[var(--hv-landing-bg)]">
        <Suspense fallback={<div className="pt-24" />}>
          <DomainSearchExperience />
        </Suspense>
      </main>
      <HostvibeFooter />
    </>
  );
}
