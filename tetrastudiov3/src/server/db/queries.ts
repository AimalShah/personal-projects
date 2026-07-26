import { db } from ".";


export async function getAllProjects(){
    try {

        const data = await db.query.projectTable.findMany();
        return data
    } catch (err) {
        throw err;
    }
}

export function getAllCategories(){

}

export function getSingleProjet(projectId : string) {

}

export function getAllProfiles() {

}

