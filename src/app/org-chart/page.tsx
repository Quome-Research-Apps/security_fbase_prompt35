import { OrgChart } from "@/components/org-chart/org-chart";
import { getEmployeeTree } from "@/lib/data";

export default async function OrgChartPage() {
  const employeeTree = await getEmployeeTree();

  return (
    <div className="h-full flex-1 flex-col space-y-8 p-8 md:flex">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Organization Chart</h2>
          <p className="text-muted-foreground">
            Visualize the company's structure.
          </p>
        </div>
      </div>
      <div className="overflow-auto p-4">
        <OrgChart nodes={employeeTree} />
      </div>
    </div>
  );
}
