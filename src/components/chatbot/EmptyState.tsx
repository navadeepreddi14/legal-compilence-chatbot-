"use client"

import React from "react"
import { Scale } from "lucide-react"

const examples = [
  "What records should I keep after registering a company?",
  "Which clauses should I review in a supplier agreement?",
  "What details belong in a privacy notice?",
]

export const EmptyState: React.FC = () => (
  <section aria-labelledby="chat-welcome" className="mx-auto my-auto max-w-xl px-5 py-8">
    <Scale aria-hidden="true" className="mb-5 h-9 w-9 text-foreground" />
    <h2 id="chat-welcome" className="text-2xl font-semibold tracking-tight">
      What is your startup working on?
    </h2>
    <p className="mt-3 text-sm leading-6 text-muted-foreground">
      Include your country or state and business type. Leave out names, account numbers and confidential details.
    </p>
    <h3 className="mb-3 mt-6 text-sm font-semibold">Example questions</h3>
    <ul className="divide-y rounded-xl border bg-background px-4">
      {examples.map(question => (
        <li key={question} className="py-3 text-sm leading-6">{question}</li>
      ))}
    </ul>
    <p className="mt-5 border-l-2 border-current pl-3 text-sm leading-6 text-muted-foreground">
      Responses may be incomplete or outdated. Check official guidance or ask a qualified adviser before acting.
    </p>
  </section>
)
