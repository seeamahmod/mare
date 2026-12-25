import { useState } from "react";
import { Frame } from "../components/Img";
import { JobForm } from "../components/JobForm";
import { PageHead } from "../components/PageHead";
import { perks, roles } from "../data/careers";

export function CareersPage() {
  const [role, setRole] = useState(roles[0].id);
  return (
    <>
      <PageHead title="Work somewhere that reads the small print" current="Careers" intro="Three open roles in a small team. We hire for patience and good questions, and teach the rest." />
      <section aria-labelledby="roles" className="wrap pb-20 lg:pb-[120px]">
        <h2 id="roles" className="display-2 mb-10">Open roles</h2>
        {roles.map((item) => (
          <article key={item.id} className="grid gap-6 border-t-2 border-wine py-10 lg:grid-cols-[340px_1fr_auto] lg:gap-14 lg:py-14">
            <div>
              <h3 className="title-lg">{item.title}</h3>
              <p className="mt-3 text-small font-medium text-muted">{item.place} · {item.hours}</p>
            </div>
            <div className="max-w-[620px]">
              <p className="text-body text-muted">{item.text}</p>
              <ul className="mt-5 flex list-disc flex-col gap-2 pl-5 font-medium marker:text-wine">
                {item.needs.map((need) => (
                  <li key={need}>{need}</li>
                ))}
              </ul>
            </div>
            <a href="#apply" onClick={() => setRole(item.id)} aria-label={`Apply for ${item.title}`} className="flex min-h-[52px] items-center justify-center self-start border-2 border-wine px-7 text-small caps text-wine transition-colors hover:bg-wine hover:text-white">
              Apply
            </a>
          </article>
        ))}
      </section>
      <section aria-labelledby="perks" className="section-y bg-wine text-white">
        <div className="wrap grid gap-10 lg:grid-cols-4 lg:gap-12">
          <h2 id="perks" className="display-2">What you can expect</h2>
          {perks.map((perk) => (
            <div key={perk.title} className="border-t-2 border-white/20 pt-6">
              <h3 className="title-md">{perk.title}</h3>
              <p className="mt-3 text-body text-rose">{perk.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="apply" aria-labelledby="apply-title" className="section-y scroll-mt-10">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16 desk:grid-cols-[1fr_600px] desk:gap-24">
          <div className="flex flex-col gap-8">
            <h2 id="apply-title" className="display-2">Write to us</h2>
            <p className="max-w-[460px] text-lead text-muted">No CV upload and no cover letter in three paragraphs. A few lines are enough to know if we should have a coffee.</p>
            <Frame name="pink-armchair-room" alt="Pink armchair in a sunny white room" sizes="(min-width: 1024px) 420px, 100vw" className="arch hidden h-[420px] w-[320px] lg:block" />
          </div>
          <JobForm role={role} onRole={setRole} />
        </div>
      </section>
    </>
  );
}
