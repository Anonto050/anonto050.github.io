import personalInfo from './data/personalInfo.json';
import SupportingBox from './SupportingBox';

const Footer = (): JSX.Element => {
  return (
    <footer className="mt-6">
      <div
        className="
          mx-auto w-full max-w-5xl
          flex items-center justify-between
          px-5 py-6
          text-sm opacity-70
          border-t border-gray-200 dark:border-gray-800
        "
      >
        <p>&copy; {new Date().getFullYear()}. {personalInfo.copyright}</p>
        <SupportingBox />
      </div>
    </footer>
  );
};

export default Footer;
