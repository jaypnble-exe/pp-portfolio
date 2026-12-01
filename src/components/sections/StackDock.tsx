import { headings } from "@/data/copy";
import { stack } from "@/data/stack";
import { Reveal } from "@/components/ui/Reveal";
import { StackLogo } from "@/components/ui/StackLogo";

/** Tech stack: one column per category, each tool with a monochrome logo. */
export function StackDock() {
  return (
    <section id="stack" className="pt-[100px] xs:pt-[130px]">
      <div className="site-wrap">
        <Reveal>
          <h2 className="mb-10 text-[clamp(32px,4.4vw,56px)] leading-none font-extrabold tracking-heading text-balance">
            {headings.stack}
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-8 desk:grid-cols-4">
          {stack.map((group, i) => (
            <Reveal key={group.title} index={i}>
              <h3 className="mb-4 text-sm font-semibold text-muted">{group.title}</h3>
              <ul className="grid gap-3">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-2.5 text-[15px] font-bold xs:gap-3 xs:text-[17px]"
                  >
                    <span className="grid size-5 flex-none place-items-center font-mono text-[11px] text-muted xs:size-6 [&_svg]:size-4 xs:[&_svg]:size-5">
                      <StackLogo item={item} />
                    </span>
                    {item.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
