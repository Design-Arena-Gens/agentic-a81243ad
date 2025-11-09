"use client";

import { Disclosure } from "@headlessui/react";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="mt-10 space-y-4">
      {items.map(({ question, answer }) => (
        <Disclosure key={question}>
          {({ open }) => (
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/60 transition hover:border-primary-400/40">
              <Disclosure.Button className="flex w-full items-center justify-between px-6 py-5 text-left text-sm font-semibold text-white md:text-base">
                {question}
                <span className="ml-4 text-xs uppercase tracking-[0.3em] text-primary-200">
                  {open ? "Close" : "Open"}
                </span>
              </Disclosure.Button>
              <Disclosure.Panel className="border-t border-white/5 px-6 pb-6 text-sm text-slate-300/90">
                {answer}
              </Disclosure.Panel>
            </div>
          )}
        </Disclosure>
      ))}
    </div>
  );
}
