import { brands } from "@/components/ui/BrandIcon";

type Brand = (typeof brands)[number];

/** One endless row of icon tiles. The list is doubled so the -50% loop is seamless. */
function Row({ items, reverse = false }: { items: Brand[]; reverse?: boolean }) {
  return (
    <div className="marquee overflow-hidden">
      <ul className={`marquee-track flex w-max gap-3 md:gap-4 ${reverse ? "reverse" : ""}`}>
        {[...items, ...items].map(({ name, Icon }, i) => (
          <li
            key={i}
            title={name}
            aria-hidden={i >= items.length}
            className="group grid size-16 shrink-0 place-items-center rounded-2xl border border-line bg-white transition-colors duration-500 hover:border-black md:size-20 md:rounded-[22px]"
          >
            <Icon className="size-7 transition-transform duration-700 ease-expo group-hover:scale-115 md:size-9" />
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Compact tech strip: two rows of logos drifting in opposite directions, in original brand colours. */
export default function TechStack() {
  const second = [...brands.slice(10), ...brands.slice(0, 10)];
  return (
    <section data-theme="light" aria-label="Technology we use" className="bg-white py-16 md:py-24">
      <p data-reveal className="eyebrow mb-10 text-center text-muted md:mb-12">
        Built with tools the world trusts
      </p>
      <div className="space-y-3 md:space-y-4">
        <Row items={brands} />
        <Row items={second} reverse />
      </div>
    </section>
  );
}
