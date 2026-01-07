import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex h-16 items-center justify-between border-b border-border px-6 lg:px-12">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Zap className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight">PostMaker AI</span>
        </div>
        <nav className="flex gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Login
          </Link>
          <Link href="/dashboard">
            <Button size="sm">Get Started</Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <section className="mx-auto flex max-w-[980px] flex-col items-center gap-2 py-24 text-center md:py-32 lg:py-40">
          <div className="rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-sm font-medium text-neutral-600 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
            ✨ Redesigned for productivity
          </div>
          <h1 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl lg:leading-[1.1]">
            Create viral social posts <br className="hidden sm:inline" />
            with{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Power & Precision
            </span>
          </h1>
          <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
            The professional suite for social media management. Generate,
            schedule, and analyze your content across all platforms.
          </p>
          <div className="flex gap-4 mt-8">
            <Link href="/dashboard">
              <Button size="lg" className="h-12 px-8 text-base">
                Go to Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link
              href="https://github.com/shadcn-ui/ui"
              target="_blank"
              rel="noreferrer"
            >
              <Button
                variant="outline"
                size="lg"
                className="h-12 px-8 text-base"
              >
                View Documentation
              </Button>
            </Link>
          </div>
        </section>

        <section className="container mx-auto grid gap-8 px-4 py-12 md:grid-cols-3 lg:gap-12 lg:py-24">
          {[
            {
              title: "AI Generation",
              desc: "Create engaging content tailored to your brand voice.",
            },
            {
              title: "Multi-Platform",
              desc: "Publish to LinkedIn, Twitter, Facebook, and Instagram seamlessly.",
            },
            {
              title: "Analytics",
              desc: "Track performance and optimize your strategy with real-time data.",
            },
          ].map((item, i) => (
            <div key={i} className="rounded-2xl border bg-card p-8 shadow-sm">
              <h3 className="mb-2 text-xl font-bold">{item.title}</h3>
              <p className="text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by Antigravity. The source code is available on{" "}
            <a href="#" className="font-medium underline underline-offset-4">
              GitHub
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  );
}
