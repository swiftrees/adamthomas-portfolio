import Image from 'next/image';
import Link from 'next/link';

export default function WorkExperience() {
  const jobs = [
    {
      name: 'Huntleigh Healthcare',
      logo: '/logos/images.jpeg',
      url: 'https://www.huntleigh-diagnostics.com/',
      title: 'Senior Software Engineer',
      startDate: 'April 2024',
      endDate: 'Present',
      description: (
        <div className="flex flex-col gap-y-2">
          <p>
            Lead developer for a recent software release of a clinical monitoring system, delivering features end-to-end using <span className="text-emerald-500">C#</span>, <span className="text-emerald-500">WPF</span>, and <span className="text-emerald-500">SQL</span>.
          </p>
          <p>
            Designed and developed a web-based proof of concept for remote data viewing using <span className="text-emerald-500">.NET 8</span>, <span className="text-emerald-500">ASP.NET Core</span>, <span className="text-emerald-500">SignalR</span>, and <span className="text-emerald-500">React</span>.
          </p>
          <p>
            Work closely with stakeholders to define requirements and deliver reliable, well-tested solutions in a regulated environment.
          </p>
          <p>
            Maintain system reliability by investigating and resolving complex production issues.
          </p>
        </div>
      ),
    },
    {
      name: 'Cegedim Healthcare Solutions',
      logo: '/logos/cegedim-logo.png',
      url: 'https://www.cegedim-healthcare.co.uk/',
      title: 'Software Developer',
      startDate: 'June 2017',
      endDate: 'March 2024',
      description: (
        <div className="flex flex-col gap-y-2">
          <p>
            Sole developer responsible for the updating of desktop clinical
            tools software from Delphi to{' '}
            <span className="text-emerald-500">C#</span> and{' '}
            <span className="text-emerald-500">WPF</span>, improving
            functionality and performance.
          </p>
          <p>
            Followed designs to develop{' '}
            <span className="text-emerald-500">WPF</span> frontend using{' '}
            <span className="text-emerald-500">MahApps.Metro</span> framework
            and custom components from the UI team.
          </p>
          <p>
            Developed and managed databases and stored procedures with{' '}
            <span className="text-emerald-500">PostgreSQL/SQL</span>.
          </p>
          <p>
            Transitioned from Windows to web development, gaining knowledge and
            experience in <span className="text-emerald-500">HTML</span>,{' '}
            <span className="text-emerald-500">CSS</span>,{' '}
            <span className="text-emerald-500">JavaScript</span>, and{' '}
            <span className="text-emerald-500">React</span>.
          </p>
          <p>
            Rewrote existing web SMS dashboard and{' '}
            <span className="text-emerald-500">C# API</span>, learning new
            technologies and modern{' '}
            <span className="text-emerald-500">DevExtreme</span> components.
          </p>
        </div>
      ),
    },
    {
      name: 'MySimpleRSVP',
      logo: '/logos/msr-logo.png',
      url: 'https://mysimplersvp.com/',
      title: 'Founder | Full Stack Developer',
      startDate: 'March 2026',
      endDate: 'Present',
      description: (
        <div className="flex flex-col gap-y-2">
          <p>
            Full-stack RSVP and event management platform designed to simplify guest responses and event organisation.
          </p>

          <p>
            Built using <span className="text-emerald-500">React</span>,{' '}
            <span className="text-emerald-500">Next.js</span>,{' '}
            <span className="text-emerald-500">TypeScript</span>, and{' '}
            <span className="text-emerald-500">Supabase</span>.
          </p>

          <ul className="list-disc pl-4 space-y-2">
            <li>
              Designed and built end-to-end functionality including authentication, guest management, and RSVP workflows
            </li>
            <li>
              Integrated payments using <span className="text-emerald-500">Stripe</span> for premium features
            </li>
            <li>
              Used by 100+ events with real users and early paying customers
            </li>
            <li>
              Continuously iterating on features, UX, and performance based on real user feedback
            </li>
          </ul>
        </div>
      ),
    },
    {
      name: 'Canvart',
      logo: '/logos/canvart-logo.png',
      url: 'https://www.canvart.ai/',
      title: 'Co-Founder | Full Stack Developer',
      startDate: 'January 2024',
      endDate: '',
      description: (
        <div className="flex flex-col gap-y-2">
          <p>
            Platform for generating and purchasing gallery-quality printable artwork.
          </p>

          <p>
            Built using <span className="text-emerald-500">Next.js 14</span> and{' '}
            <span className="text-emerald-500">Medusa.js</span> with a modern
            e-commerce architecture.
          </p>

          <ul className="list-disc pl-4 space-y-2">
            <li>
              Implemented dynamic product generation and customisation workflows
            </li>
            <li>
              Added multilingual support for international users
            </li>
            <li>
              Delivered a responsive frontend based on UI/UX design collaboration
            </li>
          </ul>
        </div>
      ),
    },
    {
      name: 'HEYi',
      logo: '/logos/heyi-logo.png',
      url: 'https://www.heyi.app/',
      title: 'Founder | Full Stack Developer',
      startDate: 'January 2023',
      endDate: '',
      description: (
        <div className="flex flex-col gap-y-2">
          <p>
            AI-powered platform for creating custom products including apparel and digital designs.
          </p>

          <p>
            Built using <span className="text-emerald-500">Next.js</span>,{' '}
            <span className="text-emerald-500">Node.js</span>, and{' '}
            <span className="text-emerald-500">PostgreSQL</span> as a full-stack application.
          </p>

          <p>
            Developed core features including AI image generation, editing tools, live product mockups, and a custom design workflow using{' '}
            <span className="text-emerald-500">HTML5 Canvas</span>.
          </p>

          <ul className="list-disc pl-4 space-y-2">
            <li>
              Implemented marketplace functionality and end-to-end product creation flows
            </li>
            <li>
              Integrated payments using <span className="text-emerald-500">Stripe</span>
            </li>
            <li>
              Managed media storage with <span className="text-emerald-500">AWS S3</span>
            </li>
            <li>
              Built with <span className="text-emerald-500">Medusa.js</span> for e-commerce functionality
            </li>
          </ul>
        </div>
      ),
    },
  ];

  return (
    <section className="mt-16 flex-grow bg-white border border-emerald-600 dark:bg-gray-700 shadow-lg p-6 lg:p-8 pb-12 rounded-xl">
      <div className="mb-16">
        <h2 className="font-semibold text-4xl mb-4">Experience</h2>
      </div>
      <div className="flex flex-col gap-y-12">
        {jobs.map((data, index) => (
          <div className="flex-col" key={index}>
            <div className="flex items-start lg:gap-x-6 gap-x-4 max-w-2xl relative lg:before:absolute before:bottom-0 before:top-[4.5rem] before:left-7 before:w-[1px] before:h-[calc(100%-50px)] lg:before:bg-emerald-800 before:bg-transparent lg:before:block before:hidden">
              <a
                href={data.url}
                rel="noreferrer noopener"
                target="_blank"
                className="min-h-[60px] min-w-[60px] rounded-md overflow-clip relative"
              >
                <Image
                  src={data.logo}
                  className="object-cover"
                  alt={`${data.name} logo`}
                  fill
                />
              </a>
              <div className="flex flex-col items-start">
                <h3 className="text-xl font-bold">{data.name}</h3>
                <p>{data.title}</p>
                <small className="text-sm text-zinc-500 mt-2 tracking-widest uppercase">
                  {data.startDate.toString()} {data.endDate ? `- ${data.endDate.toString()}` : ''}
                </small>

                <div className="font-mono text-zinc-400 my-6 hidden lg:block">
                  {data.description}
                </div>
              </div>
            </div>

            <div className="font-mono text-zinc-400 my-6 block lg:hidden">
              {data.description}
            </div>
            {index !== jobs.length - 1 && (
              <div className="self-center h-[1px] w-full bg-emerald-600 opacity-50 block lg:hidden mt-10"></div>
            )}
          </div>
        ))}
      </div>
      <Link href="/projects" className="block hover:underline mt-12">
        View more of my projects
      </Link>
    </section>
  );
}
