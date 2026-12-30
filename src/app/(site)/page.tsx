
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Compass,
  Lightbulb,
  Terminal,
} from "lucide-react";
import { getAllPosts, getTagCounts } from "@/lib/posts";

const focusAreas = [
  {
    number: "01",
    icon: Code2,
    title: "Web development",
    description:
      "Exploring how websites are designed, structured and built with modern frontend technologies.",
    topics: ["HTML & CSS", "JavaScript", "React", "Next.js"],
  },
  {
    number: "02",
    icon: Terminal,
    title: "Learning through code",
    description:
      "Sharing programming concepts, practical exercises, debugging experiences and lessons from building projects.",
    topics: ["Programming", "Problem solving", "Git"],
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Projects & ideas",
    description:
      "Documenting personal projects, creative experiments and the process of turning ideas into working solutions.",
    topics: ["Project notes", "Experiments", "Reflections"],
  },
];

const learningSteps = [
  {
    number: "01",
    title: "Explore",
    description:
      "I start by learning a new concept, understanding why it matters and exploring how it works.",
  },
  {
    number: "02",
    title: "Build",
    description:
      "I put what I learn into practice through small exercises and projects that challenge me.",
  },
  {
    number: "03",
    title: "Reflect",
    description:
      "I document what worked, what did not and what I want to understand better next time.",
  },
];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);
  const tags = getTagCounts().slice(0, 8);

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="border-b border-outline/70">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-outline bg-white/70 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Personal developer journal
              </span>
            </div>

            <p className="mb-4 text-sm font-semibold text-secondary">
              Welcome to my corner of the internet.
            </p>

            <h1 className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-[-0.055em] text-primary sm:text-6xl lg:text-[4.5rem]">
              Hello, I&apos;m Nadine.
              <span className="mt-2 block text-secondary">
                I build, learn and share.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-foreground/75 sm:text-lg">
              I&apos;m an Information Technology student interested in
              software development and technology. This journal is where
              I document what I&apos;m learning, share the projects I
              build and reflect on the challenges that help me grow.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/blog"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white transition hover:bg-primary-container"
              >
                Explore the journal
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/about"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-outline bg-white/70 px-7 py-3 text-sm font-semibold text-primary transition hover:border-primary hover:bg-white"
              >
                More about me
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 gap-5 border-t border-outline pt-6">
              <div>
                <p className="text-sm font-bold text-primary">
                  Learning by building
                </p>
                <p className="mt-1 text-xs leading-6 text-muted">
                  Turning concepts into practical experience.
                </p>
              </div>
              <div>
                <p className="text-sm font-bold text-primary">
                  Sharing the process
                </p>
                <p className="mt-1 text-xs leading-6 text-muted">
                  Recording lessons, progress and discoveries.
                </p>
              </div>
            </div>
          </div>

          {/* DEVELOPER PROFILE PANEL */}
          <div className="mx-auto w-full max-w-xl lg:ml-auto">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-code-surface shadow-[0_24px_70px_-30px_rgba(6,75,76,0.45)]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F47A55]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFBE45]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#78A66A]" />
                </div>
                <span className="font-mono text-xs text-white/55">
                  my-journey.ts
                </span>
                <Terminal size={17} className="text-white/50" />
              </div>

              <div className="overflow-x-auto p-5 sm:p-7">
                <div className="min-w-[260px] font-mono text-[13px] leading-7 sm:text-sm">
                  <p className="text-white/35">
                    {"// A little about my journey"}
                  </p>
                  <p className="mt-4">
                    <span className="text-[#F47A55]">const</span>{" "}
                    <span className="text-[#DDF1F8]">developer</span>{" "}
                    <span className="text-white">= {"{"}</span>
                  </p>

                  <div className="pl-5">
                    <p>
                      <span className="text-[#8BC7BB]">name</span>
                      <span className="text-white">: </span>
                      <span className="text-[#FFBE8A]">&quot;Nadine&quot;</span>
                      <span className="text-white">,</span>
                    </p>
                    <p>
                      <span className="text-[#8BC7BB]">field</span>
                      <span className="text-white">: </span>
                      <span className="text-[#FFBE8A]">
                        &quot;Information Technology&quot;
                      </span>
                      <span className="text-white">,</span>
                    </p>
                    <p>
                      <span className="text-[#8BC7BB]">interests</span>
                      <span className="text-white">: [</span>
                    </p>
                    <div className="pl-5 text-[#FFBE8A]">
                      <p>&quot;Web development&quot;,</p>
                      <p>&quot;Programming&quot;,</p>
                      <p>&quot;Creative ideas&quot;</p>
                    </div>
                    <p className="text-white">],</p>
                    <p>
                      <span className="text-[#8BC7BB]">goal</span>
                      <span className="text-white">: </span>
                      <span className="text-[#FFBE8A]">
                        &quot;Keep learning&quot;
                      </span>
                    </p>
                  </div>

                  <p className="text-white">{"};"}</p>
                  <p className="mt-5 text-white/35">
                    {"// The journey continues..."}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1 border-t border-white/10 bg-white/[0.04] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm font-semibold text-white">
                  Always learning.
                </span>
                <span className="text-xs text-white/55">
                  One project at a time.
                </span>
              </div>
            </div>

            <p className="mt-4 text-center text-xs leading-6 text-muted">
              A work in progress, just like every developer.
            </p>
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
                Read and discover
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Latest articles
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                Notes, project updates, tutorials and lessons from my
                journey into software development.
              </p>
            </div>

            <Link
              href="/blog"
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-primary transition hover:text-secondary"
            >
              View all articles
              <ArrowRight size={17} />
            </Link>
          </div>

          {posts.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <article
                  key={post.slug}
                  className="group flex h-full flex-col rounded-2xl border border-outline/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_45px_-28px_rgba(6,75,76,0.45)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-surface-bright px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                      Article {String(index + 1).padStart(2, "0")}
                    </span>
                    <BookOpen size={18} className="text-secondary" />
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Link
                        key={tag}
                        href={`/tags/${encodeURIComponent(
                          tag.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
                        )}`}
                        className="text-xs font-medium text-muted transition hover:text-secondary"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>

                  <p className="mt-4 text-xs font-medium text-muted">
                    {formatDate(post.date)} · {post.readingTime} min read
                  </p>

                  <h3 className="mt-3 text-xl font-bold leading-snug text-primary transition group-hover:text-secondary">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                    {post.description}
                  </p>

                  <div className="mt-7 border-t border-outline/70 pt-5">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-primary transition group-hover:gap-3 group-hover:text-secondary"
                    >
                      Read article
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-outline bg-white/60 px-6 py-12 text-center">
              <BookOpen className="mx-auto text-secondary" size={30} />
              <h3 className="mt-4 text-lg font-bold text-primary">
                New articles are on the way.
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted">
                I&apos;m working on notes and stories to share here.
                Check back soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* WHAT YOU WILL FIND */}
      <section className="border-y border-outline/70 bg-white/55 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
              What this journal is about
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Curiosity, code and continuous growth.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              Technology is a journey of asking questions, trying things
              out and learning from experience. These are some of the
              subjects I enjoy exploring and sharing.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area) => {
              const Icon = area.icon;

              return (
                <div
                  key={area.number}
                  className="rounded-2xl border border-outline/80 bg-white p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-secondary">
                      {area.number}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-bright text-primary">
                      <Icon size={21} />
                    </div>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-primary">
                    {area.title}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-sm leading-7 text-muted">
                    {area.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {area.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-outline px-3 py-1.5 text-xs font-medium text-foreground/75"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING PROCESS */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
                My learning process
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Learn it. Build it. Share it.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted sm:text-base">
                I believe the best way to understand technology is to
                practise it. This journal helps me keep track of that
                process, one lesson and one project at a time.
              </p>

              <Link
                href="/blog"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:text-secondary"
              >
                Follow my progress
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="space-y-0">
              {learningSteps.map((step) => (
                <div
                  key={step.number}
                  className="grid grid-cols-[48px_1fr] gap-5 border-b border-outline py-6 first:pt-0 last:border-0"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-7 text-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TOPICS */}
      <section className="bg-surface-bright/70 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
                Browse by subject
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Explore topics
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                Find articles about the technologies, ideas and skills
                covered in this journal.
              </p>
            </div>

            <Link
              href="/tags"
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-primary transition hover:text-secondary"
            >
              All topics
              <ArrowRight size={17} />
            </Link>
          </div>

          {tags.length > 0 ? (
            <div className="mt-9 flex flex-wrap gap-3">
              {tags.map((tag) => (
                <Link
                  key={tag.slug}
                  href={`/tags/${tag.slug}`}
                  className="inline-flex items-center gap-3 rounded-full border border-outline bg-white px-5 py-3 text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary hover:text-white"
                >
                  {tag.name}
                  <span className="rounded-full bg-surface-bright px-2 py-0.5 text-xs text-primary">
                    {tag.count}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-8 text-sm text-muted">
              Topics will appear here as articles are published.
            </p>
          )}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid overflow-hidden rounded-3xl bg-primary lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl px-7 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFBE8A]">
                A little more about me
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Behind every project is a learning story.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">
                I&apos;m Nadine, an IT student building my knowledge
                through coursework, practical projects and personal
                experiments. I created this space to share my progress,
                keep a record of what I discover and connect with others
                who enjoy learning and creating with technology.
              </p>

              <Link
                href="/about"
                className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-primary transition hover:bg-surface-bright"
              >
                Get to know me
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="hidden min-w-[240px] items-center justify-center border-l border-white/15 px-10 lg:flex">
              <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/25 bg-white/10">
                <Compass size={64} strokeWidth={1.1} className="text-[#FFBE8A]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="border-t border-outline/70 bg-white/55 py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
              Let&apos;s connect
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              Have an idea or want to talk about technology?
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              I&apos;d be happy to hear from you. Let&apos;s share ideas,
              experiences and opportunities to learn.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-secondary px-7 py-3 text-sm font-bold text-white transition hover:bg-primary"
          >
            Get in touch
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
