import { listCompaniesForSelect, listCategoriesForSelect, listSchoolYearsForSelect } from "@/lib/actions/lookup-admin";
import NewOpportunityForm from "./NewOpportunityForm";

export default async function NewOpportunityPage() {
  const [companies, categories, schoolYears] = await Promise.all([
    listCompaniesForSelect(),
    listCategoriesForSelect(),
    listSchoolYearsForSelect(),
  ]);

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold">Neue Opportunity</h1>
      <NewOpportunityForm
        companies={companies}
        categories={categories}
        schoolYears={schoolYears.map((y: any) => ({ id: y.id, label: `${y.school.name} – ${y.label}` }))}
      />
    </div>
  );
}
