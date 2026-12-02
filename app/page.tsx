import { AuditForm } from "@/components/audit-form";
import { JsonLd } from "@/components/json-ld";
import { eyebrow, shell } from "@/components/shell";
import { faqs } from "@/lib/faq";

const engines = [
  "ChatGPT",
  "Perplexity",
  "Gemini",
  "Google AI Overviews",
  "AI agents",
] as const;

const services = [
  {
    number: "01",
    title: "AEO Audit",
    body: "We check how ChatGPT, Perplexity, Gemini, and other answer engines currently describe your business, how you compare with competitors, and which sources they cite. You receive a written report: the answers as they stand, the gaps, and the specific fixes.",
  },
  {
    number: "02",
    title: "AEO Optimization",
    body: "Ongoing work on the material those engines read. We revise site content, correct structured data and schema, and strengthen the third-party mentions and citations behind a recommendation, so your name comes up and the description is right.",
  },
] as const;

const steps = [
  {
    number: "01",
    title: "Request a free audit",
    body: "Send your name, email, and website. A note about competitors, or the questions your customers ask, is useful.",
  },
  {
    number: "02",
    title: "Get your report",
    body: "We document how the leading assistants describe you today, how that compares with others in your category, and what to fix first.",
  },
  {
    number: "03",
    title: "We optimize",
    body: "If you want to continue, we put the fixes in place and keep the content, schema, and citations current as the engines refresh.",
  },
] as const;

export default function Home() {
  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <JsonLd />

      <section className="border-b border-line" aria-labelledby="hero-title">
        <div
          className={`${shell} grid items-start gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-16 lg:py-28`}
        >
          <div className="lg:col-span-7">
            <p className={eyebrow}>Answer engine optimization</p>
            <h1
              id="hero-title"
              className="mt-5 max-w-[11em] text-[2.55rem] text-ink sm:text-6xl lg:text-[4.15rem]"
            >
              Be the business
              <br />
              AI assistants recommend.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
              First Mention helps you get mentioned, accurately, when customers
              ask an AI assistant for a recommendation.
            </p>
            <a
              href="#audit"
              className="mt-10 inline-flex min-h-12 items-center justify-center bg-ink px-6 text-base font-medium text-paper hover:bg-accent"
            >
              Request a free audit
            </a>
          </div>
          <div className="lg:col-span-5 lg:pt-14">
            <p className={eyebrow}>Engines we audit</p>
            <ol className="mt-5">
              {engines.map((engine, index) => (
                <li
                  key={engine}
                  className="flex items-baseline justify-between gap-6 border-b border-line py-3.5 first:border-t"
                >
                  <span className="font-serif text-xl font-medium tracking-[-0.02em] text-ink">
                    {engine}
                  </span>
                  <span className="text-xs tracking-[0.16em] text-muted">
                    0{index + 1}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="why" aria-labelledby="why-title" className="scroll-mt-8">
        <div className={`${shell} grid gap-8 py-20 md:grid-cols-12 md:py-28`}>
          <div className="md:col-span-5">
            <p className={eyebrow}>Why it matters</p>
            <h2 id="why-title" className="mt-4 text-3xl text-ink sm:text-4xl">
              If an assistant does not mention you, you are not in the decision.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink-soft md:col-span-6 md:col-start-7">
            <p>
              More buying decisions now start with a question to an assistant:
              who to call, which company is worth it, what people recommend.
              The reply is a short list of names. If yours is missing, that
              person never reaches your site.
            </p>
            <p>
              Those answers are drawn from your pages, your structured data,
              and what other sources say about you. When that material is thin,
              inconsistent, or quieter than a competitor, the model moves on.
              You do not slip down a list of links. You are left out of the
              conversation.
            </p>
          </div>
        </div>
      </section>

      <section
        id="services"
        aria-labelledby="services-title"
        className="scroll-mt-8 border-t border-line"
      >
        <div className={`${shell} py-20 md:py-28`}>
          <p className={eyebrow}>Services</p>
          <h2
            id="services-title"
            className="mt-4 max-w-xl text-3xl text-ink sm:text-4xl"
          >
            See what they say. Then change it.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            The audit stands on its own. Optimization continues only if you
            want the work done.
          </p>
          <ol className="mt-12">
            {services.map((service) => (
              <li
                key={service.number}
                className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:items-start md:gap-10 md:py-12"
              >
                <div className="md:col-span-4">
                  <p className="text-xs tracking-[0.18em] text-muted">{service.number}</p>
                  <h3 className="mt-3 text-3xl text-ink">{service.title}</h3>
                </div>
                <p className="text-lg leading-relaxed text-ink-soft md:col-span-7 md:col-start-6">
                  {service.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="process"
        aria-labelledby="process-title"
        className="scroll-mt-8 border-t border-line"
      >
        <div className={`${shell} py-20 md:py-28`}>
          <p className={eyebrow}>How it works</p>
          <h2
            id="process-title"
            className="mt-4 max-w-xl text-3xl text-ink sm:text-4xl"
          >
            Three steps. The first one is free.
          </h2>
          <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
            {steps.map((step) => (
              <li key={step.number} className="border-t border-line pt-6">
                <p className="text-xs tracking-[0.18em] text-muted">{step.number}</p>
                <h3 className="mt-4 text-2xl text-ink">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="faq"
        aria-labelledby="faq-title"
        className="scroll-mt-8 border-t border-line"
      >
        <div className={`${shell} py-20 md:py-28`}>
          <p className={eyebrow}>FAQ</p>
          <h2 id="faq-title" className="mt-4 text-3xl text-ink sm:text-4xl">
            A few direct answers.
          </h2>
          <dl className="mt-12 border-t border-line">
            {faqs.map((item) => (
              <div
                key={item.question}
                className="grid gap-3 border-b border-line py-8 last:border-b-0 md:grid-cols-12 md:gap-10 md:py-9"
              >
                <dt className="md:col-span-5">
                  <h3 className="text-2xl text-ink">{item.question}</h3>
                </dt>
                <dd className="text-base leading-relaxed text-ink-soft md:col-span-7">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        id="audit"
        aria-labelledby="audit-title"
        className="scroll-mt-8 border-t border-line"
      >
        <div className={`${shell} grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-5">
            <p className={eyebrow}>Free audit</p>
            <h2 id="audit-title" className="mt-4 text-3xl text-ink sm:text-4xl">
              Tell us the site.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
              We will check how the major assistants currently describe your
              business, and send a written report by email.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <AuditForm />
          </div>
        </div>
      </section>
    </main>
  );
}
