import saltImg from '../assets/salt.avif'
import navratriWide from '../assets/navratri-wide.jpg'
import navratriTall from '../assets/navratri-tall.jpg'
// Single source of truth for every word and number on the site.
// Source: "YASHVI GROUP OF COMPANIES Profile.docx" (cross-checked line by line, 2026-11-28).
// Rule: only facts stated in the profile. Derived figures (CAGR, shares, sums) are computed in components from the numbers below.
// Photos are served straight from the shared Google Drive folders by file ID.
// Decision (owner): keep Drive links, no local copies.
// ponytail: Drive rate-limits bursts (HTTP 429); if images go blank under traffic, export to public/img and point `drive` there.
export const drive = (id, w = 1600) => `https://lh3.googleusercontent.com/d/${id}=w${w}`
// Representative photos (Unsplash, free licence) where no real photo exists yet.
// TODO: replace each stock() with drive('<id>') once the real photo is uploaded (see IMAGE_ASSETS.md).
const stock = (id, w = 1600) => `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`

// =s0 serves the original PNG; resized variants come back as JPEG with a black background, so logos use this.
const driveOriginal = (id) => `https://lh3.googleusercontent.com/d/${id}=s0`
// TODO: confirm this Drive file is the approved group logo (profile only has a [Group Logo] placeholder).
export const logo = driveOriginal('1gx_aXZBUh0iVFqwvUZ9Z35ZlLFCQuwVE')

// FY 2025-26: the profile states ₹53.83 B as consolidated group turnover (cover, Group at a Glance, consolidated table),
// while its company-wise rows total ₹53.86 B. We show 53.83 as group turnover and 53.86 only as the company-wise total, with a note.
// TODO: company to confirm the reconciliation.
export const financials = {
  turnover: [
    { year: 'FY 2023-24', value: 30.36 },
    { year: 'FY 2024-25', value: 39.25 },
    { year: 'FY 2025-26', value: 53.83 },
  ],
  companyTotal: 53.86,
  // Turnover is reported by company. business: used only to group coal and salt companies; label: sub-line under the company name.
  byCompany: [
    { name: 'Sunshine Coalmin Pvt. Ltd.', business: 'Industrial Salt', label: 'Industrial salt company', value: 28.33 },
    { name: 'Yashvi Coal & Minerals Pvt. Ltd.', business: 'Coal', label: 'Coal company', value: 18.81 },
    { name: 'Global Logistics & Yashvi Entertainments', value: 3.81 },
    { name: 'Sunshine Industries', value: 2.19 },
    { name: 'Yashvi Greeneco LLP', business: 'RMC and Infrastructure', label: 'RMC and infrastructure company', value: 0.53 },
    { name: 'Kratos Lifestyle', business: 'Lifestyle', label: 'Lifestyle company', value: 0.19 },
  ],
  note: 'Figures as reported by the Group in its company profile. Company-wise turnover totals ₹53.86 B against reported consolidated group turnover of ₹53.83 B.',
}

export const hero = {
  title: 'Building businesses. Creating value.',
  sub: 'From coal and salt to concrete, live events and community: eleven businesses, one group, built in Surat. FY 2025-26 turnover ₹53.83 B.',
  // imgTall: optional portrait version, shown on portrait screens (phones).
  // Rotating backdrop in story order: Source > Build > Experience > Impact, core revenue first. stat: one proof point per slide.
  // TODO: replace the three stock() slides with real drone shots of coal port, salt works and an RMC plant (IMAGE_ASSETS.md #8).
  slides: [
    { img: drive('1zGLp8cySBaKVVUFNSrYy7_AFy-qi53mj', 2400), label: 'Yashvi Foundation', stat: '8,78,690+ meals and prasadam served', alt: 'Yashvi Foundation education initiative', id: 'foundation' },
    { img: stock('photo-1523848309072-c199db53f137', 2400), label: 'Coal', stat: '28M+ MT handled a year', alt: 'Excavators and haul trucks working in an open-pit coal mine', id: 'coal' },
    { img: saltImg, label: 'Industrial Salt', stat: 'Approx. 9,500 acres of salt works', alt: 'A white salt heap beside salt evaporation ponds', id: 'salt' },
    { img: stock('photo-1466803136990-7c174b34ff32', 2400), label: 'RMC and Infrastructure', stat: '07 RMC batching plants', alt: 'Aerial view of a large construction site', id: 'rmc' },
    { img: navratriWide, imgTall: navratriTall, label: 'Yashvi Navratri', stat: '9,75,000+ audience reach', alt: 'Singers and performers on stage at Yashvi Navratri, flagship event of Yashvi Entertainments', id: 'entertainment' },
  ],
}

// Growth highlights. The coal and salt share is derived in the component from financials.byCompany.
export const highlights = {
  title: 'A diversified group with an industrial core.',
  stats: [
    { value: '11', label: 'Business verticals' },
    { value: '09', label: 'Companies and entities' },
    { value: '250+', label: 'Employees and workforce' },
  ],
  points: [
    {
      title: 'Commodity scale',
      figure: 'Pillars rising like heaped stockpiles',
      share: true, // value and sentence derived in Highlights from financials.byCompany
    },
    {
      title: 'Supply chain depth',
      figure: 'A hub lighting paths out to its branches',
      value: '28M+ MT',
      text: 'Coal handled per year, with 67+ industrial customers and 14 major ports served.',
    },
    {
      title: 'Infrastructure credentials',
      figure: 'A lift travelling between the floors of a building',
      value: '1,40,000+ m³',
      text: 'Cubic metres supplied to RMC client groups. Yashvi Greeneco’s construction materials were used in Surat’s tallest commercial space, and its RMC within Surat International Airport premises.',
    },
    {
      title: 'Consumer and community reach',
      figure: 'Tiles linked around a central hub',
      value: '9,75,000+',
      text: 'Event audience reach, alongside around 4,800+ active Kratos members and 8,78,690+ meals and prasadam served by Yashvi Foundation.',
    },
  ],
}

// Group Portfolio at a Glance (profile table) + the ecosystem flow.
export const portfolio = {
  title: 'One group. Multiple engines of growth.',
  text: 'An industrial commodities-led business that has grown into a portfolio spanning infrastructure, consumer, lifestyle, hospitality, experiences, media and social development.',
  sectors: [
    { sector: 'Energy and Commodities', interests: 'Coal, Industrial Salt', metric: 'coalSalt', id: 'coal' },
    { sector: 'Infrastructure', interests: 'RMC, Construction Materials', metric: '07 RMC batching plants', id: 'rmc' },
    { sector: 'Real Estate', interests: 'Commercial Leasing, Retail Infrastructure', metric: '1,05,000+ sq ft portfolio', id: 'realestate' },
    { sector: 'Consumer and Nutrition', interests: 'Dairy, Organic Foods', metric: 'In development', id: 'dairy' },
    { sector: 'Lifestyle and Wellness', interests: 'Kratos Lifestyle Club', metric: 'Approx. 4,800+ active members', id: 'kratos' },
    { sector: 'Workspaces', interests: 'Regus', metric: '160+ workstations', id: 'regus' },
    { sector: 'Hospitality', interests: 'Holiday Inn Express', metric: '110-room project', id: 'hotel' },
    { sector: 'Entertainment', interests: 'Yashvi Entertainments', metric: '9,75,000+ audience reach', id: 'entertainment' },
    { sector: 'Digital Media', interests: 'Yashvi Voice, Yashvi News', metric: '5,20,134 Yashvi Voice followers', id: 'media' },
    { sector: 'Social Impact', interests: 'Yashvi Foundation', metric: '8,78,690+ meals and prasadam served', id: 'foundation' },
  ],
  // The seven stages of the Yashvi ecosystem, each holding its sectors (ids above) and one picture for the stage.
  // img null: the stage shows its figure set large instead of a photograph.
  stages: [
    { verb: 'Source', sectors: ['coal'], img: stock('photo-1697982888831-d6d34a40a3df', 900), alt: 'Bulk cargo port with cranes' },
    { verb: 'Build', sectors: ['rmc', 'realestate'], img: stock('photo-1527410651988-c2f385ccd3f7', 900), alt: 'Concrete mixer truck at a construction site' },
    { verb: 'Nourish and enable', sectors: ['dairy', 'kratos'], img: drive('1D2MCFJ8J5S6t7Xvrx4YCXPU0r7TVFnQN', 900), alt: 'Kratos Lifestyle Club facility' },
    { verb: 'Work and host', sectors: ['regus', 'hotel'], img: stock('photo-1621293954908-907159247fc8', 900), alt: 'Modern hotel lobby' },
    { verb: 'Experience', sectors: ['entertainment'], img: drive('196EaIW-Xlzk_0jQQZ9abx6mIuQuLFk3k', 900), alt: 'Performer on stage at Yashvi Navratri' },
    { verb: 'Connect', sectors: ['media'], img: null, figure: '5,20,134', unit: 'followers' },
    { verb: 'Impact', sectors: ['foundation'], img: drive('1zGLp8cySBaKVVUFNSrYy7_AFy-qi53mj', 900), alt: 'Yashvi Foundation education initiative' },
  ],
}

// tab: short label for the sector bar on /businesses (defaults to name).
// layout: 'full' | 'split' | 'split-r' | 'bento' | 'media'. extra: optional custom block rendered in Ventures.jsx.
// revenue: FY 2025-26 turnover of the operating entity, only where the profile reports it for that entity alone.
export const pillars = [
  {
    verb: 'Source',
    ventures: [
      {
        id: 'coal', name: 'Coal', entity: 'Yashvi Coal & Minerals Pvt. Ltd.', layout: 'full', extra: 'coal', revenue: '₹18.81 B',
        title: 'The Group’s flagship business, with coal industry presence since 2013.',
        text: 'International sourcing, bulk procurement and supply for power plants, industrial houses and manufacturers, with coal blending and fuel optimisation that help customers optimise overall fuel costs.',
        img: stock('photo-1697982888831-d6d34a40a3df', 2000),
        alt: 'Bulk cargo port with cranes',
        stats: [
          { value: '28M+ MT', label: 'Coal handled per year' },
          { value: '67+', label: 'Industrial customers' },
          { value: '14', label: 'Major ports served' },
          { value: '12+', label: 'Years of industry experience' },
        ],
      },
      {
        id: 'salt', name: 'Industrial Salt', entity: 'Sunshine Coalmin Pvt. Ltd.', layout: 'split', extra: 'salt', revenue: '₹28.33 B',
        title: 'Approx. 9,500 acres of salt works in Gujarat.',
        text: 'Salt manufacturing, processing and trading, serving industrial consumers through an integrated manufacturing, procurement and distribution network.',
        img: stock('photo-1770850697752-24787a889b4d', 1400),
        alt: 'Workers harvesting salt in shallow salt pans',
        stats: [
          { value: '9,500 acres', label: 'Salt works and processing (approx.)' },
          { value: '14,00,000 MT', label: 'Raw salt per year (approx.)' },
          { value: '13,00,000 MT', label: 'Washed salt capability per year (approx.)' },
          { value: '12,00,000 MT', label: 'Dedicated stockyard capacity' },
        ],
      },
    ],
  },
  {
    verb: 'Build',
    ventures: [
      {
        id: 'rmc', tab: 'RMC', name: 'RMC and Infrastructure', entity: 'Yashvi Greeneco LLP', layout: 'split-r', extra: 'rmc', revenue: '₹0.53 B',
        title: 'Building the foundations of growth.',
        text: 'Ready-Mix Concrete, construction materials and infrastructure solutions for residential, commercial, high-rise and large-scale infrastructure projects.',
        img: stock('photo-1527410651988-c2f385ccd3f7', 1400),
        alt: 'Concrete mixer truck at a construction site',
        // TODO: combined capacity withheld until the company confirms 135 or 578 m³/hr.
        stats: [
          { value: '07', label: 'RMC batching plants' },
          { value: '1,40,000+ m³', label: 'Cubic metres supplied to client groups' },
        ],
      },
      {
        id: 'realestate', tab: 'Real Estate', name: 'Commercial Real Estate', entity: 'Yashvi Group', layout: 'bento', extra: 'realestate',
        title: 'Creating strategic commercial destinations.',
        text: 'Premium commercial spaces leased to established national and international brands, with a focus on strategic locations, retail visibility, business accessibility and long-term associations.',
        img: stock('photo-1637666495020-0740caec198a'),
        alt: 'Glass-fronted retail storefront',
        stats: [],
      },
    ],
  },
  {
    verb: 'Nourish and enable',
    ventures: [
      {
        id: 'dairy', tab: 'Dairy', name: 'Dairy and Organic Foods', entity: 'Yashvi Organics Pvt. Ltd.', layout: 'split', status: 'In development',
        title: 'A future growth vertical.',
        text: 'A planned technology-driven dairy ecosystem with scientific cattle management and quality-controlled processing. It has not yet commenced commercial operations.',
        img: stock('photo-1572171945655-5f9393600cb3', 1400),
        alt: 'Aerial drone view of cattle grazing on green pasture',
        tagsLabel: 'Envisioned product portfolio',
        tags: ['Fresh Milk', 'High-Protein Milk', 'Premium Ice Creams', 'Pure Ghee', 'Fresh Curd', 'Paneer'],
        stats: [],
      },
      {
        id: 'kratos', tab: 'Kratos', name: 'Kratos Lifestyle Club', entity: 'Kratos Lifestyle', layout: 'bento', revenue: '₹0.19 B',
        title: 'Fitness. Wellness. Community.',
        text: 'Modern fitness infrastructure, advanced equipment and a motivating environment, built for healthier, more active lifestyles.',
        img: drive('1D2MCFJ8J5S6t7Xvrx4YCXPU0r7TVFnQN'),
        alt: 'Kratos Lifestyle Club facility',
        gallery: [
          { src: drive('1Px0Gp9WWfpZiPCR8Wd0bfwT1L7afh3yo', 1200), alt: 'Kratos Lifestyle Club fitness studio' },
          { src: drive('1Y9qWbAO77jSV7gggtmiFPQoZYGKgejFV', 1200), alt: 'Kratos Lifestyle Club facility interior' },
          { src: drive('1XrH6hw4FayzYF0lCkeMnbs8PRMqNE_8o', 1200), alt: 'Kratos Lifestyle Club at night' },
        ],
        // TODO: confirm "20+ fitness equipment" before adding it back.
        stats: [
          { value: '65,000 sq ft', label: 'Facility area' },
          { value: '4,800+', label: 'Active members (approx.)' },
          { value: '15+', label: 'Trainers and professionals' },
        ],
      },
    ],
  },
  {
    verb: 'Work and host',
    ventures: [
      {
        id: 'regus', tab: 'Regus', name: 'Regus Workspaces', entity: 'In association with Regus', layout: 'split-r',
        title: 'Enabling the modern workplace.',
        text: 'Regus’s co-working infrastructure with Yashvi Group’s vision, offering premium facilities, flexible workspaces, professional infrastructure and business connectivity.',
        img: stock('photo-1527192491265-7e15c55b1ed2', 1400),
        alt: 'Open-plan co-working office',
        stats: [
          { value: '12,800 sq ft', label: 'Workspace area' },
          { value: '160+', label: 'Workstations' },
          { value: '60+', label: 'Private offices' },
          { value: '5+', label: 'Meeting and conference facilities' },
        ],
      },
      {
        id: 'hotel', tab: 'Holiday Inn Express', name: 'Holiday Inn Express, Surat', entity: 'Under the IHG Hotels & Resorts umbrella', layout: 'full', status: 'Project',
        title: 'Bringing global hospitality to Surat.',
        text: 'A 110-room hotel project for business and leisure travellers, contributing to Surat’s evolving stature as a business and commercial destination.',
        img: stock('photo-1621293954908-907159247fc8', 2000),
        alt: 'Modern hotel lobby',
        stats: [
          { value: '110', label: 'Rooms' },
          { value: '06', label: 'Floors' },
          { value: '03', label: 'F&B outlets' },
          { value: '750+', label: 'Meeting and event capacity' },
          { value: '₹100 Cr', label: 'Project value' },
        ],
      },
    ],
  },
  {
    verb: 'Experience',
    ventures: [
      {
        id: 'entertainment', tab: 'Entertainment', name: 'Yashvi Entertainments', entity: 'Flagship IP: Yashvi Navratri', layout: 'split', extra: 'umbrella',
        title: 'Live experiences that bring people together.',
        text: 'In three years, one of Surat’s recognised names in live entertainment: cultural festivals, celebrity concerts and signature celebrations.',
        img: drive('196EaIW-Xlzk_0jQQZ9abx6mIuQuLFk3k', 1400),
        alt: 'Performer on stage at Yashvi Navratri',
        gallery: [
          { src: drive('1C9ojFHZYHNHTYpjaItLBztfLKGzbOthz', 1200), alt: 'Yashvi Navratri entrance gate' },
          { src: drive('1w1PpB1WHsarsfofiQsgR2XXvY_S51qE-', 1200), alt: 'Yashvi Navratri venue' },
          { src: drive('1AUW1mj2rtBMm2Wi6-LwyHLjYQ4M3vdAO', 1200), alt: 'Celebrity concert by Yashvi Entertainments' },
        ],
        stats: [
          { value: '9,75,000+', label: 'Audience reach' },
          { value: '28+', label: 'Brand partnerships' },
          { value: '10+', label: 'Renowned artists presented' },
          { value: '7', label: 'Signature events delivered' },
          { value: '₹250 Cr+', label: 'Business and event value' },
        ],
      },
    ],
  },
  {
    verb: 'Connect',
    ventures: [
      {
        id: 'media', tab: 'Digital Media', name: 'Yashvi Voice and Yashvi News', entity: 'Digital media', layout: 'media',
        title: 'Connecting audiences through digital media.',
        text: 'Two independent platforms: Yashvi Voice for storytelling and community, Yashvi News for timely local news across Surat and beyond.',
        img: null,
        channels: [
          { name: 'Yashvi Voice', logo: driveOriginal('1JkdgBncG2VJvaloZgV3_DsRRb_yYqkIT'), reach: '3,54,89,826', reachLabel: 'Monthly reach', followers: '5,20,134', pieces: '1,701', piecesLabel: 'Content pieces' },
          { name: 'Yashvi News', logo: driveOriginal('1DTbiMkHwDppaoK7P8tnk5gkGvHd2GX_d'), reach: '3,26,39,064', reachLabel: 'Monthly readers', followers: '2,36,913', pieces: '1,575', piecesLabel: 'News stories' },
        ],
        stats: [],
      },
    ],
  },
]

export const coal = {
  origins: ['Indonesia', 'South Africa', 'Russia', 'Australia'],
  chain: ['International procurement', 'Shipping coordination', 'Port handling', 'Stevedoring', 'Stockyard management', 'Inland logistics', 'Quality assessment', 'Final delivery'],
}

export const salt = [
  { label: 'Washery plants, 60 TPH each', value: '3 units' },
  { label: 'Washery plants, 125 TPH each', value: '2 units' },
  { label: 'Additional supply via exclusive regional arrangements', value: '9,00,000 MT' },
]

export const rmc = {
  projects: ['Surat International Airport', 'Hi Tech (Vasupujya Rio Crest)', 'L&T', 'SMC Road', 'and many more'],
  clients: ['Eco Group', 'Shantam Group', 'Satvat Group', 'Vasupujya Group'],
  plan: 'Planned expansion into advanced paver machinery and diaphragm wall equipment.',
}

export const realestate = {
  stats: [
    { display: '1,05,000+', unit: 'sq ft', label: 'Commercial portfolio' },
    { display: '15+', label: 'Properties' },
    { display: '5+', label: 'Brands' },
    { display: '₹178 Cr+', label: 'Property value' },
  ],
  location: 'Gaurav Path Road, Pal, Surat',
  brands: ['Zudio', 'Burger King'], // TODO: logo usage approval
}

// Profile: "end-to-end capabilities under one umbrella" and what they deliver. icon: Phosphor icon name used in Ventures.jsx.
export const umbrella = {
  name: 'Yashvi Entertainments',
  line: 'End-to-end capabilities under one umbrella',
  flagship: 'Yashvi Navratri',
  capabilities: [
    { label: 'Event production', icon: 'stage' },
    { label: 'Artist management', icon: 'mic' },
    { label: 'Ticketing', icon: 'ticket' },
    { label: 'Brand partnerships', icon: 'handshake' },
    { label: 'Digital promotions', icon: 'megaphone' },
  ],
  formats: ['Grand cultural festivals', 'Celebrity concerts', 'Signature celebrations'],
}

// Growth roadmap: only initiatives the profile itself describes.
export const growth = {
  title: 'Where the next chapter of growth comes from.',
  text: 'The Group’s approach: identify opportunities, build operating capabilities and expand into complementary and emerging sectors.',
  items: [
    { status: 'Project', area: 'Hospitality', title: 'Holiday Inn Express, Surat', text: '110 rooms, 03 F&B outlets and 750+ meeting and event capacity: a ₹100 Cr project.', id: 'hotel' },
    { status: 'Planned', area: 'Infrastructure', title: 'Specialised foundation engineering', text: 'Yashvi Greeneco plans to add advanced paver machinery and diaphragm wall equipment.', id: 'rmc' },
    { status: 'In development', area: 'Consumer', title: 'Yashvi Organics', text: 'A proposed direct-to-consumer dairy model, with dedicated retail outlets and a digital ordering platform planned.', id: 'dairy' },
    { status: 'Active', area: 'Real estate', title: 'Long-term brand associations', text: '1,05,000+ sq ft commercial portfolio and 15+ properties, leased to brands such as Zudio and Burger King.', id: 'realestate' },
  ],
  reachTitle: 'Where we operate',
  reach: [
    { value: 'Surat', label: 'Headquarters, Gujarat' },
    { value: 'West Coast', label: 'Geographic presence in India' },
    { value: '14', label: 'Major ports served' },
    { value: '04', label: 'Sourcing countries for coal' },
  ],
}

export const founder = {
  name: 'Mr. Paresh Khandelwal',
  role: 'Founder and Director',
  // Temporary: testimonial photo hotlinked from vasupujyagroup.com (owner's pick). TODO: replace with an official portrait in Drive.
  img: 'https://www.vasupujyagroup.com/Images/pareshtestimonial.jpg',
  title: 'Built by an entrepreneur who started in coal.',
  story: [
    'He began his professional career with Anik Industries (Ruchi Group), where he served as Regional Head, South Gujarat Vertical, heading the Coal Division.',
    'In December 2014 he embarked on his entrepreneurial journey with his first coal import shipment. From that initial focus on coal, the business progressively expanded into diversified industrial and commercial activities.',
    'He is actively associated with social development through Yashvi Foundation. His approach combines growth, innovation and diversification with social responsibility and long-term sustainable development.',
  ],
  experience: ['Coal import and trading', 'Industrial salt', 'Construction materials', 'Hospitality', 'Real estate', 'Entertainment'],
}

// TODO: years for each milestone after 2014 (not in the profile yet).
export const journey = {
  title: 'A track record of building.',
  text: 'Identifying opportunities, building operating capabilities and expanding into complementary and emerging sectors.',
  items: [
    { year: '2013', title: 'Coal', text: 'Coal industry presence, building capabilities across sourcing, procurement, logistics and industrial supply.' },
    { year: '2014', title: 'First shipment', text: 'December 2014: the entrepreneurial journey begins with a first coal import shipment.' },
    { title: 'Industrial Salt', text: 'Salt manufacturing, processing and trading through Sunshine Coalmin Pvt. Ltd.' },
    { title: 'RMC and Infrastructure', text: 'Ready-Mix Concrete, construction materials and infrastructure solutions through Yashvi Greeneco LLP.' },
    { title: 'Dairy and Organic Foods', text: 'A modern, technology-driven dairy ecosystem through Yashvi Organics, in development.' },
    { title: 'Lifestyle and Wellness', text: 'Establishment of Kratos Lifestyle Club.' },
    { title: 'Flexible Workspaces', text: 'Premium flexible and co-working workplaces in association with Regus.' },
    { title: 'Commercial Real Estate', text: 'Premium commercial property leasing and retail infrastructure.' },
    { title: 'Hospitality', text: 'Development of Holiday Inn Express, Surat, under the IHG Hotels & Resorts umbrella.' },
    { title: 'Entertainment', text: 'Establishment of Yashvi Entertainments and its flagship, Yashvi Navratri.' },
    { title: 'Digital Media', text: 'Expansion into digital communication through Yashvi Voice and Yashvi News.' },
    { title: 'Social Impact', text: 'Community welfare and social development through Yashvi Foundation.' },
  ],
}

export const foundation = {
  title: 'Growth measured not only by commercial success, but by impact on society.',
  text: 'Yashvi Foundation Charitable Trust works through five pillars of change, guided by compassion, inclusivity, dignity and social responsibility.',
  // TODO: confirm each Drive photo shows that pillar's own programme.
  pillars: [
    { name: 'Sneh Kiran', text: 'Compassion, care and support for those in need.', img: drive('13qyS_YiKACUogbS9425QL5HiYMagDPDJ', 900) },
    { name: 'Udaan', text: 'Opportunities that help individuals rise towards a brighter future.', img: drive('16tokdwt0-UKsqlro0SCb7Hny__ZhOLO8', 900) },
    { name: 'Umeed', text: 'Support for individuals and families facing challenges.', img: drive('1uKq9NUwMKoFUbajLcDj11qWkA5U11Klu', 900) },
    { name: 'Utsav', text: 'Celebrating togetherness, culture and community spirit.', img: drive('1QX5zqA94rrdexX5sZ1ptgb6dOmblzgcO', 900) },
    { name: 'Ann Seva and Prasadam', text: 'Food and nourishment for those in need.', img: drive('1AdwOIyykODe0X_QiKzMx7QygyncLxHil', 900) },
  ],
  // TODO: confirm "870+ lives impacted" before publishing it.
  stats: [
    { value: '8,78,690+', label: 'Meals and prasadam served' },
    { value: '8,450+', label: 'Healthcare initiatives' },
    { value: '6,730+', label: 'Education initiatives' },
    { value: '100+', label: 'Community initiatives' },
    { value: '₹7 Cr+', label: 'Social contribution' },
  ],
}

// Entities and partners named in the profile. Roles only where the profile describes them.
export const structure = {
  title: 'The companies and partners behind the Group.',
  entities: [
    { name: 'Yashvi Coal & Minerals Pvt. Ltd.', role: 'Coal sourcing, trading and supply' },
    { name: 'Sunshine Coalmin Pvt. Ltd.', role: 'Industrial salt manufacturing, processing and trading' },
    { name: 'Yashvi Greeneco LLP', role: 'RMC, construction materials and infrastructure' },
    { name: 'Yashvi Organics Pvt. Ltd.', role: 'Dairy and organic foods, in development' },
    { name: 'Kratos Lifestyle', role: 'Kratos Lifestyle Club' },
    { name: 'Yashvi Entertainments', role: 'Live events and entertainment' },
    { name: 'Global Logistics', role: 'Reported with Yashvi Entertainments in FY 2025-26 turnover' },
    { name: 'Sunshine Industries', role: 'Reported in FY 2025-26 turnover' },
    { name: 'Yashvi Foundation Charitable Trust', role: 'Social impact' },
  ],
  partners: [
    { label: 'Associations', items: ['Regus', 'Holiday Inn Express (IHG Hotels & Resorts)'] },
    { label: 'Retail brands', items: ['Zudio', 'Burger King'] },
    { label: 'RMC projects served', items: ['Surat International Airport', 'L&T', 'SMC Road', 'Hi Tech (Vasupujya Rio Crest)'] },
    { label: 'RMC clients', items: ['Eco Group', 'Shantam Group', 'Satvat Group', 'Vasupujya Group'] },
  ],
}

export const closing = {
  vision: 'To build a diversified and enduring business group that creates value through entrepreneurship, capability, innovation and responsible growth.',
  text: 'A long-term vision of creating value for customers, partners, communities and the markets in which the Group operates.',
  businesses: ['Coal', 'Salt', 'RMC', 'Dairy', 'Lifestyle', 'Workspaces', 'Real Estate', 'Hospitality', 'Entertainment', 'Media', 'Social Impact'],
  tagline: 'Building Businesses. Creating Value. Growing Together.',
}

// TODO: the profile has placeholders for address, telephone, email, website and social links.
// email: null hides the email button until a real contact address is supplied.
export const contact = {
  email: null,
  location: 'Headquartered in Surat, Gujarat, India',
}

// Shared motion curve (kept here so component files only export components).
export const ease = [0.16, 1, 0.3, 1]
