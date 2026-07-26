import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { SlashIcon } from "@radix-ui/react-icons";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MobileNavbar } from "./layout";

export function BreadcrumbWithCustomSeparator() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <SlashIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbLink href="/components">Settings</BreadcrumbLink>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
export function General() {
  return (
    <div className="flex flex-col gap-2">
      <Card className="max-w-[35rem]">
        <CardHeader>
          <CardTitle>User Name</CardTitle>
          <CardDescription>Used to identify your account</CardDescription>
        </CardHeader>
        <CardContent>
          <Input type="text" placeholder="username" />
        </CardContent>
        <Separator />
        <CardFooter className="mt-1">
          <Button>Save</Button>
        </CardFooter>
      </Card>

      <Card className="max-w-[35rem]">
        <CardHeader>
          <CardTitle>Profile Image</CardTitle>
          <CardDescription>Used to identify your account</CardDescription>
        </CardHeader>
        <CardContent>
          <Input type="file" placeholder="image" />
        </CardContent>
        <Separator />
        <CardFooter className="mt-1">
          <Button>Save</Button>
        </CardFooter>
      </Card>

      <Card className="max-w-[35rem]">
        <CardHeader>
          <CardTitle>Role</CardTitle>
          <CardDescription>Used to accesss dashboard content</CardDescription>
        </CardHeader>
        <CardContent>
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="member">Member</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
        <Separator />
        <CardFooter className="mt-1">
          <Button>Save</Button>
        </CardFooter>
      </Card>
      <MobileNavbar/>
    </div>
  );
}

export default function pages() {
  return (
    <div className="relative flex h-full w-full px-6">
      <main className="flex-grow">
        <h1 className="pb-4 text-4xl">Settings</h1>
        <BreadcrumbWithCustomSeparator />
        <div className="h-4" />
        <General />
      </main>
    </div>
  );
}
