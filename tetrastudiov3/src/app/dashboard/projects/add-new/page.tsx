"use client";



import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { saveProject } from "./action";
import { useFormStatus } from "react-dom";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { revalidatePath } from "next/cache";




export function UploadImage() {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>Project Images</CardTitle>
        <CardDescription>
          Upload project image here
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          <Input type="file" name="file" />
        </div>
      </CardContent>
    </Card>
  );
}

export function CategorySelect() { 
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Category</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6">
          <div className="grid w-full gap-3">
            <Label htmlFor="category">Category</Label>
            <Select name="category">
              <SelectTrigger id="category" name="category" aria-label="Select category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Web Development">Web Development</SelectItem>
                <SelectItem value="3d Animation">3d Animation</SelectItem>
                <SelectItem value="Graphics Design">Graphics Design</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function TitleCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Details</CardTitle>
        <CardDescription>
          Enter Project Details Here
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6">
          <div className="grid gap-3">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="title"
              type="text"
              className="w-full"
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              className="min-h-32"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function Status() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6">
          <div className="grid gap-3">
            <Label htmlFor="status">Status</Label>
            <Select name="status">
              <SelectTrigger id="status" name="status" aria-label="Select status">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="published">Active</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function SubmitButton(){
  const {pending} = useFormStatus();
  return (
    <div className="flex items-center gap-4 w-full">
    <Button type="submit" className="w-full font-bold" size={"lg"}>{pending ? "saving..." : "Save Project"}</Button>
  </div>
  )
}

export default function Page() {

  const router = useRouter();
  async function handleSubmit(formData : FormData){
    const result = await saveProject(formData);

    if(result.success) {
      toast.success(result.msg)
      router.refresh();
    } else {
      toast.error(result.msg)
    }
  }


  return (
    <div className="mx-auto w-full rounded-xl border bg-muted p-2">
      <form action={handleSubmit}>
        <h1 className="p-4 text-4xl">New Project</h1>
        <div className="space-y-4">
            <TitleCard />
            <CategorySelect />
            <Status />
            <UploadImage />
        <SubmitButton/>
        </div>
      </form>
    </div>
  );
}
