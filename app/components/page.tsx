import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  Command,
  Layers3,
  Search,
  Sparkles,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const componentNames = [
  "Accordion",
  "Alert",
  "Alert dialog",
  "Aspect ratio",
  "Attachment",
  "Avatar",
  "Badge",
  "Breadcrumb",
  "Bubble",
  "Button",
  "Button group",
  "Calendar",
  "Card",
  "Carousel",
  "Chart",
  "Checkbox",
  "Code block",
  "Collapsible",
  "Combobox",
  "Command",
  "Context menu",
  "Dialog",
  "Direction",
  "Drawer",
  "Dropdown menu",
  "Empty state",
  "Field",
  "Hover card",
  "Input",
  "Input group",
  "Input OTP",
  "Item",
  "Keyboard key",
  "Label",
  "Marker",
  "Menubar",
  "Message",
  "Message scroller",
  "Native select",
  "Navigation menu",
  "Pagination",
  "Popover",
  "Progress",
  "Questionnaire",
  "Radio group",
  "Resizable panels",
  "Scroll area",
  "Select",
  "Separator",
  "Sheet",
  "Sidebar",
  "Skeleton",
  "Slider",
  "Spinner",
  "Switch",
  "Table",
  "Tabs",
  "Textarea",
  "Toast",
  "Toggle",
  "Toggle group",
  "Tooltip",
  "Trace",
];

function SectionHeading({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <span className="mt-0.5 font-mono text-xs text-muted-foreground">
        {number}
      </span>
      <div>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

export default function ComponentsPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2 font-semibold">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Layers3 className="size-4" />
            </span>
            <span>Studio UI</span>
            <Badge variant="secondary" className="ml-1">Components</Badge>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a className="transition-colors hover:text-foreground" href="#primitives">Primitives</a>
            <a className="transition-colors hover:text-foreground" href="#forms">Forms</a>
            <a className="transition-colors hover:text-foreground" href="#inventory">Inventory</a>
          </nav>
          <a href="#inventory" className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border bg-background px-2.5 text-sm font-medium transition-colors hover:bg-muted">
            Browse library <ArrowUpRight className="size-4" />
          </a>
        </div>
      </header>

      <div id="top" className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 sm:pt-20">
        <section className="relative overflow-hidden rounded-3xl border bg-card px-6 py-10 shadow-sm sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-28 size-80 rounded-full bg-primary/5 blur-3xl" />
          <div className="relative max-w-3xl">
            <Badge variant="outline" className="mb-5 gap-1.5 rounded-full px-3 py-1">
              <Sparkles className="size-3.5" />
              A small design system
            </Badge>
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Components that make the interface.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              A working preview of the shadcn/ui library, set in the default
              neutral theme and DM Sans.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#primitives" className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80">
                Explore components <ArrowRight className="size-4" />
              </a>
              <a href="#inventory" className="inline-flex h-9 items-center justify-center rounded-lg border bg-background px-3 text-sm font-medium transition-colors hover:bg-muted">
                View all {componentNames.length} components
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Check className="size-3.5 text-primary" /> Accessible primitives</span>
              <span className="inline-flex items-center gap-2"><Check className="size-3.5 text-primary" /> Tailwind CSS</span>
              <span className="inline-flex items-center gap-2"><Check className="size-3.5 text-primary" /> Ready to customize</span>
            </div>
          </div>
        </section>

        <div id="primitives" className="mt-14 grid gap-8 lg:grid-cols-2">
          <section>
            <SectionHeading number="01" title="Buttons & badges" description="Actions, variants, and compact labels." />
            <Card>
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
                <CardDescription>Use clear labels to keep each action easy to scan.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Button>Primary action <ArrowRight /></Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline" size="icon" aria-label="Search"><Search /></Button>
              </CardContent>
              <CardFooter className="justify-between text-xs text-muted-foreground">
                <span>Button variants</span><span>6 examples</span>
              </CardFooter>
            </Card>
            <div className="mt-4 rounded-xl border bg-card p-5">
              <p className="mb-3 text-sm font-medium">Status badges</p>
              <div className="flex flex-wrap gap-2">
                <Badge>In progress</Badge>
                <Badge variant="secondary">Review</Badge>
                <Badge variant="outline">Draft</Badge>
                <Badge variant="destructive">Needs attention</Badge>
              </div>
            </div>
          </section>

          <section>
            <SectionHeading number="02" title="Feedback & progress" description="Keep people informed as work moves along." />
            <div className="space-y-4">
              <Alert>
                <Bell />
                <AlertTitle>New updates are ready</AlertTitle>
                <AlertDescription>Your workspace has 3 changes to review.</AlertDescription>
              </Alert>
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div><CardTitle>Workspace setup</CardTitle><CardDescription className="mt-1">Your project is nearly ready.</CardDescription></div>
                    <Badge variant="secondary">75%</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Progress value={75} aria-label="Workspace setup progress" />
                  <div className="mt-3 flex justify-between text-xs text-muted-foreground"><span>3 of 4 steps</span><span>Almost there</span></div>
                </CardContent>
              </Card>
              <div className="flex items-center gap-4 rounded-xl border bg-card p-4">
                <AvatarGroup>
                  <Avatar><AvatarFallback>JD</AvatarFallback></Avatar>
                  <Avatar><AvatarFallback>MK</AvatarFallback></Avatar>
                  <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
                </AvatarGroup>
                <div className="min-w-0 flex-1"><p className="text-sm font-medium">Team collaboration</p><p className="text-xs text-muted-foreground">3 people are working on this project</p></div>
                <Button variant="ghost" size="icon" aria-label="Open collaboration"><ArrowUpRight /></Button>
              </div>
            </div>
          </section>

          <section id="forms">
            <SectionHeading number="03" title="Form controls" description="Inputs and preferences, ready for real data." />
            <Card>
              <CardHeader>
                <CardTitle>Profile details</CardTitle>
                <CardDescription>Update the basic information for your account.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="display-name">Display name</Label>
                  <Input id="display-name" placeholder="e.g. Alex Morgan" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input id="email" type="email" defaultValue="alex@example.com" />
                </div>
                <Separator />
                <div className="flex items-center justify-between gap-4">
                  <div><Label htmlFor="notifications">Email notifications</Label><p className="mt-1 text-xs text-muted-foreground">Receive useful product updates.</p></div>
                  <Switch id="notifications" defaultChecked />
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="terms" defaultChecked />
                  <Label htmlFor="terms" className="text-sm font-normal">Send me the monthly product digest</Label>
                </div>
              </CardContent>
              <CardFooter className="justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Save changes</Button>
              </CardFooter>
            </Card>
          </section>

          <section>
            <SectionHeading number="04" title="Choices & navigation" description="A few ways to move through options and content." />
            <Card>
              <CardHeader>
                <CardTitle>Choose a plan</CardTitle>
                <CardDescription>Switch between views or select a preference.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Tabs defaultValue="monthly">
                  <TabsList>
                    <TabsTrigger value="monthly">Monthly</TabsTrigger>
                    <TabsTrigger value="yearly">Yearly</TabsTrigger>
                    <TabsTrigger value="teams">Teams</TabsTrigger>
                  </TabsList>
                  <TabsContent value="monthly" className="pt-3 text-sm text-muted-foreground">Flexible billing, paid monthly.</TabsContent>
                  <TabsContent value="yearly" className="pt-3 text-sm text-muted-foreground">Save 20% with annual billing.</TabsContent>
                  <TabsContent value="teams" className="pt-3 text-sm text-muted-foreground">Shared tools for your whole team.</TabsContent>
                </Tabs>
                <Separator />
                <RadioGroup defaultValue="standard" className="gap-3">
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-3">
                    <RadioGroupItem value="standard" id="standard" />
                    <span className="flex-1"><span className="block text-sm font-medium">Standard</span><span className="text-xs text-muted-foreground">Everything you need to get started</span></span>
                    <span className="text-sm font-medium">$12</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-3">
                    <RadioGroupItem value="pro" id="pro" />
                    <span className="flex-1"><span className="block text-sm font-medium">Professional</span><span className="text-xs text-muted-foreground">More room to grow</span></span>
                    <span className="text-sm font-medium">$24</span>
                  </label>
                </RadioGroup>
              </CardContent>
            </Card>
          </section>

          <section className="lg:col-span-2">
            <SectionHeading number="05" title="Surfaces & loading" description="Cards, placeholders, and small details for polished states." />
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader><div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-muted"><Command className="size-4" /></div><CardTitle>Quick actions</CardTitle><CardDescription>Shortcuts to the things you do most.</CardDescription></CardHeader>
                <CardContent><Button variant="outline" className="w-full justify-between">Open command menu <Command /></Button></CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Recent activity</CardTitle><CardDescription>Just now</CardDescription></CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3"><span className="size-2 rounded-full bg-primary" /><span className="text-sm">Design system created</span><span className="ml-auto text-xs text-muted-foreground">2m</span></div>
                  <div className="flex items-center gap-3"><span className="size-2 rounded-full bg-muted-foreground/40" /><span className="text-sm">Components added</span><span className="ml-auto text-xs text-muted-foreground">1h</span></div>
                  <Separator />
                  <a className="inline-flex items-center gap-1 text-sm font-medium hover:underline" href="#inventory">See all activity <ArrowRight className="size-3.5" /></a>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Loading preview</CardTitle><CardDescription>Skeleton placeholders</CardDescription></CardHeader>
                <CardContent className="flex items-center gap-3"><Skeleton className="size-10 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-2/3" /><Skeleton className="h-3 w-full" /></div></CardContent>
              </Card>
            </div>
          </section>
        </div>

        <section id="inventory" className="mt-16 scroll-mt-24">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><SectionHeading number="06" title="Component inventory" description="The full set installed in this project, ready to import." /></div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground"><span className="font-mono text-foreground">{componentNames.length}</span> components</div>
          </div>
          <div className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {componentNames.map((name, index) => (
                <div key={name} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="font-mono text-[10px] text-muted-foreground/60">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-foreground">{name}</span>
                </div>
              ))}
            </div>
            <Separator className="my-6" />
            <p className="flex items-center gap-2 text-sm text-muted-foreground"><ArrowDownRight className="size-4" /> Import any component from <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">@/components/ui</code></p>
          </div>
        </section>

        <footer className="mt-14 flex flex-col justify-between gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>Studio UI · Component library</span>
          <span>Built with shadcn/ui and Tailwind CSS</span>
        </footer>
      </div>
    </main>
  );
}
