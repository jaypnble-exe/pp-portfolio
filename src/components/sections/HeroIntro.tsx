import { hero } from "@/data/copy";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";

const STATS = [
  [profile.stats.apps, "Apps"],
  [profile.stats.projects, "Projects"],
  [profile.stats.years, "Years"],
  [profile.stats.rating, "Avg rating"],
];

/** Hero left column: headline, one line about Pejay, two CTAs and (static hero only) stats. */
export function HeroIntro({ showStats = true }: { showStats?: boolean }) {
  return (
    <div className="animate-rise">
      <h1 className="text-[clamp(42px,5.6vw,80px)] leading-[.98] font-extrabold tracking-display">
        {hero.headline}
      </h1>
      <p className="mt-[22px] text-[17px] font-medium text-muted xs:text-[19px]">
        <b className="text-text">{profile.name}</b>, {profile.role.toLowerCase()}
        <span className="block">{profile.tagline}</span>
      </p>
      {profile.available && <p className="mt-1.5 text-sm text-muted">{hero.availability}</p>}
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="#apps" size="lg">
          {hero.primary} <span aria-hidden="true">↓</span>
        </Button>
        <Button href="#contact" size="lg" variant="secondary">
          {hero.secondary}
        </Button>
      </div>
      {showStats && (
        <dl className="mt-[46px] flex flex-wrap gap-7">
          {STATS.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-[13px] text-muted">{label}</dt>
              <dd className="text-[28px] font-extrabold tracking-[-0.03em]">{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
