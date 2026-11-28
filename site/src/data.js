// Single source of truth for every word and number on the site.
// Source: "YASHVI GROUP OF COMPANIES Profile.docx".
// Photos are served straight from the shared Google Drive folders by file ID.
// ponytail: Drive rate-limits bursts (HTTP 429). Before launch, export these to public/img and change `drive` to return `/img/${id}.webp`.
export const drive = (id, w = 1600) => `https://lh3.googleusercontent.com/d/${id}=w${w}`
// null = no photo supplied yet; renders a labelled slot.

// =s0 serves the original PNG; resized variants come back as JPEG with a black background.
export const logo = 'https://lh3.googleusercontent.com/d/1gx_aXZBUh0iVFqwvUZ9Z35ZlLFCQuwVE=s0'

export const hero = {
  title: 'Building businesses. Creating value.',
  sub: 'A diversified group from Surat, Gujarat, spanning commodities, infrastructure, hospitality, real estate, entertainment, media and social impact.',
  img: drive('1T11mpekvksvj28M311qLyWKVr69P_1fD', 2400),
}

export const glance = {
  headline: { value: '₹53.8 B', label: 'Group turnover, FY 2025-26' },
  stats: [
    { value: '11', label: 'Business verticals' },
    { value: '09', label: 'Companies and entities' },
    { value: '250+', label: 'Employees' },
    { value: '2013', label: 'In the coal industry since' },
    { value: 'West Coast', label: 'Of India, geographic presence' },
  ],
}

export const founder = {
  name: 'Mr. Paresh Khandelwal',
  role: 'Founder and Director',
  img: null, // TODO: founder portrait, 1200x1500
  story: [
    'He began his career with Anik Industries (Ruchi Group) as Regional Head, South Gujarat, leading the Coal Division.',
    'In December 2014 he imported his first coal shipment. That single cargo became the base of a group now active across eleven verticals.',
    'Through Yashvi Foundation he also leads work in education, healthcare, food distribution and community welfare.',
  ],
}

// TODO: years for each milestone after 2014 (not in the profile yet)
export const journey = [
  { year: '2013', title: 'Coal', text: 'Presence across sourcing, procurement, logistics and industrial supply.' },
  { year: '2014', title: 'First shipment', text: 'The entrepreneurial journey begins with a first coal import.' },
  { title: 'Industrial Salt', text: 'Manufacturing, processing and trading through Sunshine Coalmin.' },
  { title: 'RMC and Infrastructure', text: 'Ready-Mix Concrete and construction materials through Yashvi Greeneco.' },
  { title: 'Dairy and Organic Foods', text: 'A technology-driven dairy ecosystem, in development.' },
  { title: 'Lifestyle', text: 'Kratos Lifestyle Club opens.' },
  { title: 'Workspaces', text: 'Premium flexible offices in association with Regus.' },
  { title: 'Real Estate', text: 'Commercial leasing to national and international brands.' },
  { title: 'Hospitality', text: 'Holiday Inn Express, Surat, with IHG Hotels and Resorts.' },
  { title: 'Entertainment', text: 'Yashvi Entertainments and its flagship, Yashvi Navratri.' },
  { title: 'Digital Media', text: 'Yashvi Voice and Yashvi News.' },
  { title: 'Social Impact', text: 'Yashvi Foundation and its five pillars of change.' },
]

// layout: 'full' | 'split' | 'split-r' | 'bento'. extra: optional custom block rendered in Ventures.jsx
export const pillars = [
  {
    verb: 'Source',
    ventures: [
      {
        id: 'coal', name: 'Coal', entity: 'Yashvi Coal & Minerals Pvt. Ltd.', layout: 'full', extra: 'coal',
        title: 'The flagship that started it all.',
        text: 'International sourcing, bulk procurement and supply for power plants, industrial houses and manufacturers, with blending and fuel optimisation that help customers cut fuel cost.',
        img: null,
        stats: [
          { value: '28M+ MT', label: 'Coal handled per year' },
          { value: '67+', label: 'Industrial customers' },
          { value: '14', label: 'Major ports served' },
          { value: '12+', label: 'Years in the industry' },
        ],
      },
      {
        id: 'salt', name: 'Industrial Salt', entity: 'Sunshine Coalmin Pvt. Ltd.', layout: 'split', extra: 'salt',
        title: '9,500 acres of salt works.',
        text: 'An integrated manufacturing, procurement and distribution network serving industrial consumers.',
        img: null,
        stats: [
          { value: '9,500 acres', label: 'Salt works' },
          { value: '14,00,000 MT', label: 'Raw salt per year' },
          { value: '13,00,000 MT', label: 'Washed salt capability' },
          { value: '12,00,000 MT', label: 'Stockyard capacity' },
        ],
      },
    ],
  },
  {
    verb: 'Build',
    ventures: [
      {
        id: 'rmc', name: 'RMC and Infrastructure', entity: 'Yashvi Greeneco LLP', layout: 'split-r', extra: 'rmc',
        title: 'Concrete behind Surat’s landmarks.',
        text: 'Ready-Mix Concrete for residential, commercial, high-rise and large infrastructure work, including Surat’s tallest commercial space and Surat International Airport.',
        img: null,
        // TODO: confirm capacity (profile says both 135 and 578 m³/hr)
        stats: [
          { value: '07', label: 'RMC batching plants' },
          { value: '1,40,000+ m³', label: 'Concrete supplied' },
        ],
      },
      {
        id: 'realestate', name: 'Commercial Real Estate', entity: 'Yashvi Group', layout: 'bento', extra: 'realestate',
        title: 'Retail addresses on Gaurav Path, Pal.',
        text: 'Premium commercial spaces leased to established national and international brands, chosen for visibility, access and long-term tenancy.',
        img: null,
        stats: [],
      },
    ],
  },
  {
    verb: 'Nourish',
    ventures: [
      {
        id: 'dairy', name: 'Dairy and Organic Foods', entity: 'Yashvi Organics Pvt. Ltd.', layout: 'split', status: 'In development',
        title: 'Farm-fresh nutrition, direct to homes.',
        text: 'A planned technology-driven dairy with scientific cattle care and quality-controlled processing, sold through its own outlets and a digital ordering platform. Not yet in commercial operation.',
        img: null,
        tags: ['Fresh Milk', 'High-Protein Milk', 'Premium Ice Cream', 'Pure Ghee', 'Fresh Curd', 'Paneer'],
        stats: [],
      },
      {
        id: 'kratos', name: 'Kratos Lifestyle Club', entity: 'Kratos Lifestyle', layout: 'bento',
        title: 'Fitness, wellness and community.',
        text: 'Modern fitness infrastructure and expert trainers, built for healthier, more active lives.',
        img: drive('1D2MCFJ8J5S6t7Xvrx4YCXPU0r7TVFnQN'),
        gallery: [drive('1Px0Gp9WWfpZiPCR8Wd0bfwT1L7afh3yo', 1200), drive('1Y9qWbAO77jSV7gggtmiFPQoZYGKgejFV', 1200)],
        // TODO: confirm "20+ fitness equipment" before adding it back
        stats: [
          { value: '65,000 sq ft', label: 'Facility' },
          { value: '4,800+', label: 'Active members' },
          { value: '15+', label: 'Trainers' },
        ],
      },
    ],
  },
  {
    verb: 'Work and host',
    ventures: [
      {
        id: 'regus', name: 'Regus Workspaces', entity: 'In association with Regus', layout: 'split-r',
        title: 'Flexible offices for a growing city.',
        text: 'Regus’s global workspace standard, operated in Surat with premium facilities and business connectivity.',
        img: null,
        stats: [
          { value: '12,800 sq ft', label: 'Workspace' },
          { value: '160+', label: 'Workstations' },
          { value: '60+', label: 'Private offices' },
          { value: '5+', label: 'Meeting rooms' },
        ],
      },
      {
        id: 'hotel', name: 'Holiday Inn Express, Surat', entity: 'With IHG Hotels and Resorts', layout: 'full',
        title: 'Global hospitality, arriving in Surat.',
        text: 'A 110-room hotel for business and leisure travellers, built to IHG standards.',
        img: null,
        stats: [
          { value: '110', label: 'Rooms' },
          { value: '06', label: 'Floors' },
          { value: '03', label: 'F&B outlets' },
          { value: '750+', label: 'Event capacity' },
          { value: '₹100 Cr', label: 'Project investment' },
        ],
      },
    ],
  },
  {
    verb: 'Experience',
    ventures: [
      {
        id: 'entertainment', name: 'Yashvi Entertainments', entity: 'Flagship IP: Yashvi Navratri', layout: 'split', extra: 'umbrella',
        title: 'Live experiences that bring Surat together.',
        text: 'In three years, one of the city’s recognised names in festivals, celebrity concerts and signature celebrations.',
        img: drive('196EaIW-Xlzk_0jQQZ9abx6mIuQuLFk3k', 1400),
        stats: [
          { value: '9,75,000+', label: 'Audience reach' },
          { value: '28+', label: 'Brand partnerships' },
          { value: '10+', label: 'Renowned artists' },
          { value: '7', label: 'Signature events' },
          { value: '₹250 Cr+', label: 'Business and event value' },
        ],
      },
    ],
  },
  {
    verb: 'Connect',
    ventures: [
      {
        id: 'media', name: 'Yashvi Voice and Yashvi News', entity: 'Digital media', layout: 'media',
        title: 'Local stories, told at city scale.',
        text: 'Two independent platforms for local stories, creative content and timely news across Surat and beyond.',
        img: null,
        channels: [
          { name: 'Yashvi Voice', reach: '3,54,89,826', reachLabel: 'Monthly reach', followers: '5,20,134', pieces: '1,701 content pieces' },
          { name: 'Yashvi News', reach: '3,26,39,064', reachLabel: 'Monthly readers', followers: '2,36,913', pieces: '1,575 news stories' },
        ],
        stats: [],
      },
    ],
  },
]

export const coal = {
  origins: ['Indonesia', 'South Africa', 'Russia', 'Australia'],
  chain: ['International procurement', 'Shipping', 'Port handling', 'Stevedoring', 'Stockyard', 'Inland logistics', 'Quality assessment', 'Final delivery'],
}

export const salt = [
  { label: 'Washery, 60 TPH', value: '3 units' },
  { label: 'Washery, 125 TPH', value: '2 units' },
  { label: 'Additional secured supply', value: '9,00,000 MT' },
]

export const rmc = {
  projects: ['Surat International Airport', 'Hi Tech (Vasupujya Rio Crest)', 'L&T', 'SMC Road'],
  clients: ['Eco Group', 'Shantam Group', 'Satvat Group', 'Vasupujya Group'],
}

export const realestate = {
  stats: [
    { display: '1,05,000+', unit: 'sq ft', label: 'Commercial portfolio' },
    { display: '15+', label: 'Properties' },
    { display: '5+', label: 'Brands' },
    { display: '₹178 Cr+', label: 'Property value' },
  ],
  brands: ['Zudio', 'Burger King'], // TODO: logo usage approval
}

export const umbrella = {
  name: 'Yashvi Entertainments',
  capabilities: ['Event production', 'Artist management', 'Ticketing', 'Brand partnerships', 'Digital promotions'],
  formats: ['Yashvi Navratri', 'Celebrity concerts', 'Cultural festivals', 'Signature celebrations'],
}

export const financials = {
  turnover: [
    { year: 'FY 2023-24', value: 30.36 },
    { year: 'FY 2024-25', value: 39.25 },
    { year: 'FY 2025-26', value: 53.86 }, // TODO: profile header says 53.83, company rows sum to 53.86
  ],
  byCompany: [
    { name: 'Sunshine Coalmin Pvt. Ltd.', business: 'Industrial Salt', value: 28.33 },
    { name: 'Yashvi Coal & Minerals Pvt. Ltd.', business: 'Coal', value: 18.81 },
    { name: 'Global Logistics & Yashvi Entertainments', business: 'Logistics and Entertainment', value: 3.81 },
    { name: 'Sunshine Industries', business: 'Industrial', value: 2.19 },
    { name: 'Yashvi Greeneco LLP', business: 'RMC and Infrastructure', value: 0.53 },
    { name: 'Kratos Lifestyle', business: 'Lifestyle', value: 0.19 },
  ],
}

export const ecosystem = [
  { verb: 'Source', items: 'Coal, Salt' },
  { verb: 'Build', items: 'RMC, Real Estate' },
  { verb: 'Nourish', items: 'Dairy, Fitness' },
  { verb: 'Work and host', items: 'Regus, Hospitality' },
  { verb: 'Experience', items: 'Entertainment' },
  { verb: 'Connect', items: 'Voice, News' },
  { verb: 'Impact', items: 'Yashvi Foundation' },
]

export const foundation = {
  title: 'Growth measured by the lives it touches.',
  text: 'Yashvi Foundation Charitable Trust works through five pillars of change, guided by compassion, dignity and inclusion.',
  pillars: [
    { name: 'Sneh Kiran', text: 'Care and support for those in need.', img: drive('13qyS_YiKACUogbS9425QL5HiYMagDPDJ', 900) },
    { name: 'Udaan', text: 'Opportunities that help people rise.', img: drive('16tokdwt0-UKsqlro0SCb7Hny__ZhOLO8', 900) },
    { name: 'Umeed', text: 'Support for families facing hard times.', img: drive('1uKq9NUwMKoFUbajLcDj11qWkA5U11Klu', 900) },
    { name: 'Utsav', text: 'Celebrations that bring communities together.', img: drive('1QX5zqA94rrdexX5sZ1ptgb6dOmblzgcO', 900) },
    { name: 'Ann Seva and Prasadam', text: 'Meals shared with those who need them.', img: drive('1AdwOIyykODe0X_QiKzMx7QygyncLxHil', 900) },
  ],
  // TODO: confirm "870+ lives impacted" before publishing it
  stats: [
    { value: '8,78,690+', label: 'Meals and prasadam served' },
    { value: '8,450+', label: 'Healthcare initiatives' },
    { value: '6,730+', label: 'Education initiatives' },
    { value: '100+', label: 'Community initiatives' },
    { value: '₹7 Cr+', label: 'Social contribution' },
  ],
}

export const vision = 'To build a diversified and enduring business group that creates value through entrepreneurship, capability, innovation and responsible growth.'

// TODO: real contact details
export const contact = {
  email: 'investors@yashvigroup.example',
  address: 'Registered office, Surat, Gujarat, India',
}
