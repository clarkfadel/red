import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export function CtaBand() {
  return (
    <section className="bg-red text-white">
      <div className="shell flex flex-col gap-8 py-16 sm:py-20 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[0.72rem] font-bold tracking-[0.16em] text-white/75 uppercase">Project enquiries</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-bold tracking-[-0.03em] sm:text-5xl">
            Let’s engineer
            <br />a better envelope.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn-light">
            Start a project <ArrowRight size={16} />
          </Link>
          <Link href="/projects" className="btn-ghost-light">
            See our experience
          </Link>
        </div>
      </div>
    </section>
  );
}
