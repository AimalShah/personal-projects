import Link from "next/link";
import { db } from "~/server/db";

export default async function HomePage() {
  const tasks = await db.query.Tasks.findMany()
  return (
    <div className="">
      {
        tasks.map((task) => (
          <div key={task.id}>
            <div>{task.title}</div>
          </div>
        ))
      }
    </div>
  );
}
