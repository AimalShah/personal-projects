"use server"

import { db } from "@/server/db";
import { projectTable } from "@/server/db/schema";
import { uploadService } from "@/services/uploadservice"
import { eq } from "drizzle-orm";
import { generateIdFromEntropySize } from "lucia";
import { revalidatePath } from "next/cache";

export async function saveProject(formData : FormData ) : Promise<any> {
    const file = formData.get("file") as File;
    const Title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const status = formData.get("status") as string;
    const category = formData.get("category") as string;
    const projectId = generateIdFromEntropySize(10);

    const res = await uploadService.uploadfile(file);

    if(res) {

        await db.insert(projectTable).values({
            id : projectId,
            Title :  Title,
            description : description,
            imageUrl : res.url,
            imageKey : res.key,
            category : category,
            status : status
        })

        revalidatePath("/dashboard/porjects");

        return {success : true , msg : "Project Uploaded successfully"}
    }

    if(!res) {
        return {success : false , msg : "Error , Please try again"}
    }

}

export async function deleteProject(formData : FormData) : Promise<any> {
    const projectID = formData.get("projectID") as string;
    const imageKey = formData.get("imageKey") as string;

    try {
    const res =  await uploadService.deleteFile(imageKey);
    if(res) {
      const data =  await db.delete(projectTable)
        .where(eq(projectTable.id , projectID ))
        .returning({title : projectTable.Title})
        console.log(data)
        revalidatePath("/dashboard/porjects");
        return {success : true , msg : `${data[0]?.title} project deleted successfully`}
    }
    return {success : false , msg : "falid to delete project"}
    } catch (e : any) {
        console.log(e);
    }

}