import { deleteFamilyAction, updateFamilyAction } from "@/app/(admin)/admin/actions";
import { FamilyForm } from "@/components/admin/family-form";
import { prisma } from "@/lib/prisma";

type FamilyDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function FamilyDetailPage({
  params,
}: FamilyDetailPageProps) {
  const { id } = await params;
  const family = await prisma.family.findUnique({
    where: { id },
    include: {
      invitation: true,
      rsvp: true,
    },
  });

  if (!family) {
    throw new Error("Family not found.");
  }

  return (
    <FamilyForm
      title={`Editar ${family.familyName}`}
      submitLabel="Guardar cambios"
      action={updateFamilyAction}
      family={family}
      deleteAction={deleteFamilyAction}
    />
  );
}
