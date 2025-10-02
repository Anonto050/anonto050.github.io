import ExtLink from './ExtLink';
import data from './data/awards.json';

type Award = {
  title: string;
  org?: string;
  event?: string;
  year?: string;
  note?: string;
  link?: string;
};

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span
    className="
      inline-block rounded-md px-2 py-0.5 text-xs font-semibold ring-1
      bg-purple-100 text-purple-800 ring-purple-200
      dark:bg-purple-900/30 dark:text-purple-200 dark:ring-purple-800
    "
  >
    {children}
  </span>
);

const Achievements = (): JSX.Element => {
  return (
    <section className="grid w-full" id="achievements">
      <h2 className="text-xl font-bold mt-12 mb-4 text-purple-700 dark:text-purple-300">
        HONORS & AWARDS
      </h2>

      <div className="space-y-4">
        {data.map((a: Award, i: number) => (
          <div
            key={`${a.title}-${i}`}
            className="
              rounded-xl border p-4 transition-shadow
              border-gray-200 hover:shadow-sm bg-transparent
              dark:border-gray-700 dark:hover:shadow-none
            "
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-gray-800 dark:text-gray-200">
                  {a.title}
                </h3>

                {a.org && (
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {a.org}
                    {a.event ? ` — ${a.event}` : ''}
                  </p>
                )}

                {a.note && (
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{a.note}</p>
                )}

                {a.link && (
                  <div className="mt-2 text-sm">
                    <ExtLink
                      href={a.link}
                    >
                      More details
                    </ExtLink>
                  </div>
                )}
              </div>

              {(a.year || a.event) && (
                <div className="shrink-0 flex flex-col items-end gap-1">
                  {a.event && <Badge>{a.event}</Badge>}
                  {a.year && (
                    <span className="text-xs text-gray-500 dark:text-gray-400">{a.year}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
