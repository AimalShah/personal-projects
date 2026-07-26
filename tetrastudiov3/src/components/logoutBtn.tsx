import { logout } from "@/actions";
import { Button } from "./ui/button";

export default function LogoutBtn(){
    return (
        <form action={logout}>
            <Button>Logout</Button>
        </form>
    )
}