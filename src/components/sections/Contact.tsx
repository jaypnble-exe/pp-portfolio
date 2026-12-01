import { ArrowRight } from "lucide-react";
import { headings } from "@/data/copy";
import { contacts } from "@/data/profile";
import { IPhone } from "@/components/device/IPhone";
import { LockScreen } from "@/components/screens/LockScreen";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="pt-[100px] xs:pt-[130px]">
      <div className="site-wrap grid items-center gap-[50px] pb-[60px] desk:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <h2 className="text-[clamp(40px,5vw,68px)] leading-[.98] font-extrabold tracking-display text-balance">
            {headings.contact}
          </h2>
          <p className="mt-4 text-[17px] text-muted">{headings.contactNote}</p>
          <ul className="mt-8 grid max-w-[460px] border-t border-line">
            {contacts.map(({ label, hint, href, icon: Icon, external, download }) => (
              <li key={hint + label} className="border-b border-line">
                <a
                  href={href}
                  download={download}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center gap-4 px-1 py-4 transition-colors"
                >
                  <Icon
                    className="size-5 flex-none text-muted transition-colors group-hover:text-text"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <b className="block truncate text-base">{label}</b>
                    <span className="text-xs text-muted">{hint}</span>
                  </span>
                  <ArrowRight
                    className="ml-auto size-4 flex-none text-muted transition group-hover:translate-x-1 group-hover:text-text"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal
          index={1}
          className="grid place-items-center [--lock-w:240px] perspective-[1400px] xs:[--lock-w:290px]"
        >
          <div style={{ transform: "rotateY(12deg) rotateX(4deg)", transformStyle: "preserve-3d" }}>
            <IPhone
              width="var(--lock-w)"
              showTime={false}
              label="iPhone lock screen with a new project enquiry"
            >
              <LockScreen />
            </IPhone>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
