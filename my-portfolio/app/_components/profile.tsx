
import Image from "next/image";
export default function Profile() {
  return (
    <div className="content-center items-center flex flex-none flex-col flex-nowrap gap-2.5 h-min justify-center overflow-visible relative w-full py-0">
      <div className="container flex flex-row">
        <Image
          src={"/project_images/profile.jpeg"}
          alt="profile"
          className="rounded-full object-cover w-10 h-10"
          width={180}
          height={180}
        />
        <div className="flex flex-col ml-2">
          <h1 className="text-base font-bold text-white">aimalshah</h1>
          <span className="text-sm text-gray-400">@aimalshah62</span>
        </div>
      </div>
    </div>
  )
}
