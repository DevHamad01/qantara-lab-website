import Button from "@/components/ui/Button";
import Stretch from "@/components/ui/Stretch";

export default function NotFound() {
  return (
    <main data-theme="dark" className="flex min-h-svh flex-col justify-between bg-black pt-40 text-white">
      <div className="container-x">
        <p className="eyebrow text-white/50">Error 404</p>
        <h1 className="t-h2 mt-6 max-w-[14ch]">
          This page took a <span className="serif">wrong turn.</span>
        </h1>
        <p className="lead mt-6 max-w-[40ch] text-white/60">
          The link may be broken or the page may have moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/" variant="light">Back to home</Button>
          <Button href="/work" variant="outline-light">See our work</Button>
        </div>
      </div>
      <div className="container-x mt-16 pb-6">
        <Stretch className="text-white/10">404</Stretch>
      </div>
    </main>
  );
}
