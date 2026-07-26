import StackIcon from "tech-stack-icons"
import { skillCategories } from "@/lib/skills"

export default function SkillsSection() {
  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-6">Skills</h2>
      <div className="flex flex-col gap-5">
        {skillCategories.map((cat) => (
          <div key={cat.category}>
            <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">
              {cat.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded border border-neutral-700 bg-neutral-800 text-neutral-300"
                >
                  {skill.icon && (
                    <StackIcon name={skill.icon} className="w-4 h-4" />
                  )}
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
