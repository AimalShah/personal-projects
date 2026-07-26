"use client"

import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs"
import { UploadButton } from "~/utils/uploadthing"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function TopNav() {
    const router = useRouter();
    return (
      <nav className="flex items-center justify-between p-4 text-xl font-semibold border-b">
        <div>
        <Link href="/">
            Gallery
        </Link>
        </div>


        <div className="flex flex-row gap-2">
          <SignedOut>
            <SignInButton>
                Sign in
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UploadButton endpoint="imageUploader" onClientUploadComplete={() => {
                router.refresh();
            }}/>
            <UserButton />
          </SignedIn>
        </div>
      </nav>
    )
  }