"use client"

import { useState } from "react"
import { TypeAnimation } from "react-type-animation"
import { Brain, Eye, Cpu, Bot } from "lucide-react"
import StackIcon from "tech-stack-icons"

const topics = [
  {
    icon: Brain,
    label: "Machine Learning",
    description:
      "Supervised & unsupervised learning, regression, classification, clustering, and model evaluation techniques.",
  },
  {
    icon: Cpu,
    label: "Deep Learning",
    description:
      "Neural networks, CNNs, RNNs, transformers, backpropagation, and training pipelines with PyTorch & TensorFlow.",
  },
  {
    icon: Eye,
    label: "Computer Vision",
    description:
      "Image classification, object detection, segmentation, OpenCV pipelines, and real-time video processing.",
  },
  {
    icon: Bot,
    label: "LLMs & AI Agents",
    description:
      "Large language models, prompt engineering, RAG, fine-tuning, and building autonomous AI agents.",
  },
]

export default function LearningSection() {
  const [activeTopic, setActiveTopic] = useState<number | null>(null)

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-4">Currently diving into</h2>

      <div className="mb-6">
        <p className="text-gray-400 text-lg">
          <TypeAnimation
            sequence={[
              "Machine Learning",
              2000,
              "Deep Learning",
              2000,
              "Computer Vision",
              2000,
              "LLMs & AI Agents",
              2000,
            ]}
            wrapper="span"
            cursor={true}
            repeat={Infinity}
            className="text-lg font-bold text-white"
          />
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {topics.map((topic, i) => {
          const Icon = topic.icon
          const isActive = activeTopic === i

          return (
            <button
              key={topic.label}
              onClick={() => setActiveTopic(isActive ? null : i)}
              className="group text-left rounded-xl border border-neutral-700 bg-neutral-800/50 hover:bg-neutral-800 hover:border-neutral-600 p-4 transition-all duration-200"
            >
              <div className="flex items-start gap-3">
                <div className="shrink-0 rounded-lg bg-neutral-700/50 p-2">
                  <Icon className="w-5 h-5 text-neutral-400" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-neutral-300 mb-1">
                    {topic.label}
                  </h3>
                  <div
                    className={`transition-all duration-200 overflow-hidden ${
                      isActive ? "max-h-32 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {topic.description}
                    </p>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    {isActive ? "click to collapse" : "tap to expand"}
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded border border-neutral-700 bg-neutral-800 text-neutral-400">
          <StackIcon name="python" className="w-3.5 h-3.5" />
          Python
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded border border-neutral-700 bg-neutral-800 text-neutral-400">
          <StackIcon name="tensorflow" className="w-3.5 h-3.5" />
          TensorFlow
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded border border-neutral-700 bg-neutral-800 text-neutral-400">
          <StackIcon name="pytorch" className="w-3.5 h-3.5" />
          PyTorch
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded border border-neutral-700 bg-neutral-800 text-neutral-400">
          <Bot className="w-3.5 h-3.5" />
          LLMs
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded border border-neutral-700 bg-neutral-800 text-neutral-400">
          <StackIcon name="opencv" className="w-3.5 h-3.5" />
          OpenCV
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded border border-neutral-700 bg-neutral-800 text-neutral-400">
          <StackIcon name="huggingface" className="w-3.5 h-3.5" />
          Hugging Face
        </span>
      </div>
    </div>
  )
}
