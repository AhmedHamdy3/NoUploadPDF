import { ArrowDown, Check, FileText, LockKeyhole, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ToolCard } from "@/components/tool-card";
import { toolGroups, tools } from "@/lib/tool-registry";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-stone-200/70 bg-white/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <Link href="/" aria-label="NoUploadPDF home" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-stone-800">
            <span className="flex size-9 items-center justify-center rounded-lg bg-teal-800 text-white"><FileText size={20} strokeWidth={1.7} aria-hidden="true" /></span>
            <span>NoUpload<span className="text-teal-800">PDF</span></span>
          </Link>
          <span className="flex items-center gap-2 text-xs font-medium text-stone-500"><LockKeyhole size={14} aria-hidden="true" /><span className="hidden sm:inline">Private by design</span></span>
        </div>
      </header>
      <main>
        <section className="mx-auto max-w-4xl px-6 pb-16 pt-20 text-center sm:pb-20 sm:pt-24">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-900/10 bg-teal-50 px-3.5 py-1.5 text-xs font-medium text-teal-800"><span className="size-1.5 rounded-full bg-teal-600" />A little less uploading. A lot more privacy.</div>
          <h1 className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-stone-800 sm:text-6xl">Your files never leave<br className="hidden sm:block" /> <span className="text-teal-800">your computer</span></h1>
          <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-stone-500">Everyday PDF tools, without the upload. A free toolbox that will work right in your browser, keeping your documents yours.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-2 text-xs text-stone-600">
            {["No uploads", "No sign-up", "Free"].map((point) => (
              <span key={point} className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1.5">
                <Check size={14} className="text-teal-700" aria-hidden="true" />{point}
              </span>
            ))}
          </div>
          <a href="#tools" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-teal-800 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800">Explore the toolbox <ArrowDown size={16} aria-hidden="true" /></a>
        </section>
        <section aria-labelledby="how-it-works-heading" className="mx-auto max-w-6xl px-6 pb-16 sm:pb-20">
          <div className="rounded-2xl border border-stone-200 bg-white/70 px-5 py-5 sm:flex sm:items-center sm:gap-8 sm:px-6">
            <h2 id="how-it-works-heading" className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-800">How it works</h2>
            <ol className="mt-4 grid flex-1 gap-4 sm:mt-0 sm:grid-cols-3 sm:gap-6">
              {["Choose a PDF", "Your browser does the work", "Download the finished file"].map((step, index) => (
                <li key={step} className="flex items-center gap-3 text-sm font-medium text-stone-700">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-semibold text-teal-800" aria-hidden="true">{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="tools" aria-labelledby="tools-heading" className="mx-auto max-w-6xl scroll-mt-8 px-6 pb-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-800">The toolbox</p><h2 id="tools-heading" className="text-2xl font-semibold tracking-tight text-stone-800">Small tools. Big possibilities.</h2></div>
            <p className="text-xs text-stone-500">{tools.length} tools in the making</p>
          </div>
          <div className="space-y-8">
            {toolGroups.map((group) => (
              <section key={group} aria-labelledby={`tools-${group.toLowerCase()}`}>
                <h3 id={`tools-${group.toLowerCase()}`} className="mb-4 text-sm font-semibold tracking-wide text-stone-600">{group}</h3>
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {tools.filter((tool) => tool.group === group).map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
                </ul>
              </section>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-teal-900/10 bg-teal-50/60 p-6 sm:flex-row sm:items-center sm:gap-5">
            <ShieldCheck size={28} strokeWidth={1.5} className="shrink-0 text-teal-800" aria-hidden="true" />
            <div><h2 className="text-sm font-semibold text-stone-800">Your documents are your business.</h2><p className="mt-1 text-sm leading-6 text-stone-500">We’re building every tool to process files on your device. No uploads, no server-side PDF processing.</p></div>
          </div>
        </section>
      </main>
      <footer className="border-t border-stone-200/70"><div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-6 py-7 text-xs text-stone-500"><p>© NoUploadPDF</p><p>Made for your PDFs. Built around your privacy.</p></div></footer>
    </div>
  );
}
