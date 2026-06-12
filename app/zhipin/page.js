import Link from 'next/link';
import Form from 'next/form';
import JobCard from '@/components/job-card';
import { JOBS, COMPANIES, CITIES, getJobsByCompany } from '@/lib/data';

const HOT_SEARCHES = ['React', 'Go', 'Product Manager', 'LLM', 'Unity', 'SRE'];

const STEPS = [
  {
    title: 'Find a job you like',
    text: 'Browse positions posted directly by team leads, directors, and founders — not just HR.',
  },
  {
    title: 'Chat with the Boss',
    text: 'Skip the resume black hole. Message the hiring manager directly and get answers in minutes.',
  },
  {
    title: 'Get hired faster',
    text: 'Exchange details, schedule interviews in chat, and land the offer — all in one place.',
  },
];

export default function Home() {
  const hotJobs = JOBS.filter((j) => j.hot);
  const featured = COMPANIES.slice(0, 8);

  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand to-brand-dark text-white">
        <div className="max-w-6xl mx-auto px-4 pt-14 pb-16 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold">
            Chat with the Boss. Get Hired.
          </h1>
          <p className="mt-3 text-white/85">
            Talk directly to the people who make hiring decisions — {JOBS.length}{' '}
            jobs from {COMPANIES.length} companies are waiting.
          </p>

          <Form
            action="/zhipin/jobs"
            className="mt-8 max-w-2xl mx-auto flex bg-white rounded-lg overflow-hidden shadow-lg"
          >
            <input
              name="q"
              placeholder="Search job title, company, or skill..."
              className="flex-1 px-4 py-3 text-gray-800 outline-none"
            />
            <button
              type="submit"
              className="bg-salary hover:opacity-90 text-white font-semibold px-8 transition-opacity"
            >
              Search
            </button>
          </Form>

          <div className="mt-4 text-sm text-white/80 flex flex-wrap justify-center gap-x-2 gap-y-1">
            <span>Hot:</span>
            {HOT_SEARCHES.map((term) => (
              <Link
                key={term}
                href={`/zhipin/jobs?q=${encodeURIComponent(term)}`}
                className="underline-offset-2 hover:underline hover:text-white"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 -mt-8">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          {STEPS.map((step, i) => (
            <div key={step.title} className="p-6 flex gap-4">
              <span className="text-3xl font-black text-brand/30">{i + 1}</span>
              <div>
                <h3 className="font-semibold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* City quick links */}
      <section className="max-w-6xl mx-auto px-4 mt-10">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-gray-500">Jobs by city:</span>
          {CITIES.map((city) => (
            <Link
              key={city}
              href={`/zhipin/jobs?city=${encodeURIComponent(city)}`}
              className="bg-white border border-gray-200 rounded-full px-3 py-1 text-gray-600 hover:border-brand hover:text-brand-dark transition-colors"
            >
              {city}
            </Link>
          ))}
        </div>
      </section>

      {/* Hot jobs */}
      <section className="max-w-6xl mx-auto px-4 mt-10">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">🔥 Hot Jobs</h2>
          <Link href="/zhipin/jobs" className="text-sm text-brand-dark hover:underline">
            View all jobs →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {hotJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {/* Featured companies */}
      <section className="max-w-6xl mx-auto px-4 mt-12">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Featured Companies</h2>
          <Link
            href="/zhipin/companies"
            className="text-sm text-brand-dark hover:underline"
          >
            View all companies →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {featured.map((company) => (
            <Link
              key={company.id}
              href={`/zhipin/companies/${company.id}`}
              className="bg-white rounded-xl border border-gray-200 hover:border-brand hover:shadow-md transition-all p-4 text-center"
            >
              <span
                className={`${company.color} text-white font-bold w-12 h-12 rounded-lg inline-flex items-center justify-center text-lg`}
              >
                {company.initials}
              </span>
              <h3 className="font-semibold text-gray-900 mt-2 truncate">
                {company.name}
              </h3>
              <p className="text-xs text-gray-500 truncate mt-0.5">
                {company.industry}
              </p>
              <p className="text-xs text-brand-dark mt-2">
                {getJobsByCompany(company.id).length} open jobs
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
