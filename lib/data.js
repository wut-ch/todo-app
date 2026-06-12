export const CITIES = [
  'Beijing',
  'Shanghai',
  'Shenzhen',
  'Hangzhou',
  'Guangzhou',
  'Chengdu',
];

export const EXPERIENCE_LEVELS = [
  'No experience',
  '1-3 years',
  '3-5 years',
  '5-10 years',
  '10+ years',
];

export const SALARY_RANGES = [
  { label: 'Under 10K', value: '0-10' },
  { label: '10-20K', value: '10-20' },
  { label: '20-40K', value: '20-40' },
  { label: '40K+', value: '40-999' },
];

export const COMPANIES = [
  {
    id: 1,
    name: 'ByteLeap',
    initials: 'BL',
    color: 'bg-indigo-500',
    industry: 'Internet / Content Platforms',
    size: '10,000+ employees',
    stage: 'Publicly listed',
    city: 'Beijing',
    intro:
      'ByteLeap builds short-video and content recommendation products used by hundreds of millions of people every day. Our engineering culture moves fast, measures everything, and ships globally.',
    perks: ['Free three meals', 'Annual bonus', 'Stock options', 'Gym on site', 'Shuttle bus'],
  },
  {
    id: 2,
    name: 'Tencloud',
    initials: 'TC',
    color: 'bg-blue-500',
    industry: 'Cloud Computing / SaaS',
    size: '1,000-9,999 employees',
    stage: 'Series D',
    city: 'Shenzhen',
    intro:
      'Tencloud provides cloud infrastructure and developer tools for startups across Asia. We obsess over reliability and developer experience.',
    perks: ['Flexible hours', 'Remote Fridays', 'Health insurance', 'Annual trip'],
  },
  {
    id: 3,
    name: 'Alipath',
    initials: 'AP',
    color: 'bg-orange-500',
    industry: 'Fintech / Payments',
    size: '10,000+ employees',
    stage: 'Publicly listed',
    city: 'Hangzhou',
    intro:
      'Alipath powers digital payments and inclusive finance for small businesses. Join us to build financial infrastructure at planetary scale.',
    perks: ['Six insurances', 'Housing fund', 'Stock options', 'Paid parental leave'],
  },
  {
    id: 4,
    name: 'MeiTuanGo',
    initials: 'MG',
    color: 'bg-amber-500',
    industry: 'Local Services / O2O',
    size: '10,000+ employees',
    stage: 'Publicly listed',
    city: 'Beijing',
    intro:
      'MeiTuanGo connects consumers with local merchants for food delivery, travel, and in-store services. We solve hard logistics problems in the real world.',
    perks: ['Meal allowance', 'Annual bonus', 'Team building', 'Snacks all day'],
  },
  {
    id: 5,
    name: 'Pinnovate',
    initials: 'PV',
    color: 'bg-rose-500',
    industry: 'E-commerce',
    size: '1,000-9,999 employees',
    stage: 'Series C',
    city: 'Shanghai',
    intro:
      'Pinnovate is a social commerce platform reinventing group buying. Small team, huge GMV, and plenty of ownership for every engineer.',
    perks: ['Above-market pay', 'Stock options', 'Free fruit', 'Late-night taxi'],
  },
  {
    id: 6,
    name: 'DeepSight AI',
    initials: 'DS',
    color: 'bg-violet-600',
    industry: 'Artificial Intelligence',
    size: '100-499 employees',
    stage: 'Series B',
    city: 'Shenzhen',
    intro:
      'DeepSight AI researches and deploys large multimodal models for industrial inspection and robotics. Publish, patent, and ship — all three.',
    perks: ['GPU cluster access', 'Conference budget', 'Flexible hours', 'Stock options'],
  },
  {
    id: 7,
    name: 'NetSphere Games',
    initials: 'NG',
    color: 'bg-emerald-500',
    industry: 'Gaming',
    size: '500-999 employees',
    stage: 'Publicly listed',
    city: 'Guangzhou',
    intro:
      'NetSphere Games crafts mobile and PC games played around the world. We care about craft, frame rates, and player joy.',
    perks: ['Game allowance', 'Annual bonus', 'Free gym', 'Birthday gifts'],
  },
  {
    id: 8,
    name: 'Chengdu Rocket',
    initials: 'CR',
    color: 'bg-cyan-500',
    industry: 'Enterprise Software',
    size: '20-99 employees',
    stage: 'Series A',
    city: 'Chengdu',
    intro:
      'Chengdu Rocket builds collaboration software for distributed teams. Early-stage energy with a relaxed Chengdu pace — and panda-level snacks.',
    perks: ['Equity for everyone', 'Flat team', 'Flexible remote', 'Pet-friendly office'],
  },
];

export const BOSSES = [
  { id: 1, name: 'Wang Lei', title: 'Engineering Director', companyId: 1, active: 'Online today' },
  { id: 2, name: 'Chen Jing', title: 'HR Manager', companyId: 1, active: 'Active this week' },
  { id: 3, name: 'Liu Yang', title: 'CTO', companyId: 2, active: 'Online today' },
  { id: 4, name: 'Zhang Wei', title: 'Tech Lead', companyId: 3, active: 'Online today' },
  { id: 5, name: 'Sun Min', title: 'Recruiting Lead', companyId: 4, active: 'Active this week' },
  { id: 6, name: 'Zhao Qiang', title: 'VP of Engineering', companyId: 5, active: 'Online today' },
  { id: 7, name: 'Dr. Xu Fang', title: 'Head of Research', companyId: 6, active: 'Online today' },
  { id: 8, name: 'Huang Bo', title: 'Studio Director', companyId: 7, active: 'Active this month' },
  { id: 9, name: 'Li Na', title: 'Co-founder & CEO', companyId: 8, active: 'Online today' },
];

export const JOBS = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    salaryMin: 30,
    salaryMax: 50,
    salaryMonths: 16,
    city: 'Beijing',
    district: 'Haidian',
    experience: '3-5 years',
    education: "Bachelor's",
    tags: ['React', 'TypeScript', 'Next.js', 'Performance'],
    bossId: 1,
    companyId: 1,
    postedDaysAgo: 1,
    hot: true,
    description:
      'Own the web experience of a recommendation feed used by 100M+ daily users. You will build interaction-heavy interfaces, drive Core Web Vitals, and collaborate with designers and ML engineers to ship experiments weekly.',
    requirements: [
      'Deep knowledge of React and modern state management',
      'Experience profiling and optimizing large single-page applications',
      'Solid understanding of HTTP, caching, and CDN behavior',
      'Bonus: experience with SSR frameworks such as Next.js',
    ],
  },
  {
    id: 2,
    title: 'Backend Engineer (Go)',
    salaryMin: 25,
    salaryMax: 45,
    salaryMonths: 15,
    city: 'Beijing',
    district: 'Chaoyang',
    experience: '3-5 years',
    education: "Bachelor's",
    tags: ['Go', 'Kubernetes', 'gRPC', 'High concurrency'],
    bossId: 1,
    companyId: 1,
    postedDaysAgo: 2,
    hot: true,
    description:
      'Design and operate microservices handling millions of QPS for the content feed. You will own services end to end: API design, storage, observability, and capacity planning.',
    requirements: [
      'Strong Go (or willingness to switch from Java/C++)',
      'Experience with distributed systems and message queues',
      'Comfortable with on-call and production debugging',
    ],
  },
  {
    id: 3,
    title: 'Product Manager - Creator Tools',
    salaryMin: 25,
    salaryMax: 40,
    salaryMonths: 14,
    city: 'Beijing',
    district: 'Haidian',
    experience: '3-5 years',
    education: "Bachelor's",
    tags: ['Product strategy', 'Data-driven', 'B-side'],
    bossId: 2,
    companyId: 1,
    postedDaysAgo: 4,
    hot: false,
    description:
      'Define the roadmap for tools that help 10M creators grow. You will run user research, write crisp PRDs, and partner with engineering to ship fast.',
    requirements: [
      '3+ years of product management at a consumer internet company',
      'Strong analytical skills; SQL is a plus',
      'Excellent written and verbal communication',
    ],
  },
  {
    id: 4,
    title: 'Site Reliability Engineer',
    salaryMin: 28,
    salaryMax: 48,
    salaryMonths: 15,
    city: 'Shenzhen',
    district: 'Nanshan',
    experience: '3-5 years',
    education: "Bachelor's",
    tags: ['SRE', 'Kubernetes', 'Terraform', 'Observability'],
    bossId: 3,
    companyId: 2,
    postedDaysAgo: 1,
    hot: true,
    description:
      'Keep a multi-region cloud platform at 99.99% availability. You will automate everything, build SLO dashboards, and lead incident reviews without blame.',
    requirements: [
      'Production experience with Kubernetes at scale',
      'Infrastructure-as-code mindset (Terraform/Pulumi)',
      'Strong Linux and networking fundamentals',
    ],
  },
  {
    id: 5,
    title: 'Cloud Solutions Architect',
    salaryMin: 35,
    salaryMax: 60,
    salaryMonths: 14,
    city: 'Shenzhen',
    district: 'Futian',
    experience: '5-10 years',
    education: "Bachelor's",
    tags: ['Pre-sales', 'Cloud architecture', 'Customer-facing'],
    bossId: 3,
    companyId: 2,
    postedDaysAgo: 6,
    hot: false,
    description:
      'Partner with enterprise customers to design cloud architectures on Tencloud. You will run technical workshops, build proofs of concept, and feed customer insight back into product.',
    requirements: [
      '5+ years in solutions architecture or backend engineering',
      'Excellent presentation skills in English and Mandarin',
      'Cloud certifications are a plus',
    ],
  },
  {
    id: 6,
    title: 'Java Engineer - Payments Core',
    salaryMin: 30,
    salaryMax: 55,
    salaryMonths: 16,
    city: 'Hangzhou',
    district: 'Xihu',
    experience: '3-5 years',
    education: "Bachelor's",
    tags: ['Java', 'Distributed transactions', 'Fintech'],
    bossId: 4,
    companyId: 3,
    postedDaysAgo: 3,
    hot: true,
    description:
      'Build the transaction core that settles billions of RMB daily. Correctness first, then performance: idempotency, reconciliation, and exactly-once semantics are your daily bread.',
    requirements: [
      'Strong Java and JVM tuning experience',
      'Understanding of distributed transactions and consistency models',
      'Experience in payments, banking, or trading systems preferred',
    ],
  },
  {
    id: 7,
    title: 'Risk Algorithm Engineer',
    salaryMin: 35,
    salaryMax: 65,
    salaryMonths: 16,
    city: 'Hangzhou',
    district: 'Binjiang',
    experience: '3-5 years',
    education: "Master's",
    tags: ['Machine learning', 'Risk control', 'Python'],
    bossId: 4,
    companyId: 3,
    postedDaysAgo: 5,
    hot: false,
    description:
      'Fight fraud with ML. You will build real-time risk models that score transactions in under 50ms and iterate against adversaries who never sleep.',
    requirements: [
      'Solid ML fundamentals and feature engineering experience',
      'Production Python plus one compiled language',
      'Experience with real-time inference is a strong plus',
    ],
  },
  {
    id: 8,
    title: 'Delivery Algorithm Engineer',
    salaryMin: 28,
    salaryMax: 50,
    salaryMonths: 15,
    city: 'Beijing',
    district: 'Chaoyang',
    experience: '1-3 years',
    education: "Master's",
    tags: ['Operations research', 'C++', 'Routing'],
    bossId: 5,
    companyId: 4,
    postedDaysAgo: 2,
    hot: true,
    description:
      'Optimize dispatch for millions of food delivery orders per day. Shave seconds off routes, balance rider workload, and watch your code play out on city streets in real time.',
    requirements: [
      'Background in operations research, graph algorithms, or combinatorial optimization',
      'Strong C++ or Java',
      'Curiosity about real-world logistics',
    ],
  },
  {
    id: 9,
    title: 'Android Engineer',
    salaryMin: 20,
    salaryMax: 38,
    salaryMonths: 14,
    city: 'Beijing',
    district: 'Wangjing',
    experience: '1-3 years',
    education: "Bachelor's",
    tags: ['Android', 'Kotlin', 'Jetpack Compose'],
    bossId: 5,
    companyId: 4,
    postedDaysAgo: 7,
    hot: false,
    description:
      'Build the consumer app used by 400M people to order lunch. You will modernize the codebase to Compose, improve cold-start time, and ship weekly.',
    requirements: [
      'Solid Kotlin and Android SDK knowledge',
      'Experience with modular app architecture',
      'Eye for smooth UI and animation',
    ],
  },
  {
    id: 10,
    title: 'Growth Data Analyst',
    salaryMin: 18,
    salaryMax: 30,
    salaryMonths: 14,
    city: 'Shanghai',
    district: 'Changning',
    experience: '1-3 years',
    education: "Bachelor's",
    tags: ['SQL', 'A/B testing', 'Python'],
    bossId: 6,
    companyId: 5,
    postedDaysAgo: 3,
    hot: false,
    description:
      'Find the levers that move GMV. You will design experiments, build dashboards, and present insights directly to the VP of Growth every week.',
    requirements: [
      'Fluent SQL and at least one scripting language',
      'Statistics fundamentals: power, significance, causal inference basics',
      'Strong storytelling with data',
    ],
  },
  {
    id: 11,
    title: 'Senior Full-stack Engineer',
    salaryMin: 30,
    salaryMax: 55,
    salaryMonths: 15,
    city: 'Shanghai',
    district: 'Pudong',
    experience: '5-10 years',
    education: "Bachelor's",
    tags: ['Node.js', 'React', 'PostgreSQL', 'Ownership'],
    bossId: 6,
    companyId: 5,
    postedDaysAgo: 1,
    hot: true,
    description:
      'Own entire product surfaces from database schema to pixel. Small pods, direct access to users, and a deploy pipeline measured in minutes.',
    requirements: [
      'Comfortable across the stack: Node.js/Go on the back, React on the front',
      'Track record of shipping products end to end',
      'Pragmatic taste for tests and tooling',
    ],
  },
  {
    id: 12,
    title: 'LLM Research Engineer',
    salaryMin: 50,
    salaryMax: 90,
    salaryMonths: 16,
    city: 'Shenzhen',
    district: 'Nanshan',
    experience: '1-3 years',
    education: 'PhD',
    tags: ['LLM', 'PyTorch', 'CUDA', 'Multimodal'],
    bossId: 7,
    companyId: 6,
    postedDaysAgo: 1,
    hot: true,
    description:
      'Train and align multimodal models for industrial robotics. You will run experiments on a 1,000-GPU cluster, publish at top venues, and see your models drive physical machines.',
    requirements: [
      'Strong PyTorch and distributed training experience',
      'Publications at NeurIPS/ICML/CVPR or equivalent industry experience',
      'CUDA kernel optimization is a plus',
    ],
  },
  {
    id: 13,
    title: 'Computer Vision Engineer',
    salaryMin: 35,
    salaryMax: 60,
    salaryMonths: 15,
    city: 'Shenzhen',
    district: 'Bao\'an',
    experience: '3-5 years',
    education: "Master's",
    tags: ['CV', 'Defect detection', 'Edge deployment'],
    bossId: 7,
    companyId: 6,
    postedDaysAgo: 4,
    hot: false,
    description:
      'Deploy vision models that inspect production lines at 200 frames per second. You will own the full loop: data collection, training, quantization, and edge deployment.',
    requirements: [
      'Hands-on experience with detection/segmentation models',
      'Model compression and deployment (TensorRT, ONNX)',
      'Willingness to visit factory floors occasionally',
    ],
  },
  {
    id: 14,
    title: 'Game Client Engineer (Unity)',
    salaryMin: 22,
    salaryMax: 40,
    salaryMonths: 14,
    city: 'Guangzhou',
    district: 'Tianhe',
    experience: '1-3 years',
    education: "Bachelor's",
    tags: ['Unity', 'C#', 'Gameplay', 'Shaders'],
    bossId: 8,
    companyId: 7,
    postedDaysAgo: 5,
    hot: false,
    description:
      'Build gameplay systems for a stylized open-world mobile game. You will work shoulder to shoulder with artists and designers to make every frame feel great.',
    requirements: [
      'Strong C# and Unity engine knowledge',
      'Understanding of rendering pipeline and performance budgets',
      'Shipped at least one title (or an impressive side project)',
    ],
  },
  {
    id: 15,
    title: 'Game Server Engineer',
    salaryMin: 25,
    salaryMax: 45,
    salaryMonths: 15,
    city: 'Guangzhou',
    district: 'Tianhe',
    experience: '3-5 years',
    education: "Bachelor's",
    tags: ['C++', 'Networking', 'Matchmaking'],
    bossId: 8,
    companyId: 7,
    postedDaysAgo: 8,
    hot: false,
    description:
      'Design server architecture for real-time battles with 100 players per match. Latency is the enemy; you will hunt it across every layer.',
    requirements: [
      'Strong C++ and network programming (TCP/UDP, reliability layers)',
      'Experience with game server frameworks or actor models',
      'Passion for games of any genre',
    ],
  },
  {
    id: 16,
    title: 'Founding Frontend Engineer',
    salaryMin: 20,
    salaryMax: 40,
    salaryMonths: 13,
    city: 'Chengdu',
    district: 'Gaoxin',
    experience: '1-3 years',
    education: "Bachelor's",
    tags: ['React', 'Equity', 'Startup', '0 to 1'],
    bossId: 9,
    companyId: 8,
    postedDaysAgo: 2,
    hot: true,
    description:
      'Be engineer #5 at a collaboration software startup. You will set the frontend architecture, talk to users directly, and shape both the product and the team culture.',
    requirements: [
      'Strong React fundamentals and product sense',
      'Bias for shipping; comfortable with ambiguity',
      'Bonus: design skills or open-source work we can browse',
    ],
  },
];

export function getCompany(id) {
  return COMPANIES.find((c) => c.id === Number(id)) || null;
}

export function getBoss(id) {
  return BOSSES.find((b) => b.id === Number(id)) || null;
}

export function getJob(id) {
  return JOBS.find((j) => j.id === Number(id)) || null;
}

export function getJobsByCompany(companyId) {
  return JOBS.filter((j) => j.companyId === Number(companyId));
}

export function searchJobs({ q = '', city = '', exp = '', salary = '' } = {}) {
  const query = q.trim().toLowerCase();
  let [min, max] = [0, Infinity];
  if (salary) {
    const [lo, hi] = salary.split('-').map(Number);
    if (!Number.isNaN(lo)) min = lo;
    if (!Number.isNaN(hi)) max = hi;
  }
  return JOBS.filter((job) => {
    if (city && job.city !== city) return false;
    if (exp && job.experience !== exp) return false;
    if (salary && (job.salaryMax < min || job.salaryMin > max)) return false;
    if (query) {
      const company = getCompany(job.companyId);
      const haystack = [job.title, job.city, company?.name, ...job.tags]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function formatSalary(job) {
  return `${job.salaryMin}-${job.salaryMax}K`;
}

export function formatPosted(days) {
  if (days <= 1) return 'Posted today';
  if (days < 7) return `Posted ${days} days ago`;
  return `Posted ${Math.floor(days / 7)} week${days >= 14 ? 's' : ''} ago`;
}
