import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Layers3,
  Lightbulb,
  type LucideIcon,
  Palette,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const cards: {
  title: string;
  description: string;
  label: string;
  href: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Find your direction",
    description:
      "Start with a clear path. Explore ideas, shape a plan, and take the next step with confidence.",
    label: "Explore the guide",
    href: "/components",
    icon: Compass,
  },
  {
    title: "Make something new",
    description:
      "Turn a spark into a first draft. Keep it simple, experiment freely, and see where your curiosity takes you.",
    label: "Start creating",
    href: "/components",
    icon: WandSparkles,
  },
  {
    title: "Build your toolkit",
    description:
      "Browse thoughtful building blocks that help your next project come together, one useful detail at a time.",
    label: "View the toolkit",
    href: "/components",
    icon: Layers3,
  },
  {
    title: "Gather inspiration",
    description:
      "A little inspiration can change everything. Collect references, follow a new thread, and give good ideas room to grow.",
    label: "Get inspired",
    href: "/components",
    icon: Lightbulb,
  },
  {
    title: "Learn as you go",
    description:
      "Practical notes and friendly starting points for every stage of the process.",
    label: "Read the notes",
    href: "/components",
    icon: BookOpen,
  },
  {
    title: "Add a little color",
    description:
      "Explore palettes, patterns, and small visual choices that make a project feel like yours.",
    label: "Explore color",
    href: "/components",
    icon: Palette,
  },
  {
    title: "Keep it flowing",
    description:
      "Find a rhythm that works for you. Break big goals into small, satisfying steps and celebrate your progress along the way.",
    label: "See what’s possible",
    href: "/components",
    icon: Sparkles,
  },
];

export default function Home() {
  return (
    <main className="flex-1 bg-muted/30 px-6 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="mb-3 text-sm font-semibold tracking-wide text-primary">
            A place to begin
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Make room for what’s next.
          </h1>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Find a fresh idea, pick up a new skill, or follow a path that feels
            like you.
          </p>
        </div>

        <section
          aria-label="Explore ways to get started"
          className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {cards.map(({ title, description, label, href, icon: Icon }) => (
            <Card
              key={title}
              className="h-full min-h-64 border-border/80 bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <CardHeader className="gap-4">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <CardTitle className="text-lg font-semibold tracking-tight">
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-6">
                <p className="text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
                <Button
                  nativeButton={false}
                  className="mt-auto w-fit"
                  render={<Link href={href} />}
                >
                  {label}
                  <ArrowUpRight aria-hidden="true" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>
    </main>
  );
}
