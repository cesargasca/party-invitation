import { createFamilyAction } from "@/app/(admin)/admin/actions";
import { FamilyForm } from "@/components/admin/family-form";

export default function NewFamilyPage() {
  return (
    <FamilyForm
      title="Nueva familia"
      submitLabel="Crear familia"
      action={createFamilyAction}
    />
  );
}
