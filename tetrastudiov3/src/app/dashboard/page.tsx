
import { Button } from "@/components/ui/button";
import {
  FolderKanban,
  PlusCircleIcon,
  LayoutList,
  UsersRoundIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";


export default function Page() {
  return (
    <div className="mx-auto w-full space-y-6 p-4">
        <h2 className="scroll-m-20 pb-2 text-3xl tracking-tight first:mt-0">
          Dashboard
        </h2>

    </div>
  );
}

export function ProjectCardSection(){
  return(
    <div className="flex flex-grow-0 flex-wrap gap-4">
            <DashboardCard
              title="Projects"
              ammount="100"
              icon={<FolderKanban className="text-secondary" />}
            />
            <DashboardCard
              title="Categories"
              ammount="100"
              icon={<LayoutList className="text-secondary" />}
            />
            <DashboardCard
              title="Members"
              ammount="100"
              icon={<UsersRoundIcon className="text-secondary" />}
            />
          </div>
  )
}

export function DashboardCard({
  title,
  ammount,
  icon,
}: {
  title: string;
  ammount: string;
  icon: any;
}) {
  return (
    <Card className="max-w-96 flex-grow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{title}</CardTitle>
          {icon}
        </div>
        {/* <CardDescription>Total Projects</CardDescription> */}
      </CardHeader>
      <CardContent>
        <h4 className="scroll-m-20 text-2xl font-semibold tracking-tight">
          {ammount} {title}
        </h4>
      </CardContent>
    </Card>
  );
}
