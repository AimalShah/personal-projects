import { logout } from "@/actions";
import { validateRequest } from "@/lib/validate-request";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const {user} = await validateRequest();

  if(!user){
    redirect("/login")
  }
  
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#2e026d] to-[#15162c] text-white">
        {user && (
          <>
          <h1>Hello , {user.username}</h1>
          <form action={logout}>
            <button>Logout</button>
          </form>
          </>
        )}        
    </main>
  );
}
