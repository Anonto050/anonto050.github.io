import ExtLink from './ExtLink';
import data from './data/personalInfo.json';

const News = (): JSX.Element => {

  return (
    <section className="grid w-full" id="news">
      <h2 className="text-xl font-bold mt-12 mb-4 text-purple-700 dark:text-purple-300">
        NEWS & UPDATES
      </h2>

      {/* News Updates */}
      <div className="text-base ml-4 text-gray-700 dark:text-gray-300">
        <ul className="list-none">
          {Array.isArray(data.news) &&
            data.news.map((newsItem: any, index: number) => (
              <li key={index} className="mb-4">
                <p className="font-semibold text-gray-800 dark:text-gray-100">
                  {newsItem.date}:
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {newsItem.update}
                </p>
                {newsItem.link && (
                  <ExtLink
                    href={newsItem.link}
                  >
                    {newsItem.linkText || 'Details'}
                  </ExtLink>
                )}
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
};

export default News;
