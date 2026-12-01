import { headings } from "@/data/copy";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";

/** Services as a ruled 3×2 list (2 columns on tablets, 1 on phones). */
export function Services() {
  return (
    <section id="services" className="pt-[100px] xs:pt-[130px]">
      <div className="site-wrap">
        <Reveal>
          <h2 className="mb-10 text-[clamp(32px,4.4vw,56px)] leading-none font-extrabold tracking-heading text-balance">
            {headings.services}
          </h2>
        </Reveal>
        <ul className="grid gap-x-10 xs:grid-cols-2 desk:grid-cols-3">
          {services.map(({ title, subtitle, icon: Icon }, i) => (
            <li key={title} className="border-t border-line">
              <Reveal index={i} className="flex gap-4 py-6">
                <Icon
                  className="mt-0.5 size-5 flex-none text-muted"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-lg leading-snug font-bold tracking-[-0.02em]">{title}</h3>
                  <p className="mt-1 text-sm text-muted">{subtitle}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
