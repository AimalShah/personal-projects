
import {
  serial ,
  pgTable ,
  varchar ,
  integer,
  boolean ,
} from "drizzle-orm/pg-core"

export const groupsTable = pgTable(
  "group" , 
  {
    id : serial("id").primaryKey() ,
    name : varchar("name" , {length : 256}).notNull().unique(),
    userId : varchar("userId" , {length : 256}).notNull()
  }
)

export const Tasks = pgTable(
  "Task" , 
  {
    id : serial("id").primaryKey(),
    title : varchar("title" , {length : 256}).notNull(),
    description : varchar("description" , {length : 560}),
    done : boolean("done").default(false),
    groupId : integer("group-id").references(() => groupsTable.id),
    userId : varchar("userId" , {length : 256}).notNull()
  }
)

