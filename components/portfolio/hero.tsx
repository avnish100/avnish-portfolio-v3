"use client"

import Link from "next/link"
import { FadeIn } from "./fade-in"

export function Hero() {
  return (
    <section className="pt-28 pb-20 md:pt-36 md:pb-24">
      <div className="mx-auto max-w-4xl px-6">
        <FadeIn>
          <p className="eyebrow mb-5">Software engineering · Data science · Business</p>
          <h1 className="max-w-4xl font-serif text-4xl italic tracking-[-0.045em] leading-[1.02] text-balance md:text-6xl">
            I build software and make sense of data.
          </h1>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
            I’m Avnish, an engineer studying Data Sciences &amp; Business Analytics
            at ESSEC and CentraleSupélec. I like building useful tools and
            investigating how things work, from predictive models to businesses.
          </p>
        </FadeIn>
        <FadeIn delay={0.16}>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px]">
            <Link href="#work" className="link-underline font-medium">
              Explore my work ↓
            </Link>
            <Link href="#contact" className="link-underline text-muted-foreground hover:text-foreground">
              Get in touch
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
