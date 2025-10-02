import ExtLink from './ExtLink';
import data from './data/personalInfo.json';

const WorkExperience = (): JSX.Element => {
  return (
    <section className="grid" id="work-experience">
      <h2 className="text-xl font-bold mt-12 mb-4 text-purple-700">WORK EXPERIENCE</h2>

      {/* Therap BD Ltd. Experience */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold">
          <ExtLink href={data.workExperience[0].link}>
            {data.workExperience[0].companyName}
          </ExtLink>
        </h3>
        <p className="text-sm text-gray-600">
          {data.workExperience[0].jobTitle}
        </p>
        <p className="text-sm text-gray-600">
          📅 {data.workExperience[0].startDate} – {data.workExperience[0].endDate}
        </p>
        <p className="text-sm text-gray-600">
          📍 {data.workExperience[0].location}
        </p>
        <p className="text-sm mt-2">
          <strong>Responsibilities:</strong> {data.workExperience[0].responsibilities}
        </p>
      </div>

    </section>
  );
};

export default WorkExperience;
