import ExtLink from './ExtLink';
import data from './data/personalInfo.json';

const Education = (): JSX.Element => {
  return (
    <section className="grid" id="education">
      <h2 className="text-xl font-bold mt-12 mb-4 text-purple-700">EDUCATION</h2>

      {/* BUET Education */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold">
          <ExtLink href={data.education[0].link}>
            {data.education[0].name}
          </ExtLink>
        </h3>
        <p className="text-sm text-gray-600">
          Bachelor of Science in Computer Science & Engineering
        </p>
        <p className="text-sm text-gray-600">
          📅 {data.education[0].startDate} – {data.education[0].endDate}
        </p>
        <p className="text-sm text-gray-600">
          📍 Dhaka, Bangladesh
        </p>
        <p className="text-sm mt-2">
          <strong>CGPA:</strong> {data.education[0].cgpa}
        </p>

        <p className="text-sm mt-2">
          <strong>Notable Courses:</strong> {data.education[0].notableCourses}
        </p>
      </div>

      {/* Notre Dame College Education */}
      <div>
        <h3 className="text-lg font-semibold">
          <ExtLink href={data.education[1].link}>
            {data.education[1].name}
          </ExtLink>
        </h3>
        <p className="text-sm text-gray-600">
          Higher Secondary Certificate
        </p>
        <p className="text-sm text-gray-600">
          📅 {data.education[1].startDate} – {data.education[1].endDate}
        </p>
        <p className="text-sm text-gray-600">
          📍 Dhaka, Bangladesh
        </p>
      </div>
    </section>
  );
};

export default Education;
