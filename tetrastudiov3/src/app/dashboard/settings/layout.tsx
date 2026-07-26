import LogoutBtn from "@/components/logoutBtn";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="relative flex h-full">
      <div className="flex-grow">
        {children}
    </div>
      <Navbar />
    </section>
  );
}
export function MobileNavbar() {
  return (
    <div className="space-y-4 lg:hidden w">
      <div className="flex flex-col gap-2">
        <Link href={"/dashboard/settings"}>General</Link>
        <Link href={"/dashboard/settings/appearance"}>Appearance</Link>
        <Link href={"/dashboard/settings/advance"}>Advance</Link>
      </div>
    </div>
  );
}

export function Navbar() {
  return (
    <div className="sticky top-5 hidden max-h-[75%] w-40 space-y-4 rounded-md bg-muted p-2 lg:block">
      <h1 className="text-2xl">Settings</h1>

      <div className="flex flex-col gap-2">
        <Link href={"/dashboard/settings"}>General</Link>
        <Link href={"/dashboard/settings/appearance"}>Appearance</Link>
        <Link href={"/dashboard/settings/advance"}>Advance</Link>
      </div>
      <LogoutBtn />
    </div>
  );
}
