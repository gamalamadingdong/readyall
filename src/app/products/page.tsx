import type { Metadata } from "next";
import { LcEntryLink } from "@/components/LcEntryLink";

export const metadata: Metadata = {
  title: "Apps — ReadyAll",
  description: "Explore ReadyAll Training, its PM5 connectivity library, and shared rowing standards.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="text-3xl font-bold">Apps</h1>
      <p className="mt-4 text-neutral-600 dark:text-neutral-400">
        ReadyAll Training is the athlete and coach application in the ReadyAll ecosystem.
        Use the hub to learn about rowing and shared standards like RWN, then put them
        to work in your training.
      </p>

      <div className="mt-6 rounded-lg border border-neutral-200 dark:border-neutral-800 p-5">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Current emphasis: improve real-world utility first, then iterate with
          community feedback across all three ReadyAll pillars: knowledge,
          apps/tools, and standards.
        </p>
      </div>

      <div className="mt-12 grid gap-12">
        <section id="logbook-companion">
          <h2 className="text-2xl font-semibold">ReadyAll Training</h2>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">
            Plan training blocks, create and log workouts, and analyze performance.
            Connect your Concept2 Online Logbook or PM5. Coaches can assign workouts
            and manage their teams in the same app.
          </p>
          <ul className="mt-4 list-disc pl-6 text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
            <li>Concept2 workout sync and reconciliation</li>
            <li>Rowing Workout Notation (RWN) parsing and structured workout data</li>
            <li>Template-based workout categorization and repeatable programming</li>
            <li>Athlete + coach workflows with roster-aware team management</li>
          </ul>
          <LcEntryLink className="mt-4 inline-block rounded-md readyall-training-link px-6 py-2">
            Open ReadyAll Training →
          </LcEntryLink>
        </section>

        <section id="erglink">
          <h2 className="text-2xl font-semibold">ErgLink</h2>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">
            The connectivity library ReadyAll Training uses to communicate with
            nearby Concept2 PM5 monitors over Bluetooth.
          </p>
          <ul className="mt-4 list-disc pl-6 text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
            <li>PM5 Bluetooth connection workflows</li>
            <li>Live workout data from the monitor</li>
            <li>Interval setup for erg workouts</li>
          </ul>
        </section>

        <section id="platform-components">
          <h2 className="text-2xl font-semibold">Shared Platform Components</h2>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">
            Beyond app surfaces, ReadyAll includes common foundations used
            across training and coaching workflows.
          </p>
          <ul className="mt-4 list-disc pl-6 text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
            <li>Rowing Workout Notation (RWN) as a shared workout language</li>
            <li>Workout templates for repeatable sessions and progression</li>
            <li>Coaching + roster management for squad operations</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
