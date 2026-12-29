import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-svh items-center bg-navy text-white">
      <div className="shell relative z-10 py-32">
        <h1 className="text-title">This page isn't here.</h1>
        <p className="mt-5 max-w-md text-lead text-white/85">The link may be old. You can start again from the home page.</p>
        <div className="mt-8"><ButtonLink href="/" arrow>Go to the home page</ButtonLink></div>
      </div>
    </section>
  );
}
