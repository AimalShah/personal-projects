import { UTApi } from "uploadthing/server";

class upload{
    utapi: UTApi;
    constructor(){
        this.utapi = new UTApi();
    }

    async uploadfile(file : File) {
        try{
            const response = await this.utapi.uploadFiles(file);
            if(response) {

                return response.data;
            }
        } catch (err) {
            throw err;
        }
    }

    async getSingelFile(key : string){
        try {
            const response = await this.utapi.getFileUrls(key)

            return response.data;
        } catch (err) {
            throw err;
        }
    }

    async deleteFile(key : string) {
        try {
            const response = await this.utapi.deleteFiles(key);
            return response.success;
        } catch (err) {
            throw err;
        }
    }
}

export const uploadService = new upload();