import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/forms/ContactForm";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { legalPages } from "@/content/legal";
import { pages } from "@/content/pages";
import { business, contact, LEGAL_REVIEWED, TERMS_VERSION } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ page: string }> };

export const generateMetadata = async ({ params }: Props) => ({ title: (pages[(await params).page] ?? legalPages[(await params).page])?.label });

export default async function ContentPage({ params }: Props) {
  const { page: slug } = await params;
  const page = pages[slug] ?? legalPages[slug];
  const legal = slug in legalPages;
  if (!page) notFound();

  return (
    <article className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className={cn("mx-auto", slug === "contact" ? "max-w-6xl" : "max-w-3xl")}>
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{page.label}</p>
          <h1 className="mt-4 text-4xl font-light tracking-tighter sm:text-6xl">{page.title}</h1>
        </Reveal>
        <div className="mt-12">
          <Prose body={page.body} accordion={page.accordion} />
        </div>
        {slug === "contact" && (
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <ContactForm />
            <Reveal className="lg:sticky lg:top-24">
              <dl className="mt-12 rounded-2xl border p-6 sm:p-8">
                {Object.entries(contact).map(([label, value]) => (
                  <div key={label} className="border-b py-5 first:pt-0 last:border-0 last:pb-0">
                    <dt className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{label}</dt>
                    <dd className="mt-2 break-words text-xl">{value || "To be announced"}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        )}
        {legal && (
          <Reveal className="mt-12">
            {!LEGAL_REVIEWED && <p className="mb-6 rounded-xl border border-foreground p-4 text-sm">Draft: these terms are awaiting legal review.</p>}
            <dl className="border-t text-sm">
              {Object.entries({ ...business, Email: contact.Email, "Telephone/WhatsApp": contact["Telephone/WhatsApp"] }).map(([label, value]) => (
                <div key={label} className="flex flex-wrap justify-between gap-4 border-b py-3">
                  <dt className="uppercase tracking-widest">{label}</dt>
                  <dd className="text-muted-foreground">{value || "To be announced"}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-muted-foreground">Version {TERMS_VERSION}</p>
          </Reveal>
        )}
        {page.cta && (
          <Reveal>
            <Link href={page.cta.href} className="mt-12 inline-block rounded-xl bg-primary px-8 py-3 text-primary-foreground hover:opacity-80">{page.cta.label}</Link>
          </Reveal>
        )}
      </div>
    </article>
  );
}
