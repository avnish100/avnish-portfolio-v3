"use client"

import { FadeIn } from "./fade-in"

const capabilities = [
  {
    title: "Software engineering",
    description: "Building applications, integrations and tools, from the interface to the backend.",
  },
  {
    title: "Data science & analysis",
    description: "Exploring data, building models and testing how well they explain or predict what happens.",
  },
  {
    title: "Business & product",
    description: "Understanding customer behaviour, evaluating ideas and deciding what is worth building.",
  },
]

export function Capabilities() {
  return (
    <section className="border-t border-border py-16">
      <div className="mx-auto max-w-4xl px-6">
        <FadeIn>
          <p className="eyebrow mb-8">What I work on</p>
        </FadeIn>

        <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {capabilities.map((capability, index) => (
            <FadeIn key={capability.title} delay={index * 0.06}>
              <div className="h-full bg-background p-6">
                <h2 className="text-[15px] font-medium">{capability.title}</h2>
                <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                  {capability.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
