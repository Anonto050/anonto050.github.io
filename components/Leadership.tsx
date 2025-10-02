import data from './data/leadership.json';

type LeadItem = {
  org: string;
  role: string;
  period?: string;
  bullets?: string[];
};

const Leadership = (): JSX.Element => {
  return (
    <section className="grid w-full" id="leadership">
      <h2 className="text-xl font-bold mt-12 mb-4 text-purple-700">LEADERSHIP ACTIVITIES</h2>

      <div className="space-y-4">
        {data.map((l: LeadItem, i: number) => (
          <div
            key={`${l.org}-${l.role}-${i}`}
            className="
              rounded-xl border p-4 transition-shadow
              border-gray-200 hover:shadow-sm
              bg-transparent
              dark:border-gray-700 dark:hover:shadow-none
            "
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-gray-800 dark:text-gray-200">{l.org}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{l.role}</p>
              </div>
              {l.period && <span className="text-xs text-gray-500 dark:text-gray-400">{l.period}</span>}
            </div>

            {Array.isArray(l.bullets) && l.bullets.length > 0 && (
              <ul className="mt-2 list-disc pl-5 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                {l.bullets.map((b, idx) => (
                  <li key={`${l.org}-b-${idx}`}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Leadership;
