import { Globe2, Leaf, ShieldCheck } from "lucide-react";
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

import { GlobePolaroids } from "@/components/ui/cobe-globe-polaroids";

export default function Home() {
  const authors = [
    {
      name: "Allen Dave Macaspac",
      links: {
        linkedin: "https://www.linkedin.com/in/allen-dave-macaspac-a2a075304",
        facebook: "https://web.facebook.com/allendave.macaspac",
        github: "https://github.com/Maldreeg",
        email: "mailto:allen.dave.macaspac@gmail.com",
      },
    },
    {
      name: "Erin Matthew Panes",
      links: {
        linkedin: "",
        facebook: "",
        github: "",
        email: "",
      },
    },
  ] as const;

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-stone-100 via-emerald-50 to-sky-100">
      <main className="flex-1 p-6 md:p-10">
        <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 rounded-3xl border border-emerald-200/70 bg-white/85 p-6 text-center shadow-xl backdrop-blur md:p-10">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-emerald-800">
          <Leaf className="h-4 w-4" />
          Endangered Animals Atlas
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl">
          Endangered animals mapped around the Globe.
        </h1>
        <p className="max-w-2xl text-sm text-zinc-700 md:text-base">
          Tap the polaroids to learn more about each species. The globe stays central as a hub, with animals orbiting around it.
        </p>
        <div className="flex w-full items-center justify-center py-6">
          <GlobePolaroids className="w-full max-w-2xl" speed={0.0023} />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-600">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1">
            <Globe2 className="h-4 w-4 text-sky-600" />
            Global reach
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Conservation focus
          </span>
        </div>
        </section>
      </main>

      <footer className="w-full border-t border-emerald-200/70 bg-white/60 text-xs text-zinc-600 backdrop-blur">
        <div className="mx-auto w-full max-w-6xl px-6 py-8 md:px-10">
          <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
            <p className="leading-5">
              Sources:{" "}
              <a
                className="font-medium text-zinc-900 underline underline-offset-4"
                href="https://www.worldwildlife.org"
                target="_blank"
                rel="noreferrer"
              >
                worldwildlife.org
              </a>
              {" "}and{" "}
              <a
                className="font-medium text-zinc-900 underline underline-offset-4"
                href="https://unsplash.com"
                target="_blank"
                rel="noreferrer"
              >
                unsplash.com
              </a>
              .
            </p>
            <p className="leading-5">Powered by Next.js, Tailwind CSS, shadcn/ui, and COBE.</p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {authors.map((author) => {
              const socials = [
                { Icon: FaLinkedinIn, label: "LinkedIn", href: author.links.linkedin, external: true },
                { Icon: FaFacebookF, label: "Facebook", href: author.links.facebook, external: true },
                { Icon: FaGithub, label: "GitHub", href: author.links.github, external: true },
                {
                  Icon: HiOutlineMail,
                  label: "Email",
                  href: author.links.email ? `mailto:${author.links.email}` : "",
                  external: false,
                },
              ] as const;

              return (
                <div
                  key={author.name}
                  className="rounded-2xl border border-zinc-200 bg-white/70 p-4"
                >
                  <p className="text-sm font-semibold text-zinc-900">{author.name}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {socials.map(({ Icon, label, href, external }) => {
                      const isEnabled = Boolean(href);

                      const className = isEnabled
                        ? "inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50"
                        : "inline-flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-300";

                      return isEnabled ? (
                        <a
                          key={label}
                          href={href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noreferrer" : undefined}
                          aria-label={`${author.name} on ${label}`}
                          title={label}
                          className={className}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          key={label}
                          type="button"
                          disabled
                          aria-label={`${label} link not set for ${author.name}`}
                          title="Add link"
                          className={className}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 border-t border-zinc-200 pt-4 text-center text-[0.7rem] text-zinc-500">
            <p>© 2026 Allen Dave Macaspac, Erin Matthew Panes. Built with React.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
