import Link from 'next/link';

const Intro = () => {
  return (
    <div className="font-mono bg-white text-zinc-600 dark:text-gray-300 dark:bg-gray-700 shadow-lg p-4 lg:p-8 rounded-xl border-emerald-600 border">
      <p>
        I build full-stack web applications using React, Next.js and TypeScript, with a strong background in C#/.NET and desktop software.

        Currently working in a regulated medical environment, while also designing and launching modern web applications in my spare time, including SaaS products, AI-powered tools, and payment-integrated platforms.

        This portfolio showcases a selection of those projects. For a full copy of my CV, please see my{' '}
        <Link href="https://www.linkedin.com/in/adam-thomas-3518852b2/" target="_blank" className='hover:underline text-[#0a66c2]'>
          LinkedIn.
        </Link>
      </p>
    </div>
  );
};

export default Intro;
