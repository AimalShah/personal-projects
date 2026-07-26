import { db } from "@/server/db";

export default async function pages() {
    const categories = await db.query.categoryTable.findMany(); 
  return (
      <div>
        Categories :
        <div>
          {categories.map((category) => (
            <h1 key={category.id}>{category.categoryName}</h1>
          ))}
        </div>
      </div>
    )
  }
  