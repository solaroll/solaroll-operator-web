import messages from "@/messages/en.json";

const t = messages.home;

export default function Home() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-8 px-5 py-12">
      <h1 className="text-3xl font-semibold">{t.title}</h1>
      <p className="text-lg">{t.lead}</p>
      <section aria-labelledby="operators" className="flex flex-col gap-2">
        <h2 id="operators" className="text-xl font-semibold">
          {t.operatorsTitle}
        </h2>
        <p>{t.operatorsBody}</p>
      </section>
      <section aria-labelledby="households" className="flex flex-col gap-2">
        <h2 id="households" className="text-xl font-semibold">
          {t.householdsTitle}
        </h2>
        <p>{t.householdsBody}</p>
      </section>
      <a className="underline" href="https://github.com/solaroll">
        {t.sourceLink}
      </a>
    </main>
  );
}
