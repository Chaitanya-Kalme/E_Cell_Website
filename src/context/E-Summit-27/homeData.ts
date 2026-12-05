/** Static content for the E-Summit'27 home page (from the brochure). */

export const WHAT_IS_TEXT =
  "E-Summit at IIT Ropar is the flagship event of the Entrepreneurship Cell (E-Cell), bringing together students, entrepreneurs, investors, and industry experts to promote innovation and entrepreneurial thinking. The summit includes keynote talks, workshops, competitions, and startup showcases, where experienced professionals share insights and inspire participants. Through events like startup sprint contests, pitching, and hackathons, E-Summit encourages creativity, teamwork, and real-world problem-solving, fostering a strong startup culture.";

export type Stat = { value: number; suffix: string; label: string };

/** value is counted up; Indian grouping (2,50,000) is applied at render time. */
export const STATS: Stat[] = [
  { value: 50, suffix: "K+", label: "Footfall & Participants" },
  { value: 250000, suffix: "+", label: "Reach" },
  { value: 15, suffix: "+", label: "Events" },
  { value: 6, suffix: "+", label: "Zones" },
  { value: 300, suffix: "+", label: "Colleges" },
];

export type AboutCard = {
  title: string;
  logo: string; // file name inside public/E-Summit-27/
  logoW: number;
  logoH: number;
  text: string;
};

export const ABOUT_CARDS: AboutCard[] = [
  {
    title: "IIT Ropar",
    logo: "iitr-emblem.webp",
    logoW: 96,
    logoH: 96,
    text: "The Indian Institute of Technology Ropar (IIT Ropar) is a premier technical institution in India known for excellence in education, research, and innovation. Established in 2008 and located in Rupnagar, Punjab. With a strong emphasis on interdisciplinary learning and real-world problem solving, IIT Ropar promotes research in emerging areas such as artificial intelligence, energy, healthcare technologies, agritech, defence and sustainable development. Additionally, the institute maintains strong industry linkages and international collaborations, working with global universities, research labs, and leading companies to drive innovation and knowledge exchange. The institute also nurtures a strong culture of innovation and entrepreneurship, having supported the growth of 550+ startups and building a thriving startup ecosystem that encourages students and researchers to transform ideas into impactful ventures.",
  },
  {
    title: "E-Cell IIT Ropar",
    logo: "ecell-logo.webp",
    logoW: 140,
    logoH: 96,
    text: "The Entrepreneurship Cell, Student body cell of TBIF IIT Ropar is a student-led non-profit organization dedicated to fostering an entrepreneurial mindset across the campus. Through initiatives such as competitions, workshops, speaker sessions, and interactive events, E-Cell encourages students to explore innovation and transform ideas into impactful ventures. By building a vibrant ecosystem of creators, thinkers, and problem-solvers, the organization promotes entrepreneurship as a strong and viable career path among students.",
  },
  {
    title: "TBIF IIT Ropar",
    logo: "tbif-logo.webp",
    logoW: 140,
    logoH: 96,
    text: "The Technology Business Incubator Foundation (TBIF) at IIT Ropar, established in 2016, operates under the NIDHI TBI Scheme of the Department of Science & Technology, Government of India. TBIF empowers aspiring entrepreneurs through comprehensive incubation support, including co-working spaces, seed funding, mentorship, and advanced facilities. Through strategic partnerships and regular workshops on pitching, business planning, and innovation, TBIF nurtures startups and transforms ideas into impactful ventures, contributing to India's entrepreneurial ecosystem and employment generation.",
  },
];

export type Speaker = { name: string; position: string; imageSrc: string };

// Previous speaker roster from the E-Summit 27 brochure (pages 7–8).
export const SPEAKERS: Speaker[] = [
  {
    "name": "Praveer Sinha",
    "position": "CEO & MD of Tata Power",
    "imageSrc": "edition27/speakers/praveer-sinha.webp"
  },
  {
    "name": "Prateek Kishore",
    "position": "Former Director, Planning & Coordination, DRDO, Delhi",
    "imageSrc": "edition27/speakers/prateek-kishore.webp"
  },
  {
    "name": "Utpal Chakraborty",
    "position": "AI & Quantum Director, Gartner Ambassador-AI; CTO, IntellAI Neotech",
    "imageSrc": "edition27/speakers/utpal-chakraborty.webp"
  },
  {
    "name": "Ashneer Grover",
    "position": "Former Co-Founder & Managing Director, BharatPe",
    "imageSrc": "edition27/speakers/ashneer-grover.webp"
  },
  {
    "name": "Suresh Prabhu",
    "position": "Former Minister of Railways of India",
    "imageSrc": "edition27/speakers/suresh-prabhu.webp"
  },
  {
    "name": "Rajagopala Chidambaram",
    "position": "Former Director, BAARC",
    "imageSrc": "edition27/speakers/rajagopala-chidambaram.webp"
  },
  {
    "name": "Shankar Venugopal",
    "position": "Vice President, Mahindra",
    "imageSrc": "edition27/speakers/shankar-venugopal.webp"
  },
  {
    "name": "Harinder Sikka",
    "position": "Group Director, Strategic Business, Piramal Enterprises Ltd.",
    "imageSrc": "edition27/speakers/harinder-sikka.webp"
  },
  {
    "name": "Dr. Navakanta Bhat",
    "position": "Chairperson, Nanotech Dept., IISc",
    "imageSrc": "edition27/speakers/dr-navakanta-bhat.webp"
  },
  {
    "name": "Rakesh Malhotra",
    "position": "Founder, Livguard, Livpure, Lectrix, Mooving, SAR Group",
    "imageSrc": "edition27/speakers/rakesh-malhotra.webp"
  },
  {
    "name": "Dr. K. Radhakrishnan",
    "position": "Former Chairman, ISRO",
    "imageSrc": "edition27/speakers/dr-k-radhakrishnan.webp"
  }
];

export type HighlightedEvent = { id: string; title: string; tag: string; category: string; description: string; image: string; registrationUrl: string };

// Add the official 2027 registration URL for each event below. Empty URLs are not clickable.
export const highlightedEvents: HighlightedEvent[] = [
  {
    "id": "startup-sprint",
    "title": "Startup Sprint",
    "tag": "Flagship",
    "category": "Competition",
    "description": "Present an innovative business plan and compete on originality, feasibility and business viability.",
    "image": "edition27/events/startup-sprint.webp",
    "registrationUrl": ""
  },
  {
    "id": "pitch-120",
    "title": "Pitch 120",
    "tag": "Pitching",
    "category": "Competition",
    "description": "A time-limited startup ideation and pitching challenge testing problem identification, solution quality and presentation skills.",
    "image": "edition27/events/pitch-120.webp",
    "registrationUrl": ""
  },
  {
    "id": "gtm-war",
    "title": "GTM War (Go-to-Market Strategy Challenge)",
    "tag": "Learn",
    "category": "Competition",
    "description": "Develop a market-entry strategy by analysing customers, competitors and distribution channels.",
    "image": "edition27/events/gtm-war.webp",
    "registrationUrl": ""
  },
  {
    "id": "startup-expo",
    "title": "Startup Expo",
    "tag": "Showcase",
    "category": "Showcase",
    "description": "Showcase startup products and services and interact with students, mentors and investors.",
    "image": "edition27/events/startup-expo.webp",
    "registrationUrl": ""
  },
  {
    "id": "hackathon",
    "title": "Hackathon",
    "tag": "Build",
    "category": "Competition",
    "description": "Collaborate to solve real-world problems within a stipulated timeline.",
    "image": "edition27/events/hackathon.webp",
    "registrationUrl": ""
  },
  {
    "id": "investors-arena",
    "title": "Investors Arena",
    "tag": "Pitching",
    "category": "Networking",
    "description": "Present ideas to experienced investors and technical experts and receive feedback on business models and scalability.",
    "image": "edition27/events/investors-arena.webp",
    "registrationUrl": ""
  },
  {
    "id": "job-internship-fair",
    "title": "Job & Internship Fair",
    "tag": "Showcase",
    "category": "Career",
    "description": "Explore technical, management and creative career opportunities with startups and other companies.",
    "image": "edition27/events/job-internship-fair.webp",
    "registrationUrl": ""
  },
  {
    "id": "ipl-auction",
    "title": "IPL Auction",
    "tag": "Flagship",
    "category": "Competition",
    "description": "Act as a franchise owner, bid strategically, defend team decisions in media Q&A and handle simulated crises.",
    "image": "edition27/events/ipl-auction.webp",
    "registrationUrl": ""
  },
  {
    "id": "brand-remix",
    "title": "Brand Remix Challenge",
    "tag": "Learn",
    "category": "Competition",
    "description": "Blend two existing brands to create a new product and adapt its identity, positioning and offerings for a fresh audience.",
    "image": "edition27/events/brand-remix.webp",
    "registrationUrl": ""
  },
  {
    "id": "creators-conclave",
    "title": "Creators Conclave",
    "tag": "Talks",
    "category": "Talk",
    "description": "Connect with creators and experts across disciplines to exchange ideas and experiences.",
    "image": "edition27/events/creators-conclave.webp",
    "registrationUrl": ""
  },
  {
    "id": "comedy-night",
    "title": "Comedy Night",
    "tag": "Showcase",
    "category": "Entertainment",
    "description": "Enjoy a live stand-up comedy performance and an evening of humour.",
    "image": "edition27/events/comedy-night.webp",
    "registrationUrl": ""
  },
  {
    "id": "leaders-talk",
    "title": "Leader’s Talk",
    "tag": "Talks",
    "category": "Talk",
    "description": "Learn from accomplished leaders sharing practical insights on leadership and innovation.",
    "image": "edition27/events/leaders-talk.webp",
    "registrationUrl": ""
  },
  {
    "id": "bike-exhibition",
    "title": "Bike Exhibition",
    "tag": "Showcase",
    "category": "Showcase",
    "description": "Explore impressive motorcycles, designs and biking culture.",
    "image": "edition27/events/bike-exhibition.webp",
    "registrationUrl": ""
  },
  {
    "id": "light-dance-show",
    "title": "Light Dance Show",
    "tag": "Showcase",
    "category": "Entertainment",
    "description": "Experience energetic dance performances, music and dazzling lights.",
    "image": "edition27/events/light-dance-show.webp",
    "registrationUrl": ""
  },
  {
    "id": "bike-stunt-show",
    "title": "Bike Stunt Show",
    "tag": "Showcase",
    "category": "Entertainment",
    "description": "Watch a performance featuring skilled riders and exciting motorcycle stunts.",
    "image": "edition27/events/bike-stunt-show.webp",
    "registrationUrl": ""
  }
];

/** sponsors/sponsor-01.webp … sponsor-31.webp */
export const SPONSOR_LOGOS: string[] = Array.from(
  { length: 31 },
  (_, i) => `sponsors/sponsor-${String(i + 1).padStart(2, "0")}.webp`,
);