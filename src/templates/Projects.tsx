'use client';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const ProjectsTemplate = () => {
  const projects = [
    {
      title: 'MySimpleRSVP',
      description: 'Full-stack RSVP and event management SaaS with payments',
      tools: 'React, Next.js, TypeScript, Supabase, Stripe',
      imageUrl: '/projects/my-simple-rsvp.webp',
      url: 'https://mysimplersvp.com',
      featured: true,
    },
    {
      title: 'House Spark Electrical',
      description:
        'Professional business website for a local electrical contractor',
      tools: 'Wix, Web Design, SEO',
      imageUrl: '/projects/house-spark-electrical.webp',
      url: 'https://housesparkelectrical.com',
    },
    {
      title: 'MySimpleGallery',
      description:
        'Event photo-sharing platform with guest uploads and QR codes',
      tools: 'React, Next.js, TypeScript, Supabase, Stripe',
      imageUrl: '/projects/my-simple-gallery.webp',
      url: 'https://mysimplegallery.com',
    },
    {
      title: 'AI Product Photo Generator',
      description: 'Generate high-quality product images using AI',
      tools: 'Next.js, Tailwind CSS, Replicate',
      imageUrl: '/projects/product-photo-generator.jpg',
      url: 'https://www.aiproductphotos.app/',
    },
    {
      title: 'HEYi',
      id: 'heyi',
      description:
        'AI-powered platform for creating custom products and designs',
      tools: 'Next.js, Tailwind CSS, Node.js, PostgreSQL, Medusa.js, OpenAI',
      imageUrl: '/projects/HEYi.jpg',
    },
    {
      title: 'Canvart',
      description: 'Generate and purchase gallery-quality printable artwork',
      tools: 'Next.js 14, Medusa.js, OpenAI',
      imageUrl: '/projects/canvartai.jpg',
    },
    {
      title: 'The Product Poster',
      description: 'Automated posting of WooCommerce products to Instagram',
      tools: 'React, MUI, OpenAI, WooCommerce API, Instagram API',
      imageUrl: '/projects/the-product-poster.jpg',
    },
    {
      title: 'Tree of Gifts',
      description: 'E-commerce store for home and gift products (UK)',
      tools: 'WordPress, WooCommerce',
      imageUrl: '/projects/tree-of-gifts-uk.jpg',
    },
    {
      title: 'AI Image Restoration Tool',
      description: 'Restore old images and add colour',
      tools: 'Next.js, Tailwind CSS, Replicate',
      imageUrl: '/projects/image-restoration-tool.jpg',
    },
    {
      title: 'Your Project',
      description:
        "Have a project in mind? Let's work together to bring your ideas to life.",
      tools: 'Web Design, Web Development, Bespoke Software',
      imageUrl: '/projects/your-project.webp',
      url: '/contact',
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <div className="items-center">
      <h1 className="text-3xl lg:text-6xl font-bold mb-2 text-center">
        Projects
      </h1>
      <p className="text-xl lg:text-3xl text-gray-600 text-center dark:text-gray-400">
        A showcase of my latest work
      </p>

      {featuredProject && (
        <Link
          href={
            featuredProject.id
              ? `/projects/${featuredProject.id}`
              : featuredProject.url || ''
          }
          target={!featuredProject.id ? '_blank' : ''}
          className="flex mt-8"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
            className="bg-white shadow-xl p-6 lg:p-10 rounded-xl border-2 border-emerald-500 dark:bg-gray-700 flex flex-col lg:flex-row gap-6 w-full"
          >
            <div className="relative w-full lg:w-1/2 aspect-video">
              <Image
                src={featuredProject.imageUrl}
                alt={`Project ${featuredProject.title}`}
                fill
                className="rounded-lg object-cover"
              />
            </div>

            <div className="flex flex-col justify-center lg:w-1/2">
              <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">
                {featuredProject.title}
              </h2>

              <p className="text-gray-700 dark:text-gray-200 mb-3">
                {featuredProject.description}
              </p>

              <p className="text-sm text-gray-600 dark:text-gray-300">
                {featuredProject.tools}
              </p>

              <span className="mt-4 inline-block text-emerald-500 font-semibold">
                Featured Project →
              </span>
            </div>
          </motion.div>
        </Link>
      )}

      <AnimatePresence>
        <motion.div
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.5,
              },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8"
        >
          {otherProjects.map((project, index) => {
            const CardContent = (
              <motion.div
                variants={cardVariants}
                whileHover={{ scale: 1.025 }}
                transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                className={`bg-white shadow-lg p-6 rounded-xl border border-emerald-600 dark:bg-gray-700 flex-grow ${
                  project.id || project.url
                    ? 'cursor-pointer hover:shadow-2xl'
                    : 'cursor-default opacity-95'
                }`}
              >
                <div className="relative w-full aspect-video mb-4">
                  <Image
                    src={project.imageUrl}
                    alt={`Project ${project.title}`}
                    fill
                    className="rounded-lg"
                  />
                </div>
                <h2 className="text-lg font-bold mb-2 text-gray-900 dark:text-gray-100">
                  {project.title}
                </h2>
                <p className="text-gray-700 dark:text-gray-200 mb-2">
                  {project.description}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-300">
                  {project.tools}
                </p>
              </motion.div>
            );

            return project.id || project.url ? (
              <Link
                key={index}
                href={
                  project.id ? `/projects/${project.id}` : project.url || ''
                }
                target={project.url && project.url !== '/contact' ? '_blank' : undefined}
                className="flex"
              >
                {CardContent}
              </Link>
            ) : (
              <div key={index} className="flex">
                {CardContent}
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ProjectsTemplate;
