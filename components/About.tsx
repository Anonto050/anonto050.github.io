import Image from 'next/image';
import ExtLink from './ExtLink';
import ProfileImage from './ProfileImage';
import personalInfo from './data/personalInfo.json';
import SupportingBox from './SupportingBox';

const About = (): JSX.Element => {
  return (
    <section className="grid gap-12" id="about">
      <div className="flex flex-col md:flex-row justify-between items-center space-x-12 w-full">
        {/* Profile Image Section */}
        <div className="w-full md:w-1/3 mb-8 md:mb-0">
          <ProfileImage />
        </div>

        {/* About Me Content Section */}
        <div className="flex flex-col w-full md:w-2/3 justify-evenly">
          <h1 className="text-4xl font-bold pb-4 text-gray-800 dark:text-gray-200">{personalInfo.name}</h1>

          <p className="text-base mb-4 text-gray-700 dark:text-gray-300">
            I am a recent Computer Science graduate from{' '}
            <ExtLink href="https://www.buet.ac.bd">Bangladesh University of Engineering and Technology (BUET)</ExtLink>. My
            research journey began during my undergraduate thesis, where I focused on identifying and addressing user-level
            security issues in smart home devices using smaller large language models (LLMs), under the guidance of{' '}
            <ExtLink href="https://mshohrabhossain.buet.ac.bd/">Dr. Shohrab Hossain</ExtLink> and{' '}
            <ExtLink href="https://users.encs.concordia.ca/~majumdar">Dr. Suryadipta Mojumdar</ExtLink>.
          </p>

          <p className="text-base mb-4 text-gray-700 dark:text-gray-300">
            Through my work, I realized that in order to solve security issues using AI and ML systems, we first need to address
            the core security vulnerabilities within those systems. Over time, my interests evolved toward the intersection of
            machine learning, security, and privacy, which has driven my research trajectory.
          </p>

          <p className="text-base mb-4 text-gray-700 dark:text-gray-300">
            Currently, I am gaining significant experience at{' '}
            <ExtLink href="https://www.therapbd.com/">Therap BD Ltd.</ExtLink>, where I work on the auth server, addressing
            core security issues and contributing to the development of secure and scalable platforms, while continuing my
            research on related projects.
          </p>

          <p className="text-base mb-4 text-gray-700 dark:text-gray-300">
            When I’m not studying research papers or writing code, I enjoy watching movies and series, which provide fresh
            perspectives and fuel my creativity. I also have a deep love for traveling and discovering new places, which
            continuously enriches both my personal and professional growth.
          </p>

          <p className="text-base mb-4 text-gray-700 dark:text-gray-300">
            I am passionate about discussing AI/ML, cybersecurity, and privacy challenges, and I’m always open to potential
            collaborations in these areas to drive innovation.
          </p>

          <p className="text-sm mt-4">
            <SupportingBox />
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
