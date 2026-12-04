import { requireUser } from "@/lib/auth";
import Wizard from "@/components/Wizard";

export const metadata = {
  title: "Create your profile",
  description: "Build your Rupkotha Weddings matrimonial profile step by step.",
};

export default async function WizardPage({ searchParams }) {
  const { profile } = await requireUser();
  const sp = (await searchParams) ?? {};

  return (
    <Wizard
      existing={profile}
      welcome={sp.welcome === "1"}
    />
  );
}
