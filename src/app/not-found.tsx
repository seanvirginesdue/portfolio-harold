import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[80svh] flex-col items-center justify-center pt-24 text-center">
      <h1 className="type-section">This page doesn&apos;t exist.</h1>
      <p className="type-lead mt-5 text-muted">The link may be old, or the address may have a typo.</p>
      <ButtonLink href="/" className="mt-8">
        Go to the home page
      </ButtonLink>
    </section>
  );
}
