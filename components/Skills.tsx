import data from './data/skills.json';

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span
    className="
      inline-block text-xs font-medium px-2 py-0.5 rounded-md
      bg-gray-100 text-gray-800 ring-1 ring-gray-200
      dark:bg-gray-800/60 dark:text-gray-200 dark:ring-gray-700
    "
  >
    {children}
  </span>
);

const Row = ({ label, items }: { label: string; items: string[] }) => (
  <div className="mb-3">
    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</p>
    <div className="mt-1 flex flex-wrap gap-2">
      {items.map((it, i) => (
        <Chip key={`${label}-${it}-${i}`}>{it}</Chip>
      ))}
    </div>
  </div>
);

const Skills = (): JSX.Element => {
  return (
    <section className="grid w-full" id="skills">
      <h2 className="text-xl font-bold mt-12 mb-4 text-purple-700 dark:text-purple-300">
        TECHNICAL SKILLS
      </h2>

      <div
        className="
          rounded-xl border p-4
          border-gray-200 bg-transparent hover:shadow-sm transition-shadow
          dark:border-gray-700 dark:hover:shadow-none
        "
      >
        <Row label="Programming Languages" items={data.languages} />
        <Row label="Tools & Software" items={data.tools} />
        <Row label="Frameworks & Libraries" items={data.frameworks} />
        <Row label="Databases" items={data.databases} />
      </div>
    </section>
  );
};

export default Skills;
