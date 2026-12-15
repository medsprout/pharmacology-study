import { Fragment, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { categories, lectures } from "../data/index.js";
import { COPYRIGHT, LEGAL, LEGAL_DOCS } from "../data/legal.js";

const { product: P, owner: OWNER } = LEGAL;

function Contact() {
  return LEGAL.contact ? (
    <a className="font-semibold text-primary underline-offset-2 hover:underline" href={LEGAL.contact.includes("@") ? `mailto:${LEGAL.contact}` : LEGAL.contact}>
      {LEGAL.contact}
    </a>
  ) : (
    <>
      the project's{" "}
      <a className="font-semibold text-primary underline-offset-2 hover:underline" href={LEGAL.issues} rel="noopener noreferrer" target="_blank">
        public issue tracker
      </a>
    </>
  );
}

const H = ({ children }) => <h2 className="mt-9 mb-2.5 text-[1.12rem] font-bold tracking-[-0.015em] first:mt-0">{children}</h2>;
const Pp = ({ children }) => <p className="mt-2.5 leading-[1.7] text-base-content/85">{children}</p>;
const L = ({ items }) => (
  <ul className="mt-2.5 list-disc space-y-1.5 ps-5 leading-[1.65] text-base-content/85 marker:text-base-content/35">
    {items.map((x, i) => (
      <li key={i}>{x}</li>
    ))}
  </ul>
);

function Terms() {
  return (
    <>
      <H>1. Who these terms are with</H>
      <Pp>
        {P} is owned and operated by {OWNER} ("we", "us"). By using {P} you agree to these Terms of Use. If you do not agree, do not use the site.
      </Pp>
      <H>2. Educational use only, not medical advice</H>
      <Pp>
        {P} is a study aid for students. It is not a clinical reference and must not be used to diagnose, treat or make prescribing decisions for any patient. Drug doses,
        indications and guidelines change; always check current national guidelines, the product information and your lecturers before relying on any content.
      </Pp>
      <H>3. What you may do</H>
      <Pp>We give you a personal, non-exclusive, non-transferable, revocable licence to use {P} for your own non-commercial study. You may:</Pp>
      <L items={["read, study and practise with the content in your browser;", "export and restore your own progress data;", "quote short passages for private study or with attribution where the law allows."]} />
      <H>4. What you may not do</H>
      <Pp>Unless we agree in writing, or the law expressly permits it, you may not:</Pp>
      <L
        items={[
          "copy, reproduce, republish or redistribute the educational content (notes, Arabic explanations, questions, answer explanations, flashcards, diagrams or slides), in whole or in substantial part;",
          "sell, rent, license or otherwise commercially exploit any part of the content or the service, including in paid courses, question banks, apps or printed material;",
          "scrape, crawl, download in bulk or use any automated means to collect content, or use the content to train, fine-tune or evaluate machine-learning or AI systems;",
          "remove, hide or alter copyright, attribution or other notices;",
          "bypass, disable or interfere with any access restriction, including restrictions on Premium content;",
          "use the MedSprout name, logo or visual identity in a way that suggests endorsement or creates confusion;",
          "attack, overload or probe the service, or use it for anything unlawful.",
        ]}
      />
      <H>5. Ownership</H>
      <Pp>
        {P} and its original content are owned by {OWNER} and protected by copyright and other intellectual property laws. Lecture material and slides credited to their
        authors remain theirs; open-source software remains its authors'. See the <Link className="font-semibold text-primary hover:underline" to="/legal/copyright">copyright notice</Link> and{" "}
        <Link className="font-semibold text-primary hover:underline" to="/legal/licenses">credits and licences</Link>.
      </Pp>
      <H>6. Premium and payments</H>
      <Pp>
        {P} does not currently sell subscriptions or take payments. If paid plans are introduced, their prices, renewal and cancellation rules will be shown before you pay, payment will
        be handled by a payment provider on its own secure page, and access will change only after the provider confirms the payment. Sharing an account or Premium material is not
        permitted.
      </Pp>
      <H>7. Availability and changes</H>
      <Pp>
        We may change, suspend or withdraw any part of {P} at any time. Your progress is stored in your own browser, so clearing browser data removes it; export a backup from Profile
        and settings if you want to keep it.
      </Pp>
      <H>8. No warranty and limitation of liability</H>
      <Pp>
        {P} is provided "as is" and "as available". To the fullest extent permitted by law we give no warranty that the content is complete, accurate or current, and we are not liable
        for any loss arising from use of, or reliance on, the service. Nothing in these terms limits liability that cannot be limited by law.
      </Pp>
      <H>9. Ending your use</H>
      <Pp>We may suspend or end your right to use {P} if you break these terms. Sections 4, 5 and 8 continue to apply afterwards.</Pp>
      <H>10. Contact</H>
      <Pp>
        Questions about these terms: <Contact />.
      </Pp>
    </>
  );
}

function Copyright() {
  return (
    <>
      <p className="text-[1.05rem] font-semibold">{COPYRIGHT}</p>
      <H>What {OWNER} owns</H>
      <Pp>Unless stated otherwise, the following are the original work of {OWNER} and are protected by copyright:</Pp>
      <L
        items={[
          `the ${P} name, sprout logo, colour system and visual identity;`,
          "the interface design, layouts, illustrations and diagrams drawn for the site, and the site's source code;",
          `the structured lecture notes, summaries, key points and study tables written for ${P};`,
          "the Arabic explanations;",
          "the multiple-choice questions, answer explanations and flashcards;",
          "the selection and arrangement of the course as a whole.",
        ]}
      />
      <H>What {OWNER} does not own</H>
      <L
        items={[
          <>
            <b>Lecture slides and lecture source material.</b> The slide images and the lectures the notes are based on belong to the lecturers and institutions credited on each
            lecture. They are included as reference material for students of those lectures. No ownership of them is claimed.
          </>,
          <>
            <b>Open-source software and fonts</b>, used under their own licences and listed under <Link className="font-semibold text-primary hover:underline" to="/legal/licenses">credits and licences</Link>.
          </>,
          "Facts, drug names, mechanisms and clinical guidelines, which no one owns; the protection covers how they are written, organised and presented here.",
        ]}
      />
      <H>Permissions</H>
      <Pp>
        Reproduction, redistribution, commercial resale and automated collection of the content are not permitted without written permission, subject to applicable law (for example
        fair dealing or fair use for private study, criticism or quotation). To ask for permission, contact <Contact />.
      </Pp>
    </>
  );
}

function IpPolicy() {
  return (
    <>
      <H>Purpose</H>
      <Pp>
        This policy explains how {P} protects its own intellectual property, how it respects other people's, and how to report a problem.
      </Pp>
      <H>Our materials</H>
      <Pp>
        Everything listed as ours in the <Link className="font-semibold text-primary hover:underline" to="/legal/copyright">copyright notice</Link> may be used only as the{" "}
        <Link className="font-semibold text-primary hover:underline" to="/legal/terms">Terms of Use</Link> allow. In particular, the question bank, flashcards and Arabic explanations may not be
        copied into other question banks, apps, courses, documents or AI datasets.
      </Pp>
      <H>Other people's materials</H>
      <L
        items={[
          "Lecture slides and lecture content are credited to their authors on each lecture and on the credits page.",
          "We do not copy third-party websites, templates, illustrations or educational content without permission or a licence that allows it.",
          "Every open-source package that ships in the site is recorded with its licence; packages with missing or incompatible licences are blocked when the site is built.",
          "We do not use stock photography or AI-generated imagery on the site.",
        ]}
      />
      <H>Reporting infringement</H>
      <Pp>
        If you believe {P} uses your work without permission, or that someone is copying {P}'s material, contact <Contact /> with: the work concerned, where it appears, your
        relationship to it, and how to reach you. Lecturers and institutions who would like their material credited differently or removed can use the same route; we will act on
        a credible request promptly.
      </Pp>
      <H>Changes</H>
      <Pp>We may update this policy. The date at the top shows the latest version.</Pp>
    </>
  );
}

function Privacy() {
  return (
    <>
      <H>The short version</H>
      <Pp>
        {P} has no accounts, no server-side database, no analytics, no advertising and no tracking cookies. Your study data stays in your browser and is not sent to us or anyone else.
      </Pp>
      <H>What is stored, and where</H>
      <Pp>In your browser's local storage, on your device only:</Pp>
      <L
        items={[
          "your reading progress, answers, flashcard schedule and daily activity counts;",
          "your study plan, exam date and goals;",
          "settings such as theme, text size and the optional display name and academic year you type in Profile and settings.",
        ]}
      />
      <Pp>Nothing else is collected. The display name is optional and is never transmitted.</Pp>
      <H>Hosting</H>
      <Pp>
        The site is served by GitHub Pages. Like any web host, GitHub receives your IP address and browser details when it delivers the pages, under{" "}
        <a className="font-semibold text-primary hover:underline" href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer" target="_blank">
          GitHub's privacy statement
        </a>
        . {P} itself loads no third-party scripts, fonts or images: everything comes from the same site.
      </Pp>
      <H>Your control</H>
      <L
        items={[
          "Export: Profile and settings › Your data › Export downloads a copy of everything stored.",
          "Delete: Profile and settings › Your data › Reset erases it; clearing site data in your browser does the same.",
          "Retention: data stays until you delete it or clear your browser's storage.",
        ]}
      />
      <H>Changes</H>
      <Pp>
        If {P} ever adds accounts, payments or any processing of personal data, this notice will be updated before that happens, describing what is collected, why, how long it is kept
        and how to delete it.
      </Pp>
      <H>Contact</H>
      <Pp>
        Privacy questions: <Contact />.
      </Pp>
    </>
  );
}

function Licenses() {
  const [list, setList] = useState(null);
  useEffect(() => {
    import("../data/licenses.json").then((m) => setList(m.default));
  }, []);
  return (
    <>
      <H>Lecture material</H>
      <Pp>The lectures, slides and source material belong to their authors and institutions:</Pp>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[30rem] text-left text-[0.88rem]">
          <thead className="text-[0.75rem] text-muted">
            <tr className="border-b border-base-content/10">
              <th className="py-2 pe-4 font-semibold">Lecture</th>
              <th className="py-2 pe-4 font-semibold">Lecturer</th>
              <th className="py-2 font-semibold">Subject</th>
            </tr>
          </thead>
          <tbody>
            {lectures.map((l) => (
              <tr key={l.id} className="border-b border-base-content/6">
                <td className="py-2 pe-4 font-medium">{l.title}</td>
                <td className="py-2 pe-4 text-base-content/80">{l.lecturer}</td>
                <td className="py-2 text-base-content/70">{categories[l.category].label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <H>Fonts and icons</H>
      <L
        items={[
          "Plus Jakarta Sans, by Tokotype: SIL Open Font License 1.1.",
          "IBM Plex Sans Arabic, by IBM: SIL Open Font License 1.1.",
          "Lucide icons: ISC licence (portions derived from Feather, MIT).",
          `The ${P} logo and all other illustrations are original to ${P}.`,
        ]}
      />
      <H>Open-source software</H>
      <Pp>
        {P} is built with the packages below. Each remains its authors' property and is used under the licence shown. Full licence texts are kept with the source code in
        THIRD_PARTY_LICENSES.md.
      </Pp>
      {!list ? (
        <div className="mt-4 space-y-2" aria-busy="true">
          <div className="skeleton-line h-4 w-2/3" />
          <div className="skeleton-line h-4 w-1/2" />
        </div>
      ) : (
        <ul className="mt-4 grid gap-x-6 text-[0.84rem] sm:grid-cols-2">
          {list.map((p) => (
            <li key={p.name} className="flex items-baseline justify-between gap-3 border-b border-base-content/6 py-1.5">
              <span className="flex min-w-0 items-baseline gap-1.5" title={p.copyright || undefined}>
                <span className="min-w-0 truncate font-medium">{p.name}</span>
                <span className="shrink-0 text-[0.75rem] text-faint tabular-nums">{p.version}</span>
              </span>
              <span className="shrink-0 text-[0.75rem] text-muted">{p.license}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

const BODY = { terms: Terms, copyright: Copyright, ip: IpPolicy, privacy: Privacy, licenses: Licenses };

export default function Legal() {
  const { doc = "terms" } = useParams();
  const meta = LEGAL_DOCS.find((d) => d.id === doc);
  if (!meta) return <Navigate to="/legal/terms" replace />;
  const Body = BODY[doc];
  return (
    <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
      <nav aria-label="Legal documents" className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-2 text-[0.75rem] font-semibold text-muted">Legal</p>
        <ul className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-0.5 lg:px-0">
          {LEGAL_DOCS.map((d) => (
            <li key={d.id} className="shrink-0">
              <Link
                to={`/legal/${d.id}`}
                aria-current={d.id === doc ? "page" : undefined}
                className={`block rounded-full px-3.5 py-2 text-[0.88rem] font-medium transition-colors ${d.id === doc ? "bg-base-content text-base-100" : "text-base-content/70 hover:bg-base-content/6 hover:text-base-content"}`}
              >
                {d.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <article className="surface min-w-0 px-5 py-7 sm:px-9 sm:py-9" aria-labelledby="legal-h">
        <header className="mb-7 border-b border-base-content/8 pb-5">
          <h1 id="legal-h" className="h-display">
            {meta.title}
          </h1>
          <p className="mt-2 text-[0.85rem] text-muted">
            {P} · Last updated {LEGAL.updated}
          </p>
        </header>
        <div className="max-w-[44rem] text-[0.97rem]">
          <Fragment key={doc}>
            <Body />
          </Fragment>
        </div>
      </article>
    </div>
  );
}
