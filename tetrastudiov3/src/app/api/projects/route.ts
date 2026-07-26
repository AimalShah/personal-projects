import { db } from "@/server/db";
import { getAllProfiles } from "@/server/db/queries"

export async function GET(){
    const data = await db.query.projectTable.findMany();

    return Response.json(data , {
        status : 200 ,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
          },
    })
}