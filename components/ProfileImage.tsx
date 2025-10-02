import Image from 'next/image';

const ProfileImage = (): JSX.Element => {
  return (
    <Image
      className="select-none transition-all pointer-events-none" 
      src="/images/anonto.jpg"
      draggable={false}
      alt="My profile image"
      width={250}
      height={250}
    />
  );
};

export default ProfileImage;
