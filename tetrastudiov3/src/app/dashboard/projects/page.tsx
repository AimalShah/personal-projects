import { getAllProjects } from "@/server/db/queries"
import { Project, columns } from "./columns"
import { DataTable } from "./data-table"
 
export default async function Page() {
  const data  = await getAllProjects();
 
  return (
    <div className="px-4 py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}