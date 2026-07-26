import Link from "next/link"
import { Settings } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Navbar from "./navbar";
import { validateRequest } from "@/lib/validate-request";

export default async function Sidebar() {
    const {user} = await validateRequest();


    return (
        <div className="w-60 h-screen border-r bg-background p-4 lg:flex flex-col justify-between sticky top-0 hidden">

            <Navbar />
            <div className="flex justify-between items-center">
                <Avatar>
                    <AvatarImage src={user?.image} />
                    <AvatarFallback>{user?.username.slice(0,2).toUpperCase()}</AvatarFallback>
                </Avatar>

                <Link href={"/dashboard/settings"} className="rounded-full p-2 border">
                    <Settings />
                </Link>
            </div>

        </div>
    )
}