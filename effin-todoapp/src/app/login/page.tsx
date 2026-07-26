import { SignIn, SignInButton } from "@clerk/nextjs";
import { Button } from "~/components/ui/button";
import {auth} from "@clerk/nextjs/server"
import { redirect } from "next/navigation";

 export default function Page(){
    const {userId} = auth()
    if(userId){
        redirect("/")
    }

   return( 
    <div className="h-screen grid place-items-center bg-gray-800">
      <SignIn/>
    </div>
   )
 }