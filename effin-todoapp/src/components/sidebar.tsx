import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { Suspense } from "react";
import { db } from "~/server/db";
import { Button } from "./ui/button";
import {auth} from "@clerk/nextjs/server"

export default async function Sidebar() {
  const groups = await db.query.groupsTable.findMany();
  const {userId} = auth()
  if(!userId){
    return(
      <div className="hidden"></div>
    )
  }

  return (
    <div className="flex h-screen max-w-2xl flex-col gap-12 border-r-2 bg-secondary p-4">
      <div className="flex flex-col gap-2">
        <SignedOut>
          <SignInButton>
            <Button>SignIn</Button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <div className="flex w-full justify-between">
            <div>
              <UserButton />
            </div>
            <div>Close</div>
          </div>
        </SignedIn>

        <div>Add New Task</div>
        <div>Filter By Labels</div>
      </div>

      <div>
      <h1 className="mb-2 text-2xl">Projects</h1>
      <Suspense fallback={<p>Loading....</p>}>
        <div>
          {groups.map((group) => (
            <div key={group.id}>
              <div>{group.name}</div>
            </div>
          ))}
        </div>
      </Suspense>
      </div>
    </div>
  );
}
