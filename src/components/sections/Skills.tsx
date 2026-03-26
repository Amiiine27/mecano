import { db } from "@/lib/db"
import { skills } from "@/lib/schema"
import SkillsClient from "./SkillsClient"

export default async function Skills() {
  const data = await db.select().from(skills).orderBy(skills.order) //db.select().from(...).orderBy(...)

  const maintenance = data.filter((skill)=> skill.category==="maintenance")// data.filter(...)
  const reparation = data.filter((skill) => skill.category==="reparation")// data.filter(...)

  return (
    <section id="skills">
      {/* Part 2 : grille */}
      <SkillsClient maintenance={maintenance} reparation={reparation} />
    </section>
  )
}