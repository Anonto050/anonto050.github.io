import ExtLink from './ExtLink';
import data from './data/researchExperience.json';

type LinkItem = { name: string; url: string };
type Supervisor = { name: string; url: string };

// Theme-aware badge tones
const Badge = ({
  children,
  tone = 'purple',
}: {
  children: React.ReactNode;
  tone?: 'purple' | 'blue' | 'amber' | 'green';
}) => {
  const tones: Record<string, string> = {
    purple:
      'bg-purple-100 text-purple-800 ring-1 ring-purple-200 dark:bg-purple-900/30 dark:text-purple-200 dark:ring-purple-800',
    blue:
      'bg-blue-100 text-blue-800 ring-1 ring-blue-200 dark:bg-blue-900/30 dark:text-blue-200 dark:ring-blue-800',
    amber:
      'bg-amber-100 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-900/30 dark:text-amber-200 dark:ring-amber-800',
    green:
      'bg-green-100 text-green-800 ring-1 ring-green-200 dark:bg-green-900/30 dark:text-green-200 dark:ring-green-800',
  };
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded-md text-xs font-semibold mr-2 ${tones[tone]}`}
    >
      {children}
    </span>
  );
};

const SupList = ({ supervisors }: { supervisors?: Supervisor[] }) => {
  if (!Array.isArray(supervisors) || supervisors.length === 0) return null;
  return (
    <span className="text-sm text-gray-600 dark:text-gray-400">
      Supervisor(s):{' '}
      {supervisors.map((s, idx) => (
        <span key={`${s.name}-${idx}`}>
          <ExtLink
            href={s.url}
          >
            {s.name}
          </ExtLink>
          {idx < supervisors.length - 1 ? ', ' : ''}
        </span>
      ))}
    </span>
  );
};

const MetaRow = ({
  venue,
  status,
  acceptance,
}: {
  venue?: string;
  status?: string;
  acceptance?: string;
}) => {
  if (!venue && !status && !acceptance) return null;

  const tone =
    status?.toLowerCase().includes('accepted')
      ? 'green'
      : status?.toLowerCase().includes('under review')
      ? 'amber'
      : 'blue';

  return (
    <div className="mt-2 flex flex-wrap items-center gap-2">
      {venue && <Badge tone="purple">{venue}</Badge>}
      {status && <Badge tone={tone as any}>{status}</Badge>}
      {acceptance && <Badge tone="blue">{acceptance}</Badge>}
    </div>
  );
};

const Item = ({
  title,
  supervisors,
  description,
  venue,
  status,
  acceptance,
  links,
}: {
  title: string;
  supervisors?: Supervisor[];
  description: string;
  venue?: string;
  status?: string;
  acceptance?: string;
  links?: LinkItem[];
}) => (
  <div
    className="
      mb-8 rounded-xl border p-4 transition-shadow
      border-gray-200 bg-transparent hover:shadow-sm
      dark:border-gray-700 dark:hover:shadow-none
    "
  >
    <h4 className="text-lg font-semibold leading-snug text-gray-800 dark:text-gray-200">
      {title}
    </h4>

    <div className="mt-1">
      <SupList supervisors={supervisors} />
    </div>

    <MetaRow venue={venue} status={status} acceptance={acceptance} />

    <p className="text-base text-gray-700 dark:text-gray-300 mt-3">{description}</p>

    {Array.isArray(links) && links.length > 0 && (
      <div className="mt-3 flex flex-wrap gap-3 justify-end text-sm">
        {links.map((l, idx) => (
          <ExtLink
            href={l.url}
            key={`${l.name}-${idx}`}
          >
            {l.name}
          </ExtLink>
        ))}
      </div>
    )}
  </div>
);

const SectionBlock = ({ title, items }: { title: string; items: any[] }) => (
  <>
    <h3 className="text-lg font-semibold mt-8 mb-4 text-blue-600 dark:text-blue-300">
      {title}
    </h3>
    <div>
      {items?.map((r, i) => (
        <Item
          key={`${r.title}-${i}`}
          title={r.title}
          supervisors={r.supervisors}
          description={r.description}
          venue={r.venue}
          status={r.status}
          acceptance={r.acceptance}
          links={r.links}
        />
      ))}
    </div>
  </>
);

const ResearchExperience = (): JSX.Element => {
  return (
    <section className="grid w-full" id="research-experience">
      <h2 className="text-xl font-bold mt-12 mb-4 text-purple-700 dark:text-purple-300">
        RESEARCH EXPERIENCE
      </h2>

      <SectionBlock title="Ongoing" items={data.ongoing || []} />
      <SectionBlock title="Completed" items={data.completed || []} />
    </section>
  );
};

export default ResearchExperience;
