import Link from 'next/link';
import Image from 'next/image';
import { supabase } from '../lib/supabase';

export const revalidate = 0;

export default async function JobBoardPage() {
  const { data: jobs } = await supabase
    .from('careers_jobs')
    .select('*')
    .eq('is_open', true)
    .order('created_at', { ascending: false });

  const jobList = jobs || [];
  const totalOpenings = jobList.length;
  const departments = Array.from(new Set(jobList.map((j) => j.department).filter(Boolean)));
  const featuredJobs = jobList.slice(0, 6);

  const defaultDepartments = [
    {
      name: 'Administration',
      icon: '🏫',
      rankRange: 'Ranks 65–141',
      description:
        'School Security, Office Coordinator, School Resource Officer, Administrative Intern, Campus Administrator, and Dean of Students.',
      href: '/apply/administration',
    },
    {
      name: 'Student Services',
      icon: '🩺',
      rankRange: 'Ranks 63–69',
      description:
        'Staff Intern, School Nurse, Instructional Assistant, and Guidance Counselor roles supporting student wellness and campus operations.',
      href: '/apply/studentservices',
    },
    {
      name: 'Academics',
      icon: '📚',
      rankRange: 'Ranks 71–135',
      description:
        'Substitute, Core & Elective Teachers, and Department Chairs across Science, Mathematics, English, History, Culinary Arts, Theatre, Art, Speech & Debate, Gym, Health & Wellness, Music, and Computer Science.',
      href: '/apply/academics',
    },
  ];

  const getDeptHref = (dept?: string) => {
    const d = (dept || '').toLowerCase();
    if (d.includes('admin') || d.includes('security') || d.includes('safety') || d.includes('leadership')) {
      return '/apply/administration';
    }
    if (d.includes('student') || d.includes('service') || d.includes('nurse') || d.includes('counsel')) {
      return '/apply/studentservices';
    }
    return '/apply/academics';
  };

  return (
    <div className="space-y-12">
      {/* HERO BANNER SECTION */}
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-950 via-[#0F294A] to-slate-950 text-white p-8 md:p-12 shadow-xl overflow-hidden border border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-200">
              <span className="w-2 h-2 rounded-full bg-white"></span>
              Golden Glades Middle • HR &amp; Recruitment
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                Empowering Leaders. Inspiring Excellence.
              </h1>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl font-normal">
                Join our faculty, student services, and campus leadership teams at Golden Glades Middle.
                All applications are verified through Roblox and Discord.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#departments"
                className="bg-white hover:bg-slate-100 text-[#0F294A] font-bold text-sm px-6 py-3 rounded-xl transition shadow-lg"
              >
                Browse Departments ↓
              </a>
              <a
                href="#open-roles"
                className="bg-slate-900/70 hover:bg-slate-800 text-white border border-slate-700 font-bold text-sm px-6 py-3 rounded-xl transition"
              >
                View Open Roles
              </a>
            </div>

            {/* LIVE DATABASE STATS */}
            <div className="pt-2 grid grid-cols-2 gap-4 max-w-md">
              <div className="bg-slate-950/60 border border-slate-700/80 backdrop-blur-sm rounded-2xl p-4">
                <span className="text-3xl font-black text-white block">{totalOpenings}</span>
                <span className="text-slate-300 text-xs font-bold uppercase tracking-wider">Active Job Openings</span>
              </div>
              <div className="bg-slate-950/60 border border-slate-700/80 backdrop-blur-sm rounded-2xl p-4">
                <span className="text-3xl font-black text-white block">{departments.length}</span>
                <span className="text-slate-300 text-xs font-bold uppercase tracking-wider">Departments Hiring</span>
              </div>
            </div>
          </div>

          {/* VERIFICATION & ELIGIBILITY PANEL */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-slate-950/70 border border-slate-700/70 backdrop-blur-md p-6 md:p-7 space-y-5 shadow-2xl">
              <div className="flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt="Golden Glades Middle School logo"
                  width={44}
                  height={44}
                  className="object-contain"
                  priority
                />
                <div>
                  <h2 className="text-base font-bold text-white">Before You Apply</h2>
                  <p className="text-xs text-slate-400">Required checks for all applicants</p>
                </div>
              </div>

              <ul className="space-y-3 text-xs text-slate-200">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-white font-bold">✓</span>
                  <span>Valid Roblox account linked for Group ID <code className="bg-white/10 px-1.5 py-0.5 rounded font-mono">8284465</code> verification.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-white font-bold">✓</span>
                  <span>Active Discord account in our server to receive status updates and use <code className="bg-white/10 px-1.5 py-0.5 rounded font-mono">/myhistory</code>.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-white font-bold">✓</span>
                  <span>Agreement to follow the Golden Glades Middle Code of Conduct and Staff Handbook.</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href="https://account.goldengladesms.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold px-4 py-2.5 rounded-xl transition"
                >
                  Account Portal ↗
                </a>
                <a
                  href="https://docs.google.com/document/d/1Xnj7lx0IUZkjOiRcJS3ilMJSTYzlpuZSFnpbgfa1EK8/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold px-4 py-2.5 rounded-xl transition"
                >
                  Code of Conduct ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DEPARTMENT CARDS */}
      <div id="departments" className="space-y-6 pt-2">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900">Departments &amp; Specialized Applications</h2>
          <p className="text-slate-600 text-sm">Select a department below to view all open subject and staff listings.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {defaultDepartments.map((dept) => (
            <Link
              key={dept.name}
              href={dept.href}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4 hover:border-[#0F294A] hover:shadow-md transition flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start gap-2">
                  <span className="text-4xl">{dept.icon}</span>
                  <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-slate-200 group-hover:bg-[#0F294A] group-hover:text-white group-hover:border-[#0F294A] transition">
                    View Positions →
                  </span>
                </div>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-slate-900 text-lg group-hover:text-[#0F294A] transition">{dept.name}</h3>
                    <span className="text-[11px] font-mono text-slate-500">{dept.rankRange}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">{dept.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* FEATURED LIVE OPENINGS */}
      <div id="open-roles" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Open Roles</h2>
            <p className="text-slate-600 text-sm">Latest positions pulled live from our hiring database.</p>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Showing {featuredJobs.length} of {totalOpenings} open positions
          </span>
        </div>

        {featuredJobs.length === 0 ? (
          <div className="p-8 rounded-2xl bg-white border border-slate-200 text-center space-y-2">
            <p className="text-slate-900 font-bold text-sm">No open listings right now</p>
            <p className="text-slate-500 text-xs">Check back soon or watch our Discord server for new recruitment cycles.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredJobs.map((job) => (
              <Link
                key={job.id}
                href={getDeptHref(job.department)}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#0F294A] hover:shadow-md transition flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-[#0F294A] px-2.5 py-1 rounded-md border border-slate-200">
                      {job.department || 'General'}
                    </span>
                    {job.rank && (
                      <span className="text-[11px] font-mono text-slate-500">Rank {job.rank}</span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-[#0F294A] transition">
                    {job.title || job.role || job.name || 'Open Position'}
                  </h3>
                  {job.description && (
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{job.description}</p>
                  )}
                </div>
                <span className="text-xs font-bold text-[#0F294A] group-hover:underline">Apply Now →</span>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* APPLICATION STEPS */}
      <div id="how-to-apply" className="p-8 rounded-2xl bg-white border border-slate-200 space-y-5 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900">Application Process</h3>
        <div className="grid md:grid-cols-3 gap-6 text-sm text-slate-700">
          <div className="space-y-1.5">
            <span className="font-bold text-[#0F294A]">1. Submit Online</span>
            <p className="text-slate-600 text-xs leading-relaxed">
              Select a department and submit your application using your Roblox username and Discord User ID.
            </p>
          </div>
          <div className="space-y-1.5">
            <span className="font-bold text-[#0F294A]">2. Review &amp; Screening</span>
            <p className="text-slate-600 text-xs leading-relaxed">
              Human Resources and Senior Leadership review qualifications, conduct standing, and department fit.
            </p>
          </div>
          <div className="space-y-1.5">
            <span className="font-bold text-[#0F294A]">3. Track via Discord</span>
            <p className="text-slate-600 text-xs leading-relaxed">
              Check your status anytime in Discord with{' '}
              <code className="bg-slate-100 text-[#0F294A] px-1.5 py-0.5 rounded font-mono text-xs border border-slate-200">
                /myhistory
              </code>
              . Once accepted, manage your linked accounts at{' '}
              <a
                href="https://account.goldengladesms.org"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0F294A] underline"
              >
                account.goldengladesms.org
              </a>
              .
            </p>
          </div>
        </div>
      </div>

      {/* QUICK FAQ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
          <h4 className="font-bold text-slate-900 text-sm">Can I apply for more than one role?</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Yes, as long as you meet the requirements for each position. Submit separate applications under the matching department.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
          <h4 className="font-bold text-slate-900 text-sm">How do I check my application status?</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Use <code className="bg-white text-[#0F294A] px-1.5 py-0.5 rounded font-mono text-xs border border-slate-200">/myhistory</code> in our Discord server to view your live review progress at any time.
          </p>
        </div>
      </div>
    </div>
  );
}
