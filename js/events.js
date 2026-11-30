/* ============================================================
   SMIU Events Portal — events.js
   Data, rendering, filtering and event-detail logic
   ============================================================ */

'use strict';

/* ── 1. EVENTS DATA ─────────────────────────────────────────── */
const EVENTS_DATA = [
  {
    id: 1,
    title: "Sustinovation Expo 2.0",
    category: "Tech & Coding",
    date: "December 15, 2025",
    time: "09:00 AM – 05:00 PM",
    venue: "Sir Shahnawaz Bhutto Auditorium",
    organizer: "SMIU CS & SE Society",
    fee: "Free",
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=85",
    shortDesc: "An expo showcasing student innovation in sustainable technology. Present your projects, network with industry leaders, and win cash prizes.",
    fullDesc: `Sustinovation Expo 2.0 is SMIU's flagship showcase dedicated to the intersection of sustainability and technology. Building on the success of its inaugural edition, this year's expo invites students from all departments to present solutions that address real-world environmental and social challenges through cutting-edge technology.

The event will feature project demonstrations, live prototyping stations, and an interactive exhibit floor open to the public, industry partners, and media. Last year's expo attracted over 800 visitors and resulted in multiple internship offers and startup mentorships for participating students.

Distinguished guests from the technology and sustainability sectors will deliver keynote speeches, while a panel of industry experts will evaluate projects across categories including clean energy, smart cities, agricultural technology, and educational tools. Special "Impact Awards" will recognise projects with the highest potential for community benefit.

Whether you're a software developer, hardware enthusiast, designer, or entrepreneur, Sustinovation Expo 2.0 is your platform to shine. Register your project team early — exhibit slots are limited.`,
    schedule: [
      { time: "09:00 AM", activity: "Registration & Breakfast Networking" },
      { time: "10:00 AM", activity: "Opening Ceremony & Welcome Remarks" },
      { time: "10:30 AM", activity: "Keynote: 'Tech for a Sustainable Future'" },
      { time: "11:30 AM", activity: "Expo Floor Opens — Project Demonstrations" },
      { time: "01:00 PM", activity: "Lunch Break & Sponsor Exhibits" },
      { time: "02:00 PM", activity: "Panel Discussion: Industry Perspectives" },
      { time: "03:30 PM", activity: "Judging Round — Expert Evaluation" },
      { time: "04:30 PM", activity: "Awards Ceremony & Closing" },
    ],
    speakers: [
      { name: "Engr. Haris Mehmood", designation: "CTO, GreenTech Pakistan" },
      { name: "Dr. Sana Qureshi", designation: "Associate Professor, SMIU CS Dept." },
      { name: "Ms. Ayesha Raza", designation: "Co-founder, EcoVentures" },
    ],
    rules: [
      "Teams of 2–5 students are allowed; solo entries are also accepted.",
      "Projects must address a sustainability or social-impact theme.",
      "All hardware prototypes must comply with safety regulations.",
      "Presentations must not exceed 10 minutes; Q&A is 5 minutes.",
      "Plagiarism or use of purchased solutions will lead to disqualification.",
      "Registration deadline is December 7, 2025.",
    ],
  },
  {
    id: 2,
    title: "SMIU CodeSprint Hackathon",
    category: "Tech & Coding",
    date: "January 10, 2026",
    time: "08:00 AM – 11:59 PM",
    venue: "IT Lab 2, Block C",
    organizer: "SMIU CS & SE Society",
    fee: "Rs. 150 per person",
    status: "Open",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=85",
    shortDesc: "A 16-hour non-stop competitive hackathon where teams race to build real-world software solutions from scratch.",
    fullDesc: `CodeSprint is SMIU's annual hackathon — a 16-hour intense coding marathon that challenges student developers to ideate, design, and ship a fully working software solution on a problem statement revealed at the start of the event.

Teams of up to four will compete across three tracks: Web & Mobile Applications, Data Science & AI, and Open Innovation. Each track has its own problem set, ensuring that students from all programming backgrounds can compete meaningfully.

Participants will have access to dedicated lab facilities, high-speed internet, mentorship from senior developers and faculty, and sponsor APIs and cloud credits. Regular check-ins with mentors keep teams on track, while networking sessions help participants connect with potential employers.

Past CodeSprint winners have gone on to launch startups, secure internships at leading tech companies, and represent SMIU at national-level hackathons. This is more than a competition — it is a launchpad for your career.`,
    schedule: [
      { time: "08:00 AM", activity: "Team Check-in & Badge Collection" },
      { time: "09:00 AM", activity: "Problem Statement Reveal & Kickoff" },
      { time: "09:30 AM", activity: "Hacking Begins!" },
      { time: "01:00 PM", activity: "Mentor Q&A Sessions (Rotating)" },
      { time: "06:00 PM", activity: "Mid-Sprint Check-in & Dinner" },
      { time: "10:00 PM", activity: "Submissions Freeze" },
      { time: "10:30 PM", activity: "Project Demos to Judges" },
      { time: "11:30 PM", activity: "Winners Announcement & Prizes" },
    ],
    speakers: [
      { name: "Mr. Bilal Ahmed", designation: "Lead Engineer, Systems Ltd." },
      { name: "Ms. Fatima Khalid", designation: "AI Researcher, LUMS" },
    ],
    rules: [
      "Teams must consist of 2–4 members; all members must be SMIU students.",
      "All code must be written during the hackathon; no pre-built projects.",
      "Open-source libraries and APIs are permitted.",
      "Projects must be submitted via the designated portal before 10:00 PM.",
      "Judges' decisions are final and binding.",
      "Participants must remain on campus for the duration of the event.",
    ],
  },
  {
    id: 3,
    title: "Annual Mushaira & Cultural Night",
    category: "Cultural",
    date: "February 14, 2026",
    time: "05:00 PM – 10:00 PM",
    venue: "Sir Shahnawaz Bhutto Auditorium",
    organizer: "Student Affairs Office",
    fee: "Free",
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=800&q=85",
    shortDesc: "An enchanting evening of Urdu poetry, classical music, folk dance performances, and a vibrant cultural bazaar.",
    fullDesc: `The Annual Mushaira & Cultural Night is SMIU's most beloved cultural tradition, bringing together students, faculty, and community members for an evening that celebrates the rich heritage of Pakistan's literary and performing arts.

The centrepiece of the evening is the Mushaira — a poetry recitation gathering in which both student poets and invited professional Shairi (poets) share original ghazals, nazms, and free verse in Urdu, Sindhi, and Punjabi. The audience participates with the traditional "wah wah" call, creating an atmosphere of collective literary joy.

Beyond poetry, the Cultural Night features classical and semi-classical music performances, Sindhi and Bhangra folk dance groups, a live art installation created by SMIU's visual arts students, and a cultural food bazaar offering regional cuisines from across Pakistan.

The event is free and open to all — students, faculty, alumni, and their families. Come dressed in traditional attire and immerse yourself in the colours, sounds, and stories of our shared heritage.`,
    schedule: [
      { time: "05:00 PM", activity: "Cultural Bazaar Opens & Art Exhibition" },
      { time: "05:30 PM", activity: "Folk Dance & Music Performances" },
      { time: "06:30 PM", activity: "Opening of Mushaira — Student Poets" },
      { time: "07:30 PM", activity: "Guest Poets & Invited Shairi" },
      { time: "08:30 PM", activity: "Dinner Served at Bazaar" },
      { time: "09:00 PM", activity: "Closing Performance & Vote of Thanks" },
    ],
    speakers: [
      { name: "Ustad Zahoor Shah", designation: "Renowned Sindhi Poet" },
      { name: "Ms. Nadia Hussain", designation: "Classical Vocalist, Alumni" },
    ],
    rules: [
      "Open participation for poetry — register at the Cultural Society desk.",
      "Performances must be family-friendly and respectful in content.",
      "Time limit for individual poetry recitation: 5 minutes.",
      "Recording for personal use is allowed; commercial recording requires permission.",
    ],
  },
  {
    id: 4,
    title: "Inter-Department Cricket Tournament",
    category: "Sports",
    date: "March 1, 2026",
    time: "08:00 AM – 06:00 PM",
    venue: "SMIU Sports Complex",
    organizer: "Sports Society",
    fee: "Rs. 500 per team",
    status: "Open",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=85",
    shortDesc: "SMIU's most competitive departmental cricket league — 12 teams, knockout rounds, and a grand trophy final.",
    fullDesc: `The Inter-Department Cricket Tournament is the most anticipated sporting event in SMIU's academic calendar. Spanning two weekends, this T20-format tournament brings together teams representing every department of the university in a fierce but spirited contest for the coveted SMIU Cricket Shield.

This year twelve departmental teams will compete in a group stage followed by quarter-finals, semi-finals, and a grand final. Each team consists of eleven registered players plus up to four substitutes, all of whom must be currently enrolled students of the department they represent.

The tournament is managed by the Sports Society in coordination with the Physical Education department. Certified umpires will officiate all matches, and score sheets will be published live on the university notice boards and SMIU social media channels.

Beyond the competition, the event promotes physical fitness, team spirit, and healthy interdepartmental camaraderie. Food stalls, music, and commentary will keep the atmosphere lively. Fans are encouraged to show up and cheer loudly for their departments.`,
    schedule: [
      { time: "08:00 AM", activity: "Team Registration & Toss Ceremony" },
      { time: "09:00 AM", activity: "Group Stage — Match 1 & Match 2" },
      { time: "12:00 PM", activity: "Lunch Break" },
      { time: "01:00 PM", activity: "Group Stage — Match 3 & Match 4" },
      { time: "04:00 PM", activity: "Quarter-Final Matches" },
      { time: "05:30 PM", activity: "Prize Distribution & Closing" },
    ],
    speakers: [
      { name: "Prof. Amjad Khan", designation: "Head, Physical Education Dept." },
    ],
    rules: [
      "T20 format — 20 overs per side.",
      "Only registered SMIU students of the respective department may play.",
      "Teams must report 20 minutes before scheduled match time.",
      "Umpire decisions are final; on-field disputes handled by the Sports Committee.",
      "Appropriate sports attire is mandatory.",
      "No outside players allowed under any circumstances.",
    ],
  },
  {
    id: 5,
    title: "AI & Cloud Bootcamp",
    category: "Seminars",
    date: "January 25, 2026",
    time: "10:00 AM – 04:00 PM",
    venue: "Multipurpose Hall, Admin Block",
    organizer: "SMIU CS & SE Society",
    fee: "Rs. 200",
    status: "Open",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=85",
    shortDesc: "A hands-on two-day bootcamp covering AI fundamentals, machine learning workflows, and cloud deployment on Google Cloud Platform.",
    fullDesc: `The AI & Cloud Bootcamp is an intensive, hands-on learning experience designed to equip SMIU students with practical skills in Artificial Intelligence, machine learning, and cloud computing — three of the most in-demand disciplines in today's technology industry.

Day one focuses on AI and machine learning fundamentals: participants will work through supervised learning, neural network basics, and model evaluation using Python and TensorFlow. Each session combines short conceptual lectures with guided coding exercises, ensuring that every participant walks away with working code they can build on.

Day two shifts to cloud computing with a focus on Google Cloud Platform. Participants will learn to deploy machine learning models as scalable APIs, manage cloud storage, and monitor applications — skills that bridge the gap between research and production-ready systems.

Seats are limited to 60 participants to ensure a quality learning environment. All participants who attend both days will receive a certificate of completion and free access to curated learning resources for continued self-study.`,
    schedule: [
      { time: "10:00 AM", activity: "Welcome & Environment Setup (Python, Colab)" },
      { time: "10:30 AM", activity: "AI Fundamentals — Supervised Learning" },
      { time: "12:00 PM", activity: "Hands-on Lab: Classification with scikit-learn" },
      { time: "01:00 PM", activity: "Lunch" },
      { time: "02:00 PM", activity: "Neural Networks & TensorFlow Basics" },
      { time: "03:00 PM", activity: "Cloud Deployment on GCP — Live Demo" },
      { time: "03:45 PM", activity: "Q&A, Resources & Certificate Distribution" },
    ],
    speakers: [
      { name: "Mr. Zain ul Abideen", designation: "ML Engineer, Arbisoft" },
      { name: "Ms. Sara Baig", designation: "GCP Certified Architect" },
    ],
    rules: [
      "Bring your own laptop with Python 3.10+ installed.",
      "Participants must attend both days to receive a certificate.",
      "Pre-work (linked in confirmation email) should be completed beforehand.",
      "Recording sessions is not permitted without speaker consent.",
    ],
  },
  {
    id: 6,
    title: "SMIU Model UN Conference",
    category: "Seminars",
    date: "February 20, 2026",
    time: "09:00 AM – 06:00 PM",
    venue: "Sir Shahnawaz Bhutto Auditorium",
    organizer: "Student Affairs Office",
    fee: "Rs. 300 per delegate",
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1529007196863-d07650a3f0ea?auto=format&fit=crop&w=800&q=85",
    shortDesc: "A two-day Model United Nations conference simulating global diplomatic debate across five international committees.",
    fullDesc: `The SMIU Model United Nations Conference (SMIUMUN) returns for its fourth edition, inviting students from across Pakistan to engage in simulated UN committee sessions that challenge delegates to research global issues, build consensus, and draft resolutions that reflect real-world diplomatic complexity.

This year's conference will run five committees concurrently: the General Assembly (UNGA), Security Council (UNSC), United Nations Environment Programme (UNEP), United Nations Human Rights Council (UNHRC), and a special International Press Corps committee for student journalists.

Each delegate is assigned a country and must represent that country's position on the committee's agenda items — which this year focus on climate migration, nuclear non-proliferation, digital rights, and food security. Prior to the conference, registered delegates receive a detailed study guide, country background guide, and three virtual preparation sessions.

SMIUMUN is an outstanding opportunity to develop public speaking, research, negotiation, and critical thinking skills — all in a professionally managed, high-energy environment.`,
    schedule: [
      { time: "09:00 AM", activity: "Delegate Registration & Credential Review" },
      { time: "10:00 AM", activity: "Opening Ceremony & Secretary-General Address" },
      { time: "10:45 AM", activity: "Committee Sessions Begin — Speakers' List" },
      { time: "01:00 PM", activity: "Lunch Recess" },
      { time: "02:00 PM", activity: "Moderated & Unmoderated Caucuses" },
      { time: "04:30 PM", activity: "Resolution Drafting & Voting Procedure" },
      { time: "05:30 PM", activity: "Closing Ceremony & Best Delegate Awards" },
    ],
    speakers: [
      { name: "Prof. Dr. Rashid Siddiqui", designation: "Faculty Advisor, IR Dept." },
      { name: "Ambassador (R) Khalid Hameed", designation: "Former Pakistan UN Envoy" },
    ],
    rules: [
      "Delegate attire is Western business formal or national formal dress.",
      "All speeches must be addressed to the chair and in English.",
      "Electronic devices must be silenced during committee sessions.",
      "Position papers must be submitted one week before the conference.",
      "Any delegate found violating parliamentary procedure may be expelled.",
    ],
  },
  {
    id: 7,
    title: "Photography & Film Fest",
    category: "Cultural",
    date: "March 15, 2026",
    time: "11:00 AM – 08:00 PM",
    venue: "Main Courtyard & Design Studio",
    organizer: "SMIU Arts & Media Society",
    fee: "Free (competition entry: Rs. 100)",
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=85",
    shortDesc: "A day-long celebration of visual storytelling featuring photo exhibitions, short film screenings, and live competition.",
    fullDesc: `The Photography & Film Fest is SMIU's creative showcase for student visual artists, filmmakers, and storytellers. Now in its second year, the festival has expanded to include an open-air gallery in the Main Courtyard, an indoor short film screening room, live photography challenges, and expert critique sessions.

The festival centres around two main competitions: the Annual Photo Contest and the Short Film Competition. The photo contest accepts entries in categories of Portrait, Urban Architecture, Nature & Wildlife, and Abstract. The short film competition accepts narrative, documentary, and experimental films of up to 10 minutes.

A jury of professional photographers and filmmakers will evaluate all entries, with winners announced at the closing ceremony. Beyond the competitions, the fest features photography masterclasses, a camera equipment workshop in partnership with a local photography studio, and an interactive darkroom demonstration.

The event is free to attend, making it accessible to all students, faculty, and community members who wish to explore and appreciate visual arts.`,
    schedule: [
      { time: "11:00 AM", activity: "Gallery Opening — Photo Exhibition" },
      { time: "12:00 PM", activity: "Live Photography Challenge (Outdoor Shoot)" },
      { time: "01:30 PM", activity: "Short Film Screenings — Block A" },
      { time: "03:00 PM", activity: "Masterclass: Composition & Lighting" },
      { time: "04:30 PM", activity: "Short Film Screenings — Block B" },
      { time: "06:00 PM", activity: "Expert Critique & Open Panel" },
      { time: "07:30 PM", activity: "Awards Ceremony & Closing" },
    ],
    speakers: [
      { name: "Usman Ghani", designation: "Documentary Photographer, Dawn Media" },
      { name: "Ms. Mariam Aslam", designation: "Filmmaker & SMIU Alumni" },
    ],
    rules: [
      "Photos must be original, taken within the last 12 months.",
      "Minimum photo resolution: 3000 x 2000 pixels.",
      "Films must not contain explicit content; PG-13 standard applies.",
      "Entries must be submitted via the online portal by March 8.",
      "Participants may submit up to three photos but only one film.",
    ],
  },
  {
    id: 8,
    title: "Business Plan Competition",
    category: "Business",
    date: "April 5, 2026",
    time: "09:30 AM – 05:00 PM",
    venue: "Multipurpose Hall, Admin Block",
    organizer: "SMIU Business & Entrepreneurship Society",
    fee: "Rs. 250 per team",
    status: "Open",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=85",
    shortDesc: "Pitch your startup idea to a panel of real investors and entrepreneurs, win seed funding, and earn mentorship to launch your venture.",
    fullDesc: `The SMIU Business Plan Competition is the university's premier entrepreneurship event, offering student entrepreneurs the rare opportunity to pitch their startup ideas directly to a panel of active investors, seasoned entrepreneurs, and industry executives.

Competing teams will present a comprehensive business plan covering their value proposition, target market, revenue model, competitive landscape, go-to-market strategy, and financial projections. Each team has 15 minutes to pitch followed by a rigorous 10-minute Q&A session with the judging panel.

This year's prize pool includes seed funding of PKR 150,000 for the winning team, mentorship packages from leading entrepreneurship support organisations, and fast-track interviews at participating companies. Runner-up teams will receive incubation support through SMIU's Innovation Hub.

Whether you have a fintech app, an agri-tech solution, a social enterprise, or a consumer product, the competition is open to all sectors. All participants must be currently enrolled SMIU students; cross-departmental teams are strongly encouraged.`,
    schedule: [
      { time: "09:30 AM", activity: "Registration & Networking Breakfast" },
      { time: "10:30 AM", activity: "Opening Remarks & Investor Introductions" },
      { time: "11:00 AM", activity: "Round 1 Pitches — Teams 1 to 6" },
      { time: "01:00 PM", activity: "Lunch & Investor Panel Discussion" },
      { time: "02:00 PM", activity: "Round 1 Pitches — Teams 7 to 12" },
      { time: "03:30 PM", activity: "Finals — Top 3 Teams Pitch" },
      { time: "04:30 PM", activity: "Deliberation & Announcement of Winners" },
      { time: "05:00 PM", activity: "Prize Distribution & Closing" },
    ],
    speakers: [
      { name: "Mr. Ahsan Raza Qureshi", designation: "Managing Partner, Fatima Ventures" },
      { name: "Ms. Noor Fatima", designation: "CEO, PakStartup" },
      { name: "Prof. Dr. Kamran Ali", designation: "Dean, SMIU Business School" },
    ],
    rules: [
      "Teams must consist of 2–5 SMIU students.",
      "Business plan (10 pages max) must be submitted one week in advance.",
      "Presentation slides must not exceed 15 slides.",
      "Products/prototypes may be demonstrated during the pitch.",
      "Teams may not use a plan submitted to another competition.",
      "Decisions by the investment panel are final.",
    ],
  },
  {
    id: 9,
    title: "Community Service Drive",
    category: "Cultural",
    date: "November 30, 2025",
    time: "08:00 AM – 02:00 PM",
    venue: "Various Community Locations, Karachi",
    organizer: "SMIU Volunteer Corps",
    fee: "Free",
    status: "Closed",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=85",
    shortDesc: "A university-wide volunteer day: tree planting, community clean-up, blood donation camp, and free educational sessions in nearby neighbourhoods.",
    fullDesc: `The Community Service Drive is SMIU Volunteer Corps' flagship annual event, mobilising hundreds of students for a day of impactful community engagement across Karachi. The drive reflects SMIU's institutional commitment to social responsibility and the development of civic-minded graduates.

This year's drive will run across four simultaneous workstreams. The Environmental Team will conduct a tree-planting drive and neighbourhood clean-up in collaboration with the Karachi Metropolitan Corporation. The Health Team will manage a free blood donation camp in partnership with Indus Hospital, targeting 150 units. The Education Team will conduct free tutoring sessions for underserved school-going children at a nearby government school. And the Relief Team will distribute food packages and hygiene kits assembled by student volunteers earlier in the week.

All participants receive a volunteer certificate and community service hours documented by Student Affairs — both increasingly valued by graduate schools and employers. The drive also counts toward the university's annual community engagement index.

This edition is closed for new registrations, but watch for the Spring 2026 Community Drive announcement early next year.`,
    schedule: [
      { time: "08:00 AM", activity: "Volunteer Assembly & Briefing at SMIU Gate" },
      { time: "08:30 AM", activity: "Departure to Activity Sites" },
      { time: "09:00 AM", activity: "Tree Planting & Clean-up Drive Begins" },
      { time: "09:00 AM", activity: "Blood Donation Camp Opens" },
      { time: "10:00 AM", activity: "Free Tutoring Sessions at Government School" },
      { time: "12:00 PM", activity: "Relief Package Distribution" },
      { time: "01:00 PM", activity: "Return to Campus & Debrief" },
      { time: "01:30 PM", activity: "Certificate Distribution & Group Photo" },
    ],
    speakers: [
      { name: "Mr. Tariq Hussain", designation: "Director, Student Affairs, SMIU" },
      { name: "Dr. Lubna Mirza", designation: "Head, Indus Hospital Donor Relations" },
    ],
    rules: [
      "Volunteers must wear SMIU volunteer corps T-shirt (provided on the day).",
      "Comfortable, closed-toe footwear is mandatory.",
      "Volunteers must carry their SMIU ID card at all times.",
      "Alcohol, smoking, and disruptive behaviour are strictly prohibited.",
      "Any medical conditions must be disclosed during registration.",
    ],
  },
  {
    id: 10,
    title: "Inter-University Debate Championship",
    category: "Seminars",
    date: "April 20, 2026",
    time: "09:00 AM – 07:00 PM",
    venue: "Sir Shahnawaz Bhutto Auditorium",
    organizer: "SMIU Debating Society",
    fee: "Rs. 400 per team (external), Free (SMIU teams)",
    status: "Open",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=85",
    shortDesc: "A prestigious debate tournament in British Parliamentary format, open to teams from universities across Karachi and beyond.",
    fullDesc: `The SMIU Inter-University Debate Championship is one of Karachi's most respected competitive debate events, drawing teams from universities across the city and increasingly from institutions across Pakistan. Now in its sixth consecutive year, the championship uses British Parliamentary (BP) format — the global standard for competitive debate.

The tournament will feature a preliminary round of three rounds, followed by an octofinal, quarterfinal, semifinal, and grand final. Motion categories span current affairs, social policy, economic governance, environmental policy, and philosophy — ensuring that debaters must be well-read across disciplines.

SMIU fields its top two teams internally, while external institutions may register up to three teams. Each team consists of two speakers. Adjudicators are drawn from a pool of experienced debaters, alumni, and invited judges from other universities, all trained in BP adjudication standards.

Beyond the competition, the championship features a speech workshop for first-time competitive debaters and an open public debate on a crowd-sourced motion — a session that has become a fan favourite in recent years.`,
    schedule: [
      { time: "09:00 AM", activity: "Team Registration & Draw Ceremony" },
      { time: "10:00 AM", activity: "Preliminary Round 1" },
      { time: "11:30 AM", activity: "Preliminary Round 2" },
      { time: "01:00 PM", activity: "Lunch & Speech Workshop (Open to All)" },
      { time: "02:00 PM", activity: "Preliminary Round 3" },
      { time: "03:30 PM", activity: "Octofinals & Quarterfinals" },
      { time: "05:00 PM", activity: "Semifinals" },
      { time: "06:00 PM", activity: "Grand Final & Public Debate" },
      { time: "07:00 PM", activity: "Awards Ceremony & Closing" },
    ],
    speakers: [
      { name: "Ms. Samia Zafar", designation: "National Debate Champion 2023" },
      { name: "Mr. Omer Farouk", designation: "BP Adjudicator Trainer, Toastmasters" },
    ],
    rules: [
      "Teams must consist of exactly 2 speakers.",
      "British Parliamentary format rules apply throughout.",
      "Each speaker has 7 minutes; Points of Information may be offered from minutes 1–6.",
      "Team registration and eligibility documents due two weeks before the event.",
      "Teams must be available for all rounds; forfeiture without notice leads to disqualification.",
      "Professional or formal attire is required for all participants.",
    ],
  },
];

/* ── Helper: category → badge class ────────────────────────── */
function getCategoryClass(category) {
  const map = {
    'Tech & Coding': 'badge-tech',
    'Cultural':      'badge-cultural',
    'Sports':        'badge-sports',
    'Seminars':      'badge-seminars',
    'Business':      'badge-business',
  };
  return map[category] || 'badge-tech';
}

/* ── Helper: safe image fallback ────────────────────────────── */
function imgFallback(el) {
  el.onerror = null;
  el.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=85';
}

/* ── 2. RENDER EVENTS GRID ──────────────────────────────────── */
function renderEventsGrid(events, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';

  if (!events || events.length === 0) return;

  const row = document.createElement('div');
  row.className = 'row g-4';

  events.forEach(function(e) {
    const badgeClass = getCategoryClass(e.category);

    const col = document.createElement('div');
    col.className = 'col-12 col-sm-6 col-lg-4';

    col.innerHTML = `
      <div class="event-card">
        <div class="card-img-wrap">
          <img
            src="${e.image}"
            alt="${e.title}"
            loading="lazy"
            onerror="imgFallback(this)"
          >
        </div>
        <div class="card-body">
          <div class="mb-2">
            <span class="${badgeClass}">${e.category}</span>
          </div>
          <div class="card-meta">
            <i class="bi bi-calendar3"></i>
            <span>${e.date}</span>
          </div>
          <h3 class="card-title">${e.title}</h3>
          <p class="card-text">${e.shortDesc}</p>
          <div class="card-meta mt-2">
            <i class="bi bi-geo-alt"></i>
            <span>${e.venue}</span>
          </div>
          <div class="mt-3">
            <a href="event-details.html?id=${e.id}" class="btn-view">View Details &rarr;</a>
          </div>
        </div>
      </div>
    `;

    row.appendChild(col);
  });

  container.appendChild(row);
}

/* ── 3. INIT EVENT FILTERS ──────────────────────────────────── */
function initEventFilters() {
  const searchInput   = document.getElementById('eventSearch');
  const categoryPills = document.querySelectorAll('.filter-pill[data-category]');
  const categorySelect = document.getElementById('categorySelect');
  const resetBtn      = document.getElementById('resetFilters');
  const eventsGridId  = 'eventsGrid';
  const emptyState    = document.getElementById('emptyState');

  let currentCategory = 'All';
  let currentSearch   = '';

  function filterAndRender() {
    let filtered = EVENTS_DATA.slice();

    if (currentCategory && currentCategory !== 'All') {
      filtered = filtered.filter(function(e) {
        return e.category === currentCategory;
      });
    }

    if (currentSearch.trim() !== '') {
      const q = currentSearch.toLowerCase();
      filtered = filtered.filter(function(e) {
        return (
          e.title.toLowerCase().includes(q) ||
          e.shortDesc.toLowerCase().includes(q) ||
          e.venue.toLowerCase().includes(q) ||
          e.organizer.toLowerCase().includes(q)
        );
      });
    }

    renderEventsGrid(filtered, eventsGridId);

    if (emptyState) {
      if (filtered.length === 0) {
        emptyState.style.display = 'flex';
      } else {
        emptyState.style.display = 'none';
      }
    }
  }

  /* Search input */
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      currentSearch = this.value;
      filterAndRender();
    });
  }

  /* Category pills */
  categoryPills.forEach(function(pill) {
    pill.addEventListener('click', function() {
      categoryPills.forEach(function(p) { p.classList.remove('active'); });
      this.classList.add('active');
      currentCategory = this.getAttribute('data-category');

      /* Sync dropdown if present */
      if (categorySelect) {
        categorySelect.value = currentCategory;
      }

      filterAndRender();
    });
  });

  /* Category dropdown (mobile) */
  if (categorySelect) {
    categorySelect.addEventListener('change', function() {
      currentCategory = this.value;
      categoryPills.forEach(function(p) {
        p.classList.toggle('active', p.getAttribute('data-category') === currentCategory);
      });
      filterAndRender();
    });
  }

  /* Reset filters */
  if (resetBtn) {
    resetBtn.addEventListener('click', function() {
      currentSearch   = '';
      currentCategory = 'All';

      if (searchInput) searchInput.value = '';
      categoryPills.forEach(function(p) {
        p.classList.toggle('active', p.getAttribute('data-category') === 'All');
      });
      if (categorySelect) categorySelect.value = 'All';

      filterAndRender();
    });
  }

  /* Initial render */
  filterAndRender();
}

/* ── 4. RENDER EVENT TABLE ──────────────────────────────────── */
function renderEventTable(events, tableBodyId) {
  const tbody = document.getElementById(tableBodyId);
  if (!tbody) return;

  tbody.innerHTML = '';

  if (!events || events.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No events found.</td></tr>';
    return;
  }

  events.forEach(function(e) {
    var badgeClass = '';
    if (e.status === 'Upcoming') badgeClass = 'bg-primary';
    else if (e.status === 'Open') badgeClass = 'bg-success';
    else badgeClass = 'bg-secondary';

    var tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${e.date}</td>
      <td>${e.time}</td>
      <td>
        <a href="event-details.html?id=${e.id}" class="fw-600 text-navy text-decoration-none">${e.title}</a>
      </td>
      <td>${e.venue}</td>
      <td><span class="badge ${badgeClass}">${e.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

/* ── 5. LOAD EVENT DETAILS ──────────────────────────────────── */
function loadEventDetails() {
  const params = new URLSearchParams(window.location.search);
  const id     = parseInt(params.get('id'), 10) || 1;
  const event  = EVENTS_DATA.find(function(e) { return e.id === id; }) || EVENTS_DATA[0];

  /* ── Banner image ── */
  var banner = document.getElementById('eventBanner');
  if (banner) {
    banner.src = event.image;
    banner.alt = event.title;
    banner.onerror = function() { imgFallback(this); };
  }

  /* ── Title ── */
  var titleEl = document.getElementById('eventTitle');
  if (titleEl) titleEl.textContent = event.title;

  /* ── Page <title> ── */
  document.title = event.title + ' — SMIU Events Portal';

  /* ── Category badge ── */
  var badgeEl = document.getElementById('eventBadge');
  if (badgeEl) {
    badgeEl.textContent  = event.category;
    badgeEl.className    = getCategoryClass(event.category);
  }

  /* ── Short description ── */
  var shortDescEl = document.getElementById('eventShortDesc');
  if (shortDescEl) shortDescEl.textContent = event.shortDesc;

  /* ── Full description (supports multiple paragraphs) ── */
  var fullDescEl = document.getElementById('eventFullDesc');
  if (fullDescEl) {
    fullDescEl.innerHTML = event.fullDesc
      .split('\n\n')
      .map(function(p) { return '<p>' + p.trim() + '</p>'; })
      .join('');
  }

  /* ── Sidebar metadata ── */
  var fields = {
    eventDate:      event.date,
    eventTime:      event.time,
    eventVenue:     event.venue,
    eventOrganizer: event.organizer,
    eventFee:       event.fee,
    eventStatus:    event.status,
  };
  Object.keys(fields).forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.textContent = fields[id];
  });

  /* ── Accordion: Schedule timeline ── */
  var scheduleList = document.getElementById('scheduleList');
  if (scheduleList) {
    scheduleList.innerHTML = '';
    event.schedule.forEach(function(item) {
      var li = document.createElement('li');
      li.innerHTML = `
        <span class="tl-time">${item.time}</span>
        <span class="tl-dot"></span>
        <span class="tl-activity">${item.activity}</span>
      `;
      scheduleList.appendChild(li);
    });
  }

  /* ── Accordion: Speakers ── */
  var speakersList = document.getElementById('speakersList');
  if (speakersList) {
    speakersList.innerHTML = '';
    if (event.speakers && event.speakers.length) {
      event.speakers.forEach(function(s) {
        var li = document.createElement('li');
        li.innerHTML = `
          <div class="speaker-avatar">🎤</div>
          <div>
            <div class="speaker-name">${s.name}</div>
            <div class="speaker-designation">${s.designation}</div>
          </div>
        `;
        speakersList.appendChild(li);
      });
    } else {
      speakersList.innerHTML = '<li class="text-muted" style="list-style:none;padding:.5rem 0;">No speakers listed.</li>';
    }
  }

  /* ── Accordion: Rules ── */
  var rulesList = document.getElementById('rulesList');
  if (rulesList) {
    rulesList.innerHTML = '';
    event.rules.forEach(function(rule) {
      var li = document.createElement('li');
      li.textContent = rule;
      rulesList.appendChild(li);
    });
  }

  /* ── Modal hidden field: event name ── */
  var modalEventName = document.getElementById('modalEventName');
  if (modalEventName) modalEventName.value = event.title;

  /* ── Modal visible event display ── */
  var modalEventDisplay = document.getElementById('modalEventDisplay');
  if (modalEventDisplay) modalEventDisplay.textContent = event.title;

  /* ── Breadcrumb event name ── */
  var breadcrumbEvent = document.getElementById('breadcrumbEvent');
  if (breadcrumbEvent) breadcrumbEvent.textContent = event.title;
}

/* ── 6. DOMContentLoaded — page detection ───────────────────── */
document.addEventListener('DOMContentLoaded', function() {
  var bodyId   = document.body.id;
  var pathname = window.location.pathname;

  /* Events listing page */
  if (bodyId === 'page-events' || document.getElementById('eventsGrid')) {
    if (document.getElementById('eventsGrid')) {
      initEventFilters();
    }
    if (document.getElementById('eventsTableBody')) {
      renderEventTable(EVENTS_DATA, 'eventsTableBody');
    }
  }

  /* Event details page */
  if (bodyId === 'page-event-details' || document.getElementById('eventBanner')) {
    loadEventDetails();
  }

  /* Home page — featured events grid */
  if (document.getElementById('featuredEventsGrid')) {
    var featured = EVENTS_DATA.filter(function(e) { return e.status !== 'Closed'; }).slice(0, 3);
    renderEventsGrid(featured, 'featuredEventsGrid');
  }

  /* Home page — upcoming table */
  if (document.getElementById('upcomingTableBody')) {
    renderEventTable(EVENTS_DATA, 'upcomingTableBody');
  }
});
