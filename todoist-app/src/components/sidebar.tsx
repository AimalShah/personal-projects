import { Button } from "./ui/button";
import {
  SignIn,
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

export default function SideBar() {
  return (
    <aside className="h-screen max-w-2xl bg-secondary p-4">
      <div>
        <SignedIn>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <SignInButton>
            <Button>SignIn</Button>
          </SignInButton>
        </SignedOut>
      </div>
    </aside>
  );
}
