import { ChevronDown } from 'lucide-react';
import { QUESTIONS, SECTIONS } from '@/data/content';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Questions() {
  return (
    <section id="questions" className="py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          badge={SECTIONS.questions.badge}
          heading={SECTIONS.questions.heading}
          subheading={SECTIONS.questions.subheading}
        />

        <div className="mt-10 divide-y divide-border-subtle rounded-3xl border border-border-subtle bg-white shadow-soft sm:mt-14">
          {QUESTIONS.map(({ question, answer }, i) => (
            <details key={question} open={i === 0} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-5 py-4 focus-visible:-outline-offset-2 sm:px-7 sm:py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-semibold text-text-heading">{question}</h3>
                <ChevronDown
                  size={20}
                  className="shrink-0 text-text-body transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 text-base leading-relaxed text-text-body sm:px-7 sm:pb-6">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
