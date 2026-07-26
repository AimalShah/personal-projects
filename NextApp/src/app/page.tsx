import { db } from "~/server/db";
import { SignedIn, SignedOut } from "@clerk/nextjs";

async function Images() {
  const images = await db.query.images.findMany({
    orderBy : (model , {desc}) => desc(model.id),
  });
  return (
    <div className="flex flex-wrap gap-4">
    {
      images.map((image) => (
        <div key={image.id} className="w-48 p-4">
          <img src={image.url} className="object-fit" alt="" />
          <div>{image.name}</div>
        </div>
      ))
    }
    </div>
  )
}




export default async function HomePage() {

  
  return (
    <main className="">
      <SignedOut>
        <p className="text-center">
        Please Sign in to above.
        </p>
      </SignedOut>

      <SignedIn>
        <Images />
      </SignedIn>
    </main>
  );
}
