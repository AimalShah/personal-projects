"use client"

import{ House, FolderKanban, LayoutList, UsersRound , UserRoundPen } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
    const pathname = usePathname();
    const isActive = (path : string) => path === pathname;
    const activeStyle = "p-2 rounded-md hover:bg-muted flex gap-2 items-center bg-muted-foreground"
    const notActiveStyle = "p-2 rounded-md hover:bg-muted flex gap-2 items-center"

    return (
        <div className="flex flex-col gap-4">

            <Link href={"/dashboard"} className={isActive("/dashboard") ? activeStyle : notActiveStyle}>
                <House />
                <div>Dasboard</div>
            </Link>

            <Link href={"/dashboard/projects"} className={isActive("/dashboard/projects") ? activeStyle : notActiveStyle}>
                <FolderKanban />
                <div>Projects</div>
            </Link>

            <Link href={"/dashboard/categories"} className={isActive("/dashboard/categories") ? activeStyle : notActiveStyle}>
                <LayoutList />
                <div>Categories</div>
            </Link>

            <Link href={"/dashboard/members"} className={isActive("/dashboard/members") ? activeStyle : notActiveStyle}>
                <UsersRound />
                <div>Members</div>
            </Link>

            <Link href={"/dashboard/profiles"} className={isActive("/dashboard/profiles") ? activeStyle : notActiveStyle}>
                <UserRoundPen />
                <div>Profiles</div>
            </Link>

        </div>
    )
}