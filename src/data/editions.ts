import type { EditionRecord } from '../types/archive';

export const SHE_POWER_EDITIONS: EditionRecord[] = [
  {
    slug: 'she-power-1-0',
    editionNumber: '01',
    year: '2020',
    title: 'She Power 1.0',
    subtitle: 'Virtual Hackathon & Summit',
    archiveCardTagline: 'The First Circle · Virtual Hackathon & Summit',
    theme: 'Women’s Reskilling, Safety & Hygiene',
    dates: '16–18 December 2020 (Summit) · 20 December 2020 (Hackathon)',
    venue: 'Virtual / Pan-India Online Conclave',
    shortDescription:
      'Held online with the U.S. Department of State and World Learning, combining a national women-led hackathon with a three-day leadership summit.',
    heroImage: '/assets/archive/editions/edition-1-hero.webp',
    heroImageAlt: 'She Power 1.0 Virtual Hackathon and Summit promotional feature',
    cardImage: '/assets/archive/editions/edition-1-hero.webp',
    storyTitle: 'A National Digital Conclave Born in the Pandemic',
    storyParagraphs: [
      'Held online in partnership with the U.S. Department of State and World Learning, She Power 1.0 combined a national hackathon with a three-day summit to spotlight critical challenges facing Indian women during and beyond the pandemic.',
      'Across three summit days from 16 to 18 December 2020, diplomats, law enforcement leaders, cabinet ministers, technologists, and social entrepreneurs examined cyber security, countering misinformation, post-COVID workforce reskilling, and technology for women’s safety.',
      'On 20 December 2020, women-founded and co-founded startups pitched actionable prototypes addressing security, hygiene, and reskilling—culminating in a Rs. 1 lakh prize pool awarded to winning ventures.'
    ],
    storyImage: '/assets/archive/editions/edition-1-story.webp',
    storyImageCaption: 'She Power 1.0 digital summit editorial portrait featuring programme visual identity.',
    highlights: [
      { value: '15', label: 'Verified Speakers', note: 'Across 4 summit sessions' },
      { value: '4', label: 'Event Days', note: '3-day summit + hackathon' },
      { value: '3', label: 'Problem Tracks', note: 'Reskilling, Safety & Hygiene' },
      { value: '12', label: 'Video Recordings', note: 'English, Malayalam & Hindi' },
      { value: 'Rs. 1 Lakh', label: 'Hackathon Prize Pool', note: '4 recognised teams' },
      { value: '10', label: 'Partner Organisations', note: 'Institutional & ecosystem' }
    ],
    speakerCount: 15,
    speakerGroups: [
      {
        id: 'e1-s1',
        sessionTitle: 'Opening Remarks: Women’s Entrepreneurship & Empowerment',
        scheduleLabel: '16 December 2020 · 11:00 AM',
        speakers: [
          {
            id: 'e1-judith-ravin',
            name: 'Judith Ravin',
            designation: 'Consul General',
            organization: 'U.S. Consulate General Chennai',
            portrait: '/assets/archive/speakers-1-0/Judith-Ravin.webp',
            sessionTitle: 'Opening Remarks: Women’s Entrepreneurship & Empowerment'
          }
        ]
      },
      {
        id: 'e1-s2',
        sessionTitle: 'Cyber Security and Countering Misinformation',
        scheduleLabel: '16 December 2020 · 11:00 AM – 1:00 PM',
        speakers: [
          {
            id: 'e1-manoj-abraham',
            name: 'Manoj Abraham IPS',
            designation: 'ADGP (HQ), Nodal Officer – Cyberdome',
            organization: 'Kerala Police',
            portrait: '/assets/archive/speakers-1-0/MANOJ-ABRAHAM-IPS.webp',
            sessionTitle: 'Cyber Security and Countering Misinformation'
          },
          {
            id: 'e1-ns-nappinai',
            name: 'N S Nappinai',
            designation: 'Advocate, Supreme Court & Founder',
            organization: 'Cyber Saathi',
            portrait: '/assets/archive/speakers-1-0/NS-Nappinai.webp',
            sessionTitle: 'Cyber Security and Countering Misinformation'
          },
          {
            id: 'e1-sathish-ashwin',
            name: 'Sathish Ashwin',
            designation: 'Head – Research & Operations',
            organization: 'National Cyber Defence Research Centre, India',
            portrait: '/assets/archive/speakers-1-0/SathIsh-AshwIn.webp',
            sessionTitle: 'Cyber Security and Countering Misinformation'
          },
          {
            id: 'e1-amitabh-kumar',
            name: 'Amitabh Kumar',
            designation: 'Founder',
            organization: 'Social Media Matters',
            portrait: '/assets/archive/speakers-1-0/Amitabh-Kumar.webp',
            sessionTitle: 'Cyber Security and Countering Misinformation'
          },
          {
            id: 'e1-manju-latha',
            name: 'Manju Latha Kalanidhi',
            designation: 'City Editor',
            organization: 'The New Indian Express',
            portrait: '/assets/archive/speakers-1-0/Manju-Latha-Kalanidhi.webp',
            sessionTitle: 'Cyber Security and Countering Misinformation'
          },
          {
            id: 'e1-nisha-krishnan',
            name: 'Nisha Krishnan',
            designation: 'Founder & CEO',
            organization: 'Channeliam.com',
            portrait: '/assets/archive/speakers-1-0/Nisha-Krishnan-1.webp',
            sessionTitle: 'Cyber Security and Countering Misinformation'
          }
        ]
      },
      {
        id: 'e1-s3',
        sessionTitle: 'Re-skilling Women Workforce After COVID',
        scheduleLabel: '17 December 2020 · 11:00 AM – 1:00 PM',
        speakers: [
          {
            id: 'e1-kk-shailaja',
            name: 'K K Shailaja',
            designation: 'Minister of Health and Social Welfare',
            organization: 'Government of Kerala',
            portrait: '/assets/archive/speakers-1-0/K.-K.-Shailaja.webp',
            sessionTitle: 'Re-skilling Women Workforce After COVID'
          },
          {
            id: 'e1-saji-gopinath',
            name: 'Dr. Saji Gopinath',
            designation: 'Vice Chancellor',
            organization: 'Kerala University of Digital Sciences, Innovation and Technology',
            portrait: '/assets/archive/speakers-1-0/Dr.Saji-Gopinath.webp',
            sessionTitle: 'Re-skilling Women Workforce After COVID'
          },
          {
            id: 'e1-saundarya-rajesh',
            name: 'Dr. Saundarya Rajesh',
            designation: 'Founder & President, Social Entrepreneur',
            organization: 'Avtar Group',
            portrait: '/assets/archive/speakers-1-0/Dr.Saundarya-Rajesh.webp',
            sessionTitle: 'Re-skilling Women Workforce After COVID'
          }
        ]
      },
      {
        id: 'e1-s4',
        sessionTitle: 'Technology Solutions for Women’s Security',
        scheduleLabel: '18 December 2020 · 11:00 AM – 1:00 PM',
        speakers: [
          {
            id: 'e1-muruganantham',
            name: 'Padma Shri Arunachalam Muruganantham',
            designation: 'The Padman of India · Social Entrepreneur',
            organization: 'Jayaashree Industries',
            portrait: '/assets/archive/speakers-1-0/Padma-Shri-Arunachalam-Muruganantham.webp',
            sessionTitle: 'Technology Solutions for Women’s Security'
          },
          {
            id: 'e1-mohammed-sunish',
            name: 'Dr. P T Mohammed Sunish',
            designation: 'CEO',
            organization: 'The Gender Park',
            portrait: '/assets/archive/speakers-1-0/P.T-Mohammed-Sunish.webp',
            sessionTitle: 'Technology Solutions for Women’s Security'
          },
          {
            id: 'e1-senthil-kumar',
            name: 'Senthil Kumar M',
            designation: 'CEO',
            organization: 'Geomeo Informatics Singapore',
            portrait: '/assets/archive/speakers-1-0/Senthil-Kumar-M.webp',
            sessionTitle: 'Technology Solutions for Women’s Security'
          },
          {
            id: 'e1-helen-ezgo',
            name: 'Helen Ezgo',
            designation: 'Advisor',
            organization: 'BAACC Afghanistan',
            portrait: '/assets/archive/speakers-1-0/Helen-Ezgo.webp',
            sessionTitle: 'Technology Solutions for Women’s Security'
          },
          {
            id: 'e1-ganga-raj',
            name: 'Ganga Raj',
            designation: 'Co-Founder & Director',
            organization: 'I Love 9 Months',
            portrait: '/assets/archive/speakers-1-0/Ganga-Raj.webp',
            sessionTitle: 'Technology Solutions for Women’s Security'
          }
        ]
      }
    ],
    activitiesHeading: 'Hackathon Problem Statements & Summit Tracks',
    activities: [
      {
        id: 'e1-act-1',
        number: '01',
        title: 'Women’s Reskilling',
        timeOrFormat: 'Hackathon Track · Workforce Recovery',
        description:
          'COVID-induced unemployment reduced household incomes across sectors. Teams were challenged to design accessible upskilling and reskilling platforms preparing women for post-pandemic work.'
      },
      {
        id: 'e1-act-2',
        number: '02',
        title: 'Women’s Safety',
        timeOrFormat: 'Hackathon Track · Physical & Cyber Security',
        description:
          'Addressing safety threats across public roads, domestic spaces, and digital platforms—challenging founders to build practical tools protecting women from physical and cyber harassment.'
      },
      {
        id: 'e1-act-3',
        number: '03',
        title: 'Women’s Hygiene',
        timeOrFormat: 'Hackathon Track · Public Health Infrastructure',
        description:
          'Tackling the shortage of clean sanitation along highways and public spaces through economical, scalable, and hygienic sanitation solutions for women.'
      },
      {
        id: 'e1-act-4',
        number: '04',
        title: 'National Virtual Hackathon Pitch Day',
        timeOrFormat: '20 December 2020 · Prototype Demo',
        description:
          'Women-founded and co-founded startup teams presented live prototypes before a panel of ecosystem leaders, competing for Rs. 1 lakh in cash awards.'
      }
    ],
    photos: [
      {
        id: 'e1-photo-1',
        src: '/assets/archive/editions/edition-1-cover.webp',
        alt: 'She Power 1.0 Virtual Hackathon and Summit official announcement banner',
        caption: 'Fig. 01 — Official She Power 1.0 Virtual Hackathon & Summit archival banner (16–18 December 2020).',
        aspect: 'wide'
      },
      {
        id: 'e1-photo-2',
        src: '/assets/archive/editions/edition-1-hero.webp',
        alt: 'She Power 1.0 summit graphic',
        caption: 'Fig. 02 — Summit edition visual featured on the historical She Power 1.0 archive.',
        aspect: 'landscape'
      },
      {
        id: 'e1-photo-3',
        src: '/assets/archive/editions/edition-1-story.webp',
        alt: 'She Power 1.0 editorial feature portrait',
        caption: 'Fig. 03 — Digital empowerment visual accompanying the hackathon problem brief.',
        aspect: 'landscape'
      },
      {
        id: 'e1-photo-4',
        src: '/assets/archive/gallery/winners-2020.webp',
        alt: 'She Power 1.0 Hackathon winners announcement board',
        caption: 'Fig. 04 — Official hackathon winners graphic showcasing Team Star in Me, Team Karma, Team EcoRich Technologies, and Team Pinkpal.',
        aspect: 'wide'
      }
    ],
    videos: [
      {
        id: 'e1-vid-1',
        youtubeId: 'WX_fY8XxVjU',
        url: 'https://youtu.be/WX_fY8XxVjU',
        title: 'She Power Virtual Hackathon and summit attracts industry leaders and aspiring entrepreneurs',
        channel: 'Channel IAM – English',
        thumbnail: '/assets/archive/videos/WX_fY8XxVjU.jpg'
      },
      {
        id: 'e1-vid-2',
        youtubeId: 'mMjQF4zwcAs',
        url: 'https://youtu.be/mMjQF4zwcAs',
        title: 'She Power Virtual Hackathon to address critical issues concerning women',
        channel: 'Channel IAM – English',
        thumbnail: '/assets/archive/videos/mMjQF4zwcAs.jpg'
      },
      {
        id: 'e1-vid-3',
        youtubeId: 'piEQmsBmLwo',
        url: 'https://youtu.be/piEQmsBmLwo',
        title: 'She Power Virtual Hackathon turns as a digital conclave of women entrepreneurs and startups',
        channel: 'Channel IAM – English',
        thumbnail: '/assets/archive/videos/piEQmsBmLwo.jpg'
      },
      {
        id: 'e1-vid-4',
        youtubeId: 'MMfPrJN3_ms',
        url: 'https://youtu.be/MMfPrJN3_ms',
        title: 'She Power Summit Hackathon Winners: Star in Me, Karma, EcoRich & PinkPal (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/MMfPrJN3_ms.jpg'
      },
      {
        id: 'e1-vid-5',
        youtubeId: '1OgxFA-y2pM',
        url: 'https://youtu.be/1OgxFA-y2pM',
        title: 'She Power Hackathon on December 20 – Solutions for Women’s Challenges (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/1OgxFA-y2pM.jpg'
      },
      {
        id: 'e1-vid-6',
        youtubeId: '4NcOwh9DWMc',
        url: 'https://youtu.be/4NcOwh9DWMc',
        title: 'Health Minister K. K. Shailaja on Women’s Financial Self-Reliance (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/4NcOwh9DWMc.jpg'
      },
      {
        id: 'e1-vid-7',
        youtubeId: '_pB6sI3rTAU',
        url: 'https://youtu.be/_pB6sI3rTAU',
        title: 'Cyber Crimes Against Women Surge 300%: ADGP Manoj Abraham IPS (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/_pB6sI3rTAU.jpg'
      },
      {
        id: 'e1-vid-8',
        youtubeId: 'kXSRMIn5zps',
        url: 'https://youtu.be/kXSRMIn5zps',
        title: 'Cyberbullying Impact on Women: Adv. N. S. Nappinai (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/kXSRMIn5zps.jpg'
      },
      {
        id: 'e1-vid-9',
        youtubeId: 'vnYRIDOk8kw',
        url: 'https://youtu.be/vnYRIDOk8kw',
        title: 'She Power Summit December 16, 17 & 18 Registration Preview (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/vnYRIDOk8kw.jpg'
      },
      {
        id: 'e1-vid-10',
        youtubeId: 'wbK4QEm1mcw',
        url: 'https://youtu.be/wbK4QEm1mcw',
        title: 'She Power Summit Call for Participation (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/wbK4QEm1mcw.jpg'
      },
      {
        id: 'e1-vid-11',
        youtubeId: 'B7GRcfdBRDo',
        url: 'https://youtu.be/B7GRcfdBRDo',
        title: 'She Power Virtual Summit and Hackathon Dec 16–20 Overview (Hindi)',
        channel: 'Channel IAM – Hindi',
        thumbnail: '/assets/archive/videos/B7GRcfdBRDo.jpg'
      },
      {
        id: 'e1-vid-12',
        youtubeId: '6xvD219dkeA',
        url: 'https://youtu.be/6xvD219dkeA',
        title: 'Kerala Health Minister K. K. Shailaja on Women’s Economic Independence (Hindi)',
        channel: 'Channel IAM – Hindi',
        thumbnail: '/assets/archive/videos/6xvD219dkeA.jpg'
      }
    ],
    achievementsSectionTitle: 'She Power 1.0 Hackathon Winners',
    achievementsSummary:
      'Young entrepreneurs pitched original prototypes across women’s safety, hygiene, and reskilling on 20 December 2020, with prize money worth Rs. 1 lakh awarded to the winning teams.',
    achievementsImage: '/assets/archive/gallery/winners-2020.webp',
    achievements: [
      {
        id: 'e1-win-1',
        rank: 'Winner',
        recipient: 'Team Star in Me',
        detail: 'Adjudged overall winner of the She Power 1.0 National Virtual Hackathon.'
      },
      {
        id: 'e1-win-2',
        rank: 'First Runner-Up',
        recipient: 'Team Karma',
        detail: 'Awarded First Runner-Up honour during the 20 December 2020 prototype finale.'
      },
      {
        id: 'e1-win-3',
        rank: 'Second Runner-Up',
        recipient: 'Team EcoRich Technologies',
        detail: 'Recognised as Second Runner-Up for scalable women-focused innovation.'
      },
      {
        id: 'e1-win-4',
        rank: 'Special Mention',
        recipient: 'Team Pinkpal',
        detail: 'Awarded Special Mention by the hackathon jury alongside the Rs. 1 lakh prize pool.'
      }
    ],
    partners: [
      { id: 'e1-p1', name: 'U.S. Department of State', logo: '/assets/archive/partners/USDS-1-1.webp' },
      { id: 'e1-p2', name: 'U.S. Department of State Seal', logo: '/assets/archive/partners/USDS-2.webp' },
      { id: 'e1-p3', name: 'World Learning', logo: '/assets/archive/partners/WorldLearning-2.webp' },
      { id: 'e1-p4', name: 'U.S. Consulate General', logo: '/assets/archive/partners/USN.webp' },
      { id: 'e1-p5', name: 'Kerala Startup Mission', logo: '/assets/archive/partners/ksm.webp' },
      { id: 'e1-p6', name: 'The Gender Park', logo: '/assets/archive/partners/thegenderpark.webp' },
      { id: 'e1-p7', name: 'Channeliam.com', logo: '/assets/archive/partners/cim-2.webp' },
      { id: 'e1-p8', name: 'Cochin Shipyard Limited', logo: '/assets/archive/partners/csl.webp' },
      { id: 'e1-p9', name: 'GeeksUp', logo: '/assets/archive/partners/geeksup.webp' },
      { id: 'e1-p10', name: 'SWAD', logo: '/assets/archive/partners/swad.webp' }
    ]
  },
  {
    slug: 'she-power-2-0',
    editionNumber: '02',
    year: '2021',
    title: 'She Power 2.0',
    subtitle: 'Hybrid Training Program',
    archiveCardTagline: 'Voices Across Sectors · Hybrid Training Program',
    theme: 'A Digital Guide for Women Entrepreneurs',
    dates: '13, 20 & 27 November 2021',
    venue: 'Kozhikode, Ernakulam & Thiruvananthapuram (Hybrid: Offline + Online)',
    shortDescription:
      'Conducted across three Kerala cities in hybrid mode, equipping South India’s women entrepreneurs with digital skills, online sales strategies, and institutional support.',
    heroImage: '/assets/archive/editions/edition-2-cover.webp',
    heroImageAlt: 'She Power 2.0 Hybrid Training Program official banner',
    cardImage: '/assets/archive/gallery/2-She-Power-2.webp',
    storyTitle: 'Taking Digital Entrepreneurship Across Three Cities',
    storyParagraphs: [
      'Conducted on 13, 20, and 27 November 2021 across Kozhikode, Ernakulam, and Thiruvananthapuram, She Power 2.0 delivered hybrid (offline + online) training tailored for South India’s women entrepreneurs.',
      'The curriculum addressed practical business bottlenecks: digital handling, online marketing and sales, low-cost digital tools, navigating government support and GeM procurement, collateral-free credit, and spotting misinformation.',
      'Powered by Channeliam.com, supported by Kerala Startup Mission, and held with support from the U.S. Department of State alongside Title Sponsor Brahmins Foods and Co-Sponsor Haeal, the program brought banking leaders, legal partners, startup mentors, and founders face-to-face with regional MSMEs.'
    ],
    storyImage: '/assets/archive/editions/edition-2-hero.webp',
    storyImageCaption: 'She Power 2.0 digital empowerment visual highlighting South India’s women MSME training track.',
    highlights: [
      { value: '12', label: 'Verified Speakers', note: 'Extracted from official speaker roster' },
      { value: '3', label: 'Host Cities', note: 'Kozhikode · Ernakulam · Trivandrum' },
      { value: '3', label: 'Workshop Dates', note: 'Nov 13, 20 & 27, 2021' },
      { value: '9', label: 'Unique Videos', note: 'Coverage & workshop dispatches' },
      { value: '9', label: 'Partner Organisations', note: 'Sponsors & global supporters' }
    ],
    speakerCount: 12,
    speakerSectionNote:
      'All 12 speaker profiles verified from the official She Power 2.0 speaker poster. Individual session-to-speaker assignments were not published separately in the 2021 web archive.',
    speakerGroups: [
      {
        id: 'e2-all',
        sessionTitle: 'She Power 2.0 Featured Speakers & Mentors',
        scheduleLabel: '13, 20 & 27 November 2021 · Kozhikode, Ernakulam & Thiruvananthapuram',
        speakers: [
          {
            id: 'e2-c-balagopal',
            name: 'C Balagopal',
            designation: 'Chairman',
            organization: 'Federal Bank',
            portrait: '/assets/archive/speakers-2-0/c-balagopal.webp'
          },
          {
            id: 'e2-erik-azulay',
            name: 'Erik Azulay',
            designation: 'Executive Director',
            organization: 'Nexus',
            portrait: '/assets/archive/speakers-2-0/erik-azulay.webp'
          },
          {
            id: 'e2-manesh-mohan',
            name: 'Manesh Mohan',
            designation: 'Business Facilitator',
            organization: 'GeM (Government e-Marketplace)',
            portrait: '/assets/archive/speakers-2-0/manesh-mohan.webp'
          },
          {
            id: 'e2-pm-riyas',
            name: 'P M Riyas',
            designation: 'Project Director',
            organization: 'Kerala Startup Mission',
            portrait: '/assets/archive/speakers-2-0/p-m-riyas.webp'
          },
          {
            id: 'e2-sreenath-vishnu',
            name: 'Sreenath Vishnu',
            designation: 'Executive Director, Brahmins Foods & Chairman',
            organization: 'CII Kerala',
            portrait: '/assets/archive/speakers-2-0/sreenath-vishnu.webp'
          },
          {
            id: 'e2-lakshmi-menon',
            name: 'Lakshmi Menon',
            designation: 'Social Entrepreneur',
            organization: 'Independent Initiative',
            portrait: '/assets/archive/speakers-2-0/lakshmi-menon.webp'
          },
          {
            id: 'e2-vk-adarsh',
            name: 'V K Adarsh',
            designation: 'Chief Manager Technical',
            organization: 'Union Bank of India',
            portrait: '/assets/archive/speakers-2-0/v-k-adarsh.webp'
          },
          {
            id: 'e2-amina',
            name: 'Amina',
            designation: 'Founder',
            organization: 'My Travel Mate (Women’s Only Tours & Travel)',
            portrait: '/assets/archive/speakers-2-0/amina.webp'
          },
          {
            id: 'e2-rohini-nair',
            name: 'Rohini Nair',
            designation: 'Partner – Corporate & Private Equity Practice',
            organization: 'ANB Legal',
            portrait: '/assets/archive/speakers-2-0/rohini-nair.webp'
          },
          {
            id: 'e2-ashok-panjikkaran',
            name: 'Ashok Panjikkaran',
            designation: 'Head, Business Linkages & Incubation',
            organization: 'Kerala Startup Mission',
            portrait: '/assets/archive/speakers-2-0/ashok-panjikkaran.webp'
          },
          {
            id: 'e2-p-sumi',
            name: 'P Sumi',
            designation: 'Manager',
            organization: 'Kerala Startup Mission',
            portrait: '/assets/archive/speakers-2-0/p-sumi.webp'
          },
          {
            id: 'e2-nisha-krishnan',
            name: 'Nisha Krishnan',
            designation: 'Founder',
            organization: 'Channeliam.com',
            portrait: '/assets/archive/speakers-2-0/nisha-krishnan.webp'
          }
        ]
      }
    ],
    activitiesHeading: 'Three-City Hybrid Curriculum & Focus Modules',
    activities: [
      {
        id: 'e2-act-1',
        number: '01',
        title: 'Digital Handling & Low-Cost Tools',
        timeOrFormat: 'Technical Training Module',
        description:
          'Hands-on guidance helping women-led MSMEs adopt low-cost digital infrastructure, with archival program briefs noting 50% faster profit growth and 51% higher market access for digital MSMEs.'
      },
      {
        id: 'e2-act-2',
        number: '02',
        title: 'Online Marketing, Sales & Market Expansion',
        timeOrFormat: 'Commercial Growth Module',
        description:
          'Practical strategies for women entrepreneurs, startups, and students to build digital sales funnels, reach new customer geographies, and scale sustainably.'
      },
      {
        id: 'e2-act-3',
        number: '03',
        title: 'Government Support, GeM & Collateral-Free Credit',
        timeOrFormat: 'Institutional Access Module',
        description:
          'Sessions led by banking executives and Government e-Marketplace facilitators demystifying collateral-free loans, startup schemes, and public procurement.'
      },
      {
        id: 'e2-act-4',
        number: '04',
        title: 'Spotting Misinformation & Founder Journeys',
        timeOrFormat: 'Nov 13 · Nov 20 · Nov 27, 2021',
        description:
          'Delivered across Kozhikode, Ernakulam, and Thiruvananthapuram in hybrid mode, pairing digital literacy with real founder case studies.'
      }
    ],
    trainingCityStops: [
      {
        id: 'stop-1',
        stopNumber: 'Stop 01',
        date: '13 November 2021',
        city: 'Kozhikode',
        format: 'Hybrid Workshop (Offline + Online)',
        focus: 'Digital tools onboarding, online marketing, and regional MSME outreach across Northern Kerala.'
      },
      {
        id: 'stop-2',
        stopNumber: 'Stop 02',
        date: '20 November 2021',
        city: 'Ernakulam',
        format: 'Hybrid Workshop (Offline + Online)',
        focus: 'Kochi startup ecosystem mentorship, GeM marketplace onboarding, and collateral-free banking access.'
      },
      {
        id: 'stop-3',
        stopNumber: 'Stop 03',
        date: '27 November 2021',
        city: 'Thiruvananthapuram',
        format: 'Hybrid Workshop (Offline + Online)',
        focus: 'Scaling women-owned enterprises, policy & legal structuring, and misinformation awareness across Southern Kerala.'
      }
    ],
    photos: [
      {
        id: 'e2-photo-1',
        src: '/assets/archive/editions/edition-2-cover.webp',
        alt: 'She Power 2.0 official program banner',
        caption: 'Fig. 01 — Official She Power 2.0 hybrid workshop banner featuring U.S. Department of State, World Learning, Brahmins, and Haeal.',
        aspect: 'wide'
      },
      {
        id: 'e2-photo-2',
        src: '/assets/archive/gallery/1-She-Power-2.webp',
        alt: 'She Power 2.0 entrepreneur success story graphic',
        caption: 'Fig. 02 — Program spotlight featuring digitally empowered entrepreneur Ms. Ragi.',
        aspect: 'landscape'
      },
      {
        id: 'e2-photo-3',
        src: '/assets/archive/gallery/2-She-Power-2.webp',
        alt: 'She Power 2.0 program overview graphic',
        caption: 'Fig. 03 — Program brief outlining support for startups, MSMEs, and investors.',
        aspect: 'landscape'
      },
      {
        id: 'e2-photo-4',
        src: '/assets/archive/gallery/3-She-Power-2.webp',
        alt: 'She Power 2.0 MSME digital growth statistics card',
        caption: 'Fig. 04 — Archival impact card citing MSME profit growth and new market access.',
        aspect: 'landscape'
      },
      {
        id: 'e2-photo-5',
        src: '/assets/archive/gallery/4-She-Power-2.webp',
        alt: 'She Power 2.0 beneficiaries and focus graphic',
        caption: 'Fig. 05 — Beneficiaries overview: women MSMEs, startups, and girl students across India.',
        aspect: 'landscape'
      },
      {
        id: 'e2-photo-6',
        src: '/assets/archive/gallery/5-She-Power-2.webp',
        alt: 'She Power 2.0 takeaways and regional outreach graphic',
        caption: 'Fig. 06 — Key takeaway brief covering urban and rural workshop sessions.',
        aspect: 'landscape'
      },
      {
        id: 'e2-photo-7',
        src: '/assets/archive/gallery/6-She-Power-2.webp',
        alt: 'She Power 2.0 aim and schedule graphic',
        caption: 'Fig. 07 — Program aim card highlighting digital tools for launching and scaling MSMEs.',
        aspect: 'landscape'
      }
    ],
    videos: [
      {
        id: 'e2-vid-1',
        youtubeId: 'M2SdgOjOexU',
        url: 'https://youtu.be/M2SdgOjOexU',
        title: 'Onboarding Brahmins Foods as the Title Sponsor for SHE POWER 2.0',
        channel: 'She Power',
        thumbnail: '/assets/archive/videos/M2SdgOjOexU.jpg'
      },
      {
        id: 'e2-vid-2',
        youtubeId: '5QAQmaInsG0',
        url: 'https://youtu.be/5QAQmaInsG0',
        title: 'SHE POWER 2.0: A digital training program by the US State Department for women entrepreneurs',
        channel: 'She Power',
        thumbnail: '/assets/archive/videos/5QAQmaInsG0.jpg'
      },
      {
        id: 'e2-vid-3',
        youtubeId: 'Q8XZLKomp-I',
        url: 'https://youtu.be/Q8XZLKomp-I',
        title: 'She Power 2.0: A digital guide for women entrepreneurs was completed successfully',
        channel: 'She Power',
        thumbnail: '/assets/archive/videos/Q8XZLKomp-I.jpg'
      },
      {
        id: 'e2-vid-4',
        youtubeId: 'ChCysYlGFDA',
        url: 'https://youtu.be/ChCysYlGFDA',
        title: 'She Power 2.0: Free Digital Workshop for Women Entrepreneurs (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/ChCysYlGFDA.jpg'
      },
      {
        id: 'e2-vid-5',
        youtubeId: 'iYcHKnsCbzQ',
        url: 'https://youtu.be/iYcHKnsCbzQ',
        title: 'She Power 2.0 Digital Workshop Guiding Women Entrepreneurs in Kochi (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/iYcHKnsCbzQ.jpg'
      },
      {
        id: 'e2-vid-6',
        youtubeId: 'zivvSfULPdg',
        url: 'https://www.youtube.com/watch?v=zivvSfULPdg',
        title: 'SHE POWER 2.0: Acquiring Digital Skills for Women Entrepreneurs (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/zivvSfULPdg.jpg'
      },
      {
        id: 'e2-vid-7',
        youtubeId: 'v1tTf9YOz24',
        url: 'https://youtu.be/v1tTf9YOz24',
        title: 'She Power 2.0: Digital workshop to guide women held in Kochi',
        channel: 'Channel IAM – English',
        thumbnail: '/assets/archive/videos/v1tTf9YOz24.jpg'
      },
      {
        id: 'e2-vid-8',
        youtubeId: '6lNZ0sVn9i0',
        url: 'https://www.youtube.com/watch?v=6lNZ0sVn9i0',
        title: 'The Era of Collateral-Free Loans: SHE POWER 2.0 in Kozhikode (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/6lNZ0sVn9i0.jpg'
      },
      {
        id: 'e2-vid-9',
        youtubeId: 'xPnG52Rv2Tk',
        url: 'https://youtu.be/xPnG52Rv2Tk',
        title: 'Imparting Digital Skills to Women Entrepreneurs at SHE POWER 2.0 (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/xPnG52Rv2Tk.jpg'
      }
    ],
    videoSectionNote:
      'All 9 unique verified YouTube recordings from She Power 2.0 are catalogued here (note: 5QAQmaInsG0 appeared twice on the original archive page).',
    supportLogos: [
      { id: 'e2-sup-1', name: 'U.S. Consulate General', logo: '/assets/archive/partners/USN-1.webp' },
      { id: 'e2-sup-2', name: 'Alumni TIES', logo: '/assets/archive/partners/l3.webp' },
      { id: 'e2-sup-3', name: 'World Learning', logo: '/assets/archive/partners/l4.webp' },
      { id: 'e2-sup-4', name: 'U.S. Department of State', logo: '/assets/archive/partners/USDS-3.webp' }
    ],
    partners: [
      { id: 'e2-p1', name: 'Brahmins Foods', role: 'Title Sponsor', logo: '/assets/archive/partners/bragmins-2.webp' },
      { id: 'e2-p2', name: 'Haeal', role: 'Co-Sponsor', logo: '/assets/archive/partners/hael.webp' },
      { id: 'e2-p3', name: 'TiE Kerala', logo: '/assets/archive/partners/TiEKerala-2.webp' },
      { id: 'e2-p4', name: 'Channeliam.com', logo: '/assets/archive/partners/cim-2.webp' },
      { id: 'e2-p5', name: 'World Learning', logo: '/assets/archive/partners/WorldLearning-2.webp' },
      { id: 'e2-p6', name: 'The Gender Park', logo: '/assets/archive/partners/thegenderpark.webp' },
      { id: 'e2-p7', name: 'Kerala Startup Mission', logo: '/assets/archive/partners/ksm.webp' },
      { id: 'e2-p8', name: 'U.S. Consulate General', logo: '/assets/archive/partners/USN.webp' },
      { id: 'e2-p9', name: 'U.S. Department of State', logo: '/assets/archive/partners/USDS-2.webp' }
    ]
  },
  {
    slug: 'she-power-3-0',
    editionNumber: '03',
    year: '2022',
    title: 'She Power 3.0',
    subtitle: 'Evolution of Women Post-Pandemic',
    archiveCardTagline: 'Collaborative Momentum · Post-Pandemic Leadership',
    theme: 'She Speaks Power · Evolution of Women Post-Pandemic',
    dates: '27 May 2022',
    venue: 'Integrated Startup Complex, Kinfra Hitech Park, Kochi',
    shortDescription:
      'Hosted at Kochi’s Integrated Startup Complex during Kerala Innovation Week, uniting 10 speakers for live talks, cybersecurity insights, and panel discussions.',
    heroImage: '/assets/archive/gallery/shepower-3-stage-2.webp',
    heroImageAlt: 'Ambika Pillai speaking on Women and Leadership at She Power 3.0 in Kochi',
    cardImage: '/assets/archive/gallery/shepower-3-stage-1.webp',
    storyTitle: 'Resilience, Leadership & She Speaks Power in Kochi',
    storyParagraphs: [
      'Hosted on 27 May 2022 at the Integrated Startup Complex, Kinfra Hitech Park in Kochi—held in conjunction with Kerala Innovation Week and Kerala Startup Mission—She Power 3.0 convened speakers, industry experts, and founders for a full day of live talks, knowledge sessions, experience sharing, and panel discussions.',
      'Under the banner “She Speaks Power: Evolution of Women Post-Pandemic”, sessions explored women’s empowerment, pathways into cybersecurity, leading in turbulent times, and becoming a resonant leader.',
      'The summit celebrated the strength and resilience of women navigating a rapidly changing post-pandemic economy, delivering practical peer networks and candid stories from corporate technology leaders, academics, designers, and founders.'
    ],
    storyImage: '/assets/archive/gallery/shepower-3-stage-3.webp',
    storyImageCaption: 'She Speaks Power panel discussion at Integrated Startup Complex, Kochi featuring Anju Bisht, Lakshmi Menon, and Nisha Krishnan.',
    highlights: [
      { value: '10', label: 'Verified Speakers', note: 'Extracted from She Speaks Power poster' },
      { value: '1', label: 'Summit Day', note: '27 May 2022 · Kochi' },
      { value: '4', label: 'Core Themes', note: 'Leadership, Cyber & Resilience' },
      { value: '4', label: 'Live Stage Photos', note: 'Documented in Kochi' },
      { value: '3', label: 'Unique Videos', note: 'English & Malayalam coverage' },
      { value: '9', label: 'Partner Organisations', note: 'Ecosystem & sponsors' }
    ],
    speakerCount: 10,
    speakerSectionNote:
      'All 10 speaker profiles verified from the official She Power 3.0 “She Speaks Power” roster and corroborated with live summit stage photographs.',
    speakerGroups: [
      {
        id: 'e3-keynotes',
        sessionTitle: 'Keynote Talks & Leadership Sessions',
        scheduleLabel: '27 May 2022 · Integrated Startup Complex, Kochi',
        speakers: [
          {
            id: 'e3-sujata-madhav',
            name: 'Sujata Madhav Chandran',
            designation: 'Head – Competency Development, Co-Innovation & Partner Ecosystem',
            organization: 'TCS Analytics & Insights',
            portrait: '/assets/archive/speakers-3-0/sujata-madhav-chandran.webp',
            sessionTitle: 'Keynote Address (Stage Verified)'
          },
          {
            id: 'e3-ambika-pillai',
            name: 'Ambika Pillai',
            designation: 'Celebrity Stylist',
            organization: 'Ambika Pillai Salon & Academy',
            portrait: '/assets/archive/speakers-3-0/ambika-pillai.webp',
            sessionTitle: 'Women and Leadership'
          },
          {
            id: 'e3-jyothi-ramaswamy',
            name: 'Jyothi Ramaswamy',
            designation: 'Lead, Cyber Security Services',
            organization: 'TCS',
            portrait: '/assets/archive/speakers-3-0/jyothi-ramaswamy.webp',
            sessionTitle: 'Pathways into Cybersecurity'
          },
          {
            id: 'e3-payeli-ghosh',
            name: 'Payeli Ghosh',
            designation: 'Co-Founder',
            organization: 'Jiffy.ai',
            portrait: '/assets/archive/speakers-3-0/payeli-ghosh.webp',
            sessionTitle: 'Business Models & Post-Pandemic Growth'
          },
          {
            id: 'e3-amrita-george',
            name: 'Amrita George',
            designation: 'Assistant Professor',
            organization: 'Marquette University',
            portrait: '/assets/archive/speakers-3-0/amrita-george.webp',
            sessionTitle: 'Featured Speaker'
          },
          {
            id: 'e3-geetha-saleesh',
            name: 'Geetha Saleesh',
            designation: 'Founder',
            organization: 'Curcumeal',
            portrait: '/assets/archive/speakers-3-0/geetha-saleesh.webp',
            sessionTitle: 'Founder Journey'
          },
          {
            id: 'e3-p-sumi',
            name: 'P. Sumi',
            designation: 'Manager',
            organization: 'Kerala Startup Mission',
            portrait: '/assets/archive/speakers-3-0/p-sumi.webp',
            sessionTitle: 'Ecosystem Address'
          }
        ]
      },
      {
        id: 'e3-panel',
        sessionTitle: 'Panel Discussion: She Speaks Power',
        scheduleLabel: '27 May 2022 · Live Stage Panel, Kochi',
        speakers: [
          {
            id: 'e3-anju-bisht',
            name: 'Anju Bisht',
            designation: 'Social Entrepreneur, Co-Director – Amrita SeRVe & MD',
            organization: 'Saukhyam Reusable Pads',
            portrait: '/assets/archive/speakers-3-0/anju-bisht.webp',
            sessionTitle: 'She Speaks Power Panel'
          },
          {
            id: 'e3-lakshmi-menon',
            name: 'Lakshmi Menon',
            designation: 'Designer & Social Entrepreneur',
            organization: 'Toiless Project',
            portrait: '/assets/archive/speakers-3-0/lakshmi-menon.webp',
            sessionTitle: 'She Speaks Power Panel'
          },
          {
            id: 'e3-nisha-krishnan',
            name: 'Nisha Krishnan',
            designation: 'Founder & CEO',
            organization: 'Channeliam.com',
            portrait: '/assets/archive/speakers-3-0/nisha-krishnan.webp',
            sessionTitle: 'She Speaks Power Panel'
          }
        ]
      }
    ],
    activitiesHeading: 'Summit Discussions & Thematic Pillars',
    activities: [
      {
        id: 'e3-act-1',
        number: '01',
        title: 'Women and Leadership',
        timeOrFormat: 'Stage Address · Ambika Pillai',
        description:
          'Candid reflections on building personal resilience, creative confidence, and enduring leadership across public and entrepreneurial careers.'
      },
      {
        id: 'e3-act-2',
        number: '02',
        title: 'Pathways into Cybersecurity',
        timeOrFormat: 'Knowledge Session · Jyothi Ramaswamy',
        description:
          'Exploring technical careers, leadership opportunities, and skill pathways for women entering enterprise cybersecurity.'
      },
      {
        id: 'e3-act-3',
        number: '03',
        title: 'Leading in Turbulent Times & Resonant Leadership',
        timeOrFormat: 'Executive Talks · Sujata Madhav Chandran & Payeli Ghosh',
        description:
          'Frameworks on navigating post-pandemic uncertainty, scaling AI-era business models, and practising resonant leadership.'
      },
      {
        id: 'e3-act-4',
        number: '04',
        title: 'She Speaks Power: Social Enterprise Panel',
        timeOrFormat: 'Panel Discussion · Anju Bisht, Lakshmi Menon & Nisha Krishnan',
        description:
          'Experience-sharing dialogue spotlighting grassroots social innovation, sustainable livelihoods, and women-led impact ventures.'
      }
    ],
    photos: [
      {
        id: 'e3-photo-1',
        src: '/assets/archive/gallery/shepower-3-stage-2.webp',
        alt: 'Ambika Pillai delivering Women and Leadership session at She Power 3.0',
        caption: 'Fig. 01 — Celebrity stylist Ambika Pillai addressing delegates on “Women and Leadership” at Integrated Startup Complex, Kochi.',
        aspect: 'wide'
      },
      {
        id: 'e3-photo-2',
        src: '/assets/archive/gallery/shepower-3-stage-3.webp',
        alt: 'She Speaks Power panel with Anju Bisht, Lakshmi Menon, and Nisha Krishnan',
        caption: 'Fig. 02 — Anju Bisht (Saukhyam), Lakshmi Menon (Toiless Project), and Nisha Krishnan (Channeliam.com) on the She Speaks Power panel.',
        aspect: 'landscape'
      },
      {
        id: 'e3-photo-3',
        src: '/assets/archive/gallery/shepower-3-stage-1.webp',
        alt: 'Sujata Madhav Chandran speaking at the She Power 3.0 podium',
        caption: 'Fig. 03 — Sujata Madhav Chandran (TCS Analytics & Insights) addressing the She Power 3.0 summit audience.',
        aspect: 'landscape'
      },
      {
        id: 'e3-photo-4',
        src: '/assets/archive/gallery/shepower-3-stage-4.webp',
        alt: 'Payeli Ghosh presenting business models at She Power 3.0',
        caption: 'Fig. 04 — Payeli Ghosh (Co-Founder, Jiffy.ai) presenting on business model building during She Power 3.0.',
        aspect: 'landscape'
      },
      {
        id: 'e3-photo-5',
        src: '/assets/archive/editions/edition-3-cover.webp',
        alt: 'She Power 3.0 promotional campaign visual',
        caption: 'Fig. 05 — Official “Unleash Your Inner Dynamo” She Power 3.0 campaign artwork.',
        aspect: 'wide'
      }
    ],
    videos: [
      {
        id: 'e3-vid-1',
        youtubeId: 'lRsgfTPmzjU',
        url: 'https://youtu.be/lRsgfTPmzjU',
        title: 'She Power 3.0 Discusses the Possibilities for Women After the Covid-19 Pandemic',
        channel: 'Channel IAM – English',
        thumbnail: '/assets/archive/videos/lRsgfTPmzjU.jpg'
      },
      {
        id: 'e3-vid-2',
        youtubeId: 'JQ1QEM-8uIc',
        url: 'https://youtu.be/JQ1QEM-8uIc',
        title: 'SHEPOWER 3.0 Preview: Evolution of Women Post-Pandemic (Malayalam)',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/JQ1QEM-8uIc.jpg'
      },
      {
        id: 'e3-vid-3',
        youtubeId: 'X583HJrvq0g',
        url: 'https://youtu.be/X583HJrvq0g',
        title: 'Moving Forward Through Any Crisis | SHE POWER @ Kochi | Kerala Innovation Week | KSUM',
        channel: 'Channel I’M',
        thumbnail: '/assets/archive/videos/X583HJrvq0g.jpg'
      }
    ],
    videoSectionNote:
      'All 3 unique verified YouTube videos from She Power 3.0 (lRsgfTPmzjU appeared twice on the original page).',
    partners: [
      { id: 'e3-p1', name: 'Brahmins Foods', logo: '/assets/archive/partners/bragmins-2.webp' },
      { id: 'e3-p2', name: 'Haeal', role: 'Co-Sponsor', logo: '/assets/archive/partners/hael.webp' },
      { id: 'e3-p3', name: 'TiE Kerala', logo: '/assets/archive/partners/TiEKerala-2.webp' },
      { id: 'e3-p4', name: 'Channeliam.com', role: 'Initiated By', logo: '/assets/archive/partners/cim-2.webp' },
      { id: 'e3-p5', name: 'World Learning', logo: '/assets/archive/partners/WorldLearning-2.webp' },
      { id: 'e3-p6', name: 'The Gender Park', logo: '/assets/archive/partners/thegenderpark.webp' },
      { id: 'e3-p7', name: 'Kerala Startup Mission', logo: '/assets/archive/partners/ksm.webp' },
      { id: 'e3-p8', name: 'U.S. Consulate General', logo: '/assets/archive/partners/USN.webp' },
      { id: 'e3-p9', name: 'U.S. Department of State', logo: '/assets/archive/partners/USDS-2.webp' }
    ]
  },
  {
    slug: 'she-power-2025',
    editionNumber: '04',
    year: '2025',
    title: 'She Power 2025',
    subtitle: 'Inspire, Empower & Connect',
    archiveCardTagline: 'Inspire, Empower & Connect · One-Day Flagship Summit',
    theme: 'Upgrade Your Money, AI, Cyber Safety & Wellbeing in a Day',
    dates: '18 December 2025 (8:00 AM – 5:00 PM+)',
    venue: 'The Renai Cochin, Kochi, Kerala',
    shortDescription:
      'A focused one-day summit at The Renai Cochin delivering plug-and-play skills across Money Management, AI for Work, Cyber Safety, Body & Wellbeing, and 10 Business Ideas.',
    heroImage: '/assets/archive/editions/edition-4-cover.jpg',
    heroImageAlt: 'She Power 2025 Inspire Empower & Connect summit poster featuring key takeaways and partners',
    cardImage: '/assets/archive/editions/edition-4-cover.jpg',
    storyTitle: 'From Talk to Action: Five Practical Pillars in One Day',
    storyParagraphs: [
      'Begun in 2019 with support from the U.S. Department of State, She Power returned on 18 December 2025 at The Renai Cochin, Kochi as a high-density, single-day leadership and practical skills summit designed so attendees could apply what they learned the very next morning.',
      'Hosted by Channeliam.com alongside Title/Co-Sponsors Oxygen The Digital Expert and Naturals Salon, the summit brought together Kerala’s Finance Minister, banking executives, cybersecurity investigators, healthcare directors, AI founders, and journalists.',
      'Structured across 15 chronological agenda blocks from 8:00 AM networking through the 5:00 PM Award Function, the curriculum tackled five urgent pillars: Money & Savings, AI for Work, Online Safety, Body & Health, and 10 Small Business Ideas.'
    ],
    storyImage: '/assets/archive/gallery/shepower-2025-podium.webp',
    storyImageCaption: 'Nisha Krishnan addressing delegates at the She Power 2025 summit stage at The Renai Cochin, Kochi (18 December 2025).',
    highlights: [
      { value: '21', label: 'Verified Speakers', note: '19 agenda + 2 roster/media archive' },
      { value: '15', label: 'Agenda Blocks', note: '8:00 AM – 5:00 PM+ schedule' },
      { value: '5', label: 'Core Skill Pillars', note: 'Money, AI, Cyber, Health & Business' },
      { value: '16', label: 'Partner Organisations', note: 'Sponsors & ecosystem partners' },
      { value: '1', label: 'Full Summit Day', note: '18 Dec 2025 · The Renai Cochin' }
    ],
    speakerCount: 21,
    speakerSectionNote:
      '19 speakers are mapped directly to the published 18 December 2025 Program Agenda; Anoop Ambika (CEO, KSUM) is named in the summit speaker introduction, and Sandra Thomas appears in the official Dec 2025 speaker portrait archive (agenda slot unconfirmed).',
    speakerGroups: [
      {
        id: 'e4-g1',
        sessionTitle: 'Inaugural, Policy & Scaling Entrepreneurship',
        scheduleLabel: '10:00 AM – 11:40 AM · Main Stage Addresses',
        speakers: [
          {
            id: 'e4-balagopal',
            name: 'Shri K. N. Balagopal',
            designation: 'Hon. Minister for Finance',
            organization: 'Government of Kerala',
            portrait: '/assets/archive/speakers-2025/kn-balagopal.webp',
            sessionTitle: 'Inaugural Keynote: Women’s Financial Independence & Self-Reliance (10:45 AM)'
          },
          {
            id: 'e4-anoop-ambika',
            name: 'Anoop Ambika',
            designation: 'Chief Executive Officer',
            organization: 'Kerala Startup Mission',
            portrait: '/assets/archive/speakers-2025/anoop-ambika.webp',
            sessionTitle: 'Featured Speaker (Named in Official Summit Roster)',
            verificationNote: 'Featured in official speaker roster; time slot omitted in published table'
          },
          {
            id: 'e4-nisha-krishnan',
            name: 'Nisha Krishnan',
            designation: 'Founder & CEO',
            organization: 'Channeliam.com',
            portrait: '/assets/archive/speakers-2025/nisha-krishnan.webp',
            sessionTitle: 'Welcome Address: The Unfolding Narrative (10:25 AM)'
          },
          {
            id: 'e4-ck-kumaravel',
            name: 'C. K. Kumaravel',
            designation: 'Co-founder & CMD',
            organization: 'Naturals Salon',
            portrait: '/assets/archive/speakers-2025/ck-kumaravel.webp',
            sessionTitle: 'Inspirational Address: Building a Women-Led Beauty Empire at Scale (10:00 AM)'
          },
          {
            id: 'e4-vivek-govind',
            name: 'Vivek Krishna Govind',
            designation: 'Senior Partner',
            organization: 'M/s Varma & Varma Chartered Accountants',
            portrait: '/assets/archive/speakers-2025/vivek-krishna-govind.webp',
            sessionTitle: 'Special Address: How Digital Retail Empowered the Modern Woman (11:15 AM)'
          },
          {
            id: 'e4-shijo-thomas',
            name: 'Shijo K. Thomas',
            designation: 'Founder & CEO',
            organization: 'Oxygen The Digital Expert',
            portrait: '/assets/archive/speakers-2025/shijo-k-thomas.webp',
            sessionTitle: 'Special Address: Beyond the Idea & Rules of Scaling (11:30 AM)'
          }
        ]
      },
      {
        id: 'e4-g2',
        sessionTitle: 'Money Management, Wealth & Financial Wellness',
        scheduleLabel: '12:00 PM – 1:10 PM & 4:35 PM – 5:00 PM',
        speakers: [
          {
            id: 'e4-alex-babu',
            name: 'Alex K. Babu',
            designation: 'Founder, Chairman & MD',
            organization: 'Hedge Equities Ltd',
            portrait: '/assets/archive/speakers-2025/alex-k-babu.webp',
            sessionTitle: 'Keynote Address: Own Your Money, Own Your Life (12:00 PM)'
          },
          {
            id: 'e4-kiran-riyaz',
            name: 'Kiran Riyaz',
            designation: 'Senior VP – Wealth Management Services',
            organization: 'Hedge Group of Companies',
            portrait: '/assets/archive/speakers-2025/kiran-riyaz.webp',
            sessionTitle: 'Session 2: Financial Health Check-up (12:10 PM)'
          },
          {
            id: 'e4-baishakhi-banerjee',
            name: 'Baishakhi Banerjee',
            designation: 'Executive VP & Regional Head – Branch Banking',
            organization: 'Axis Bank',
            portrait: '/assets/archive/speakers-2025/baishakhi-banerjee.webp',
            sessionTitle: 'Session 3 Fireside Chat: Strategic Money Management (12:40 PM)'
          },
          {
            id: 'e4-saandeep-agarwal',
            name: 'Saandeep Agarwal',
            designation: 'Senior VP – Commercial Banking Group',
            organization: 'Axis Bank',
            portrait: '/assets/archive/speakers-2025/saandeep-agarwal.webp',
            sessionTitle: 'Session 3 Fireside Chat: Strategic Money Management (12:40 PM)'
          },
          {
            id: 'e4-sreevidhya-pai',
            name: 'CA Sreevidhya V Pai',
            designation: 'Principal Consultant – Finance & Accounts',
            organization: 'Bequip Advisory LLP',
            portrait: '/assets/archive/speakers-2025/sreevidhya-v-pai.webp',
            sessionTitle: 'Session 8: From Revenue to Reality (4:35 PM)'
          }
        ]
      },
      {
        id: 'e4-g3',
        sessionTitle: 'Cyber Safety, Digital Defense & AI Productivity',
        scheduleLabel: '1:50 PM – 3:35 PM · Sessions 4, 5 & 6',
        speakers: [
          {
            id: 'e4-dhanya-menon',
            name: 'Dr. Pattathil Dhanya Menon',
            designation: 'Director & Cyber Crime Investigator',
            organization: 'AVZ Cyber Security Solutions LLC',
            portrait: '/assets/archive/speakers-2025/dhanya-menon.webp',
            sessionTitle: 'Session 4: Digital Defense Against Cyber Fraud (1:50 PM)'
          },
          {
            id: 'e4-jayakumar',
            name: 'Jayakumar Mohanachandran',
            designation: 'Chief Executive Officer',
            organization: 'F9 Infotech',
            portrait: '/assets/archive/speakers-2025/jayakumar-mohanachandran.webp',
            sessionTitle: 'Session 5: Practical Cyber Safety & Risk Mitigation (2:25 PM)'
          },
          {
            id: 'e4-rajesh-vikraman',
            name: 'Rajesh Vikraman',
            designation: 'Chief Information Security Officer',
            organization: 'F9 Infotech',
            portrait: '/assets/archive/speakers-2025/rajesh-vikraman.webp',
            sessionTitle: 'Session 5: Practical Cyber Safety & Risk Mitigation (2:25 PM)'
          },
          {
            id: 'e4-deepu-xavier',
            name: 'Deepu Xavier',
            designation: 'Co-Founder & AI Expert',
            organization: 'Zappyhire',
            portrait: '/assets/archive/speakers-2025/deepu-xavier.webp',
            sessionTitle: 'Session 6: Future-Ready Productivity – AI Tools for Growth (3:05 PM)'
          }
        ]
      },
      {
        id: 'e4-g4',
        sessionTitle: 'Holistic Wellness, Fireside Voices & Startup Ideas',
        scheduleLabel: '9:30 AM – 10:00 AM & 3:35 PM – 4:35 PM',
        speakers: [
          {
            id: 'e4-parveen-hafeez',
            name: 'Parveen Hafeez',
            designation: 'Managing Director',
            organization: 'Sunrise Group of Hospitals',
            portrait: '/assets/archive/speakers-2025/parveen-hafeez.webp',
            sessionTitle: 'Session 1: Body, Mind & Boundaries (9:30 AM)'
          },
          {
            id: 'e4-ranjini-raghavan',
            name: 'Dr. Ranjini Raghavan',
            designation: 'Medical Director',
            organization: 'Sunrise Hospital',
            portrait: '/assets/archive/speakers-2025/ranjini-raghavan.webp',
            sessionTitle: 'Session 1: Body, Mind & Boundaries (9:30 AM)'
          },
          {
            id: 'e4-lakshmi-padma',
            name: 'Lakshmi Padma',
            designation: 'Associate Editor & Journalist',
            organization: 'News Malayalam 24x7',
            portrait: '/assets/archive/speakers-2025/lakshmi-padma.webp',
            sessionTitle: 'Fireside Chat: Strong Stories, Stronger Women (3:35 PM)'
          },
          {
            id: 'e4-abhaya-hiranmayi',
            name: 'Abhaya Hiranmayi',
            designation: 'Playback Singer',
            organization: 'Music & Performing Arts',
            portrait: '/assets/archive/speakers-2025/abhaya-hiranmayi.webp',
            sessionTitle: 'Fireside Chat: Strong Stories, Stronger Women (3:35 PM)'
          },
          {
            id: 'e4-blaise-noronha',
            name: 'Blaise Noronha',
            designation: 'Founder & CEO',
            organization: 'Mercato Minds P Ltd',
            portrait: '/assets/archive/speakers-2025/blaise-noronha.webp',
            sessionTitle: 'Session 7: Confident Start-Ups – Future-Proof Business Ideas (4:05 PM)'
          },
          {
            id: 'e4-sandra-thomas',
            name: 'Sandra Thomas',
            designation: 'Film Producer & Actress',
            organization: 'Indian Cinema',
            portrait: '/assets/archive/speakers-2025/sandra-thomas.webp',
            sessionTitle: 'Official Dec 2025 Speaker Portrait Archive',
            verificationNote: 'Verified portrait in 2025/12 media archive; session slot not listed in published agenda table'
          }
        ]
      }
    ],
    activitiesHeading: 'Full-Day Program Agenda (18 December 2025)',
    activities: [
      {
        id: 'e4-ag-1',
        number: '01',
        title: 'Registration, Networking & Intro Opening',
        timeOrFormat: '8:00 AM – 9:30 AM',
        phase: 'morning',
        description:
          'Welcome kit, networking refreshments, and opening framing: “Because every woman in this room is running a race, building a legacy, and navigating a digital world that demands constant vigilance.”'
      },
      {
        id: 'e4-ag-2',
        number: '02',
        title: 'Session 1: Body, Mind & Boundaries',
        timeOrFormat: '9:30 AM – 10:00 AM',
        phase: 'morning',
        speakersLabel: 'Parveen Hafeez & Dr. Ranjini Raghavan',
        description:
          'Holistic wellness for high-powered women covering body hygiene, maintaining strong boundaries, and recognising warning signs on social media.'
      },
      {
        id: 'e4-ag-3',
        number: '03',
        title: 'Inspirational, Welcome & Inaugural Addresses',
        timeOrFormat: '10:00 AM – 11:40 AM',
        phase: 'morning',
        speakersLabel: 'C. K. Kumaravel, Nisha Krishnan, Shri K. N. Balagopal, Vivek Krishna Govind & Shijo K. Thomas',
        description:
          'Lamp lighting and leadership keynotes spanning scaling women-led brands, financial independence, digital retail empowerment, and mentorship.'
      },
      {
        id: 'e4-ag-4',
        number: '04',
        title: 'Money Keynotes & Sessions 2–3: Wealth & Banking',
        timeOrFormat: '12:00 PM – 1:10 PM',
        phase: 'morning',
        speakersLabel: 'Alex K. Babu, Kiran Riyaz, Baishakhi Banerjee & Saandeep Agarwal',
        description:
          '“Own Your Money, Own Your Life” keynote followed by Financial Health Check-up, systematic small investments, and Strategic Money Management fireside chat.'
      },
      {
        id: 'e4-ag-5',
        number: '05',
        title: 'Sessions 4 & 5: Digital Defense & Practical Cyber Safety',
        timeOrFormat: '1:50 PM – 3:05 PM',
        phase: 'afternoon',
        speakersLabel: 'Dr. Pattathil Dhanya Menon, Jayakumar Mohanachandran & Rajesh Vikraman',
        description:
          'Spotting fake links and scams, safeguarding against cyber fraud and data theft, locking down privacy settings, and protecting personal accounts.'
      },
      {
        id: 'e4-ag-6',
        number: '06',
        title: 'Session 6: Future-Ready Productivity (AI Tools)',
        timeOrFormat: '3:05 PM – 3:35 PM',
        phase: 'afternoon',
        speakersLabel: 'Deepu Xavier',
        description:
          'One-click AI workflows to summarise, translate, design, invoice, and transform voice notes to proposals, PDFs to slides, and data to business insights.'
      },
      {
        id: 'e4-ag-7',
        number: '07',
        title: 'Fireside Chat & Sessions 7–8: Startups, Stories & Wealth Mapping',
        timeOrFormat: '3:35 PM – 5:00 PM+',
        phase: 'closing',
        speakersLabel: 'Lakshmi Padma, Abhaya Hiranmayi, Blaise Noronha & CA Sreevidhya V Pai',
        description:
          '“Strong Stories, Stronger Women” fireside chat, 10 low-investment scalable startup ideas, smart money revenue mapping, and the 5:00 PM Award Function.'
      }
    ],
    photos: [
      {
        id: 'e4-photo-1',
        src: '/assets/archive/editions/edition-4-cover.jpg',
        alt: 'She Power 2025 official summit key takeaways and partners poster',
        caption: 'Fig. 01 — Official She Power 2025 summit programme visual (“Upgrade Your Life in a Day”, 18 December 2025, The Renai Cochin).',
        aspect: 'wide'
      },
      {
        id: 'e4-photo-2',
        src: '/assets/archive/gallery/shepower-2025-podium.webp',
        alt: 'Nisha Krishnan at the She Power 2025 summit podium',
        caption: 'Fig. 02 — Nisha Krishnan speaking from the She Power 2025 podium at The Renai Cochin, Kochi on 18 December 2025.',
        aspect: 'portrait'
      },
      {
        id: 'e4-photo-3',
        src: '/assets/archive/editions/about-banner.webp',
        alt: 'She Power platform editorial banner',
        caption: 'Fig. 03 — Channeliam She Power editorial feature banner supporting the 2025 flagship summit.',
        aspect: 'landscape'
      }
    ],
    videos: [
      {
        id: 'e4-vid-1',
        youtubeId: 'jSPEYfScDVc',
        url: 'https://youtu.be/jSPEYfScDVc',
        title: 'SHE POWER 2025 – Official Summit Highlight Film',
        channel: 'i’m your media',
        thumbnail: '/assets/archive/videos/jSPEYfScDVc.jpg',
        contextNote: 'Featured She Power 2025 summit showcase video.'
      },
      {
        id: 'e4-vid-2',
        youtubeId: 'yHCTkg2dWdo',
        url: 'https://youtu.be/yHCTkg2dWdo',
        title: 'Judith Ravin, Consul General, U.S. Consulate General Chennai on She Power',
        channel: 'i’m your media',
        thumbnail: '/assets/archive/videos/yHCTkg2dWdo.jpg',
        contextNote: 'Special U.S. Department of State founder-era endorsement featured on the 2025 page.'
      }
    ],
    videoSectionNote:
      'Primary 2025 showcase & U.S. Department of State endorsement videos. (The live 2025 page also re-embedded 3 flashback reels from She Power 3.0.)',
    achievementsSectionTitle: 'Summit Outcomes & Program Deliverables',
    achievementsSummary:
      'She Power 2025 concluded with a 5:00 PM Award Function and a published post-summit report distilling actionable playbooks across five core pillars.',
    achievements: [
      {
        id: 'e4-out-1',
        rank: 'Pillar 01',
        recipient: 'Money & Savings + Smart Wealth Mapping',
        detail: 'Monthly budgeting, systematic SIP initiation, and revenue-to-wealth tracking guided by Hedge Equities, Axis Bank, and Bequip Advisory.'
      },
      {
        id: 'e4-out-2',
        rank: 'Pillar 02',
        recipient: 'AI for Work & Practical Cyber Safety',
        detail: 'Hands-on AI productivity workflows alongside fraud defense, device privacy hardening, and 2FA literacy.'
      },
      {
        id: 'e4-out-3',
        rank: 'Pillar 03',
        recipient: '10 Small Business Ideas & 30-Day Launch Checklist',
        detail: 'Low-investment, market-tested venture playbooks with starter pricing and simple operational tools.'
      },
      {
        id: 'e4-out-4',
        rank: 'Closing Milestone',
        recipient: '5:00 PM Award Function & Summit Report',
        detail: 'Summit honours presented at 5:00 PM at The Renai Cochin, followed by the published She Power 2025 Highlights Report.'
      }
    ],
    partners: [
      { id: 'e4-p1', name: 'Oxygen The Digital Expert', role: 'Co-Sponsor', logo: '/assets/archive/partners/OXYGEN-DIGITAL.webp' },
      { id: 'e4-p2', name: 'Naturals Salon', role: 'Co-Sponsor', logo: '/assets/archive/partners/naturals-1.webp' },
      { id: 'e4-p3', name: 'Hedge Equities', role: 'Investment Partner', logo: '/assets/archive/partners/Hedge.webp' },
      { id: 'e4-p4', name: 'Kerala Vision Broadband', role: 'Connectivity Partner', logo: '/assets/archive/partners/Kerala-Vision-Broad-Band.webp' },
      { id: 'e4-p5', name: 'KSIDC', role: 'Ecosystem Partner', logo: '/assets/archive/partners/KSIDC.webp' },
      { id: 'e4-p6', name: 'Kerala Startup Mission', role: 'Ecosystem Partner', logo: '/assets/archive/partners/Kerala-Startup-Mission.webp' },
      { id: 'e4-p7', name: 'TiE Kerala', role: 'Ecosystem Partner', logo: '/assets/archive/partners/TiE-Kerala.webp' },
      { id: 'e4-p8', name: 'Axis Bank', role: 'Banking Partner', logo: '/assets/archive/partners/AXIS-Bank.webp' },
      { id: 'e4-p9', name: 'F9 Infotech', role: 'Cybersecurity Partner', logo: '/assets/archive/partners/F9-infotech.webp' },
      { id: 'e4-p10', name: 'Ajmi', role: 'Partner', logo: '/assets/archive/partners/Ajmi.webp' },
      { id: 'e4-p11', name: 'Usha', role: 'Partner', logo: '/assets/archive/partners/Usha.webp' },
      { id: 'e4-p12', name: 'Haeal Life', role: 'Partner', logo: '/assets/archive/partners/HaealLife.webp' },
      { id: 'e4-p13', name: 'Ceecee Bake House', role: 'Partner', logo: '/assets/archive/partners/Ceecee.webp' },
      { id: 'e4-p14', name: 'Mercato Minds Pvt. Ltd.', role: 'Partner', logo: '/assets/archive/partners/Mercato-Minds.webp' },
      { id: 'e4-p15', name: 'Channeliam.com', role: 'Hosted By', logo: '/assets/archive/partners/ChannelIam-partner-logo.webp' },
      { id: 'e4-p16', name: 'Kappo', role: 'Partner', logo: '/assets/archive/partners/kappo.webp' }
    ]
  }
];

export const SHE_POWER_2025_PILLARS = [
  {
    number: '01',
    title: 'Money & Savings',
    summary: 'Plan monthly income, pay yourself first, initiate simple SIPs, and build a safety cushion.'
  },
  {
    number: '02',
    title: 'AI for Work',
    summary: 'Summarise, translate, design, invoice, and turn voice notes and PDFs into insights.'
  },
  {
    number: '03',
    title: 'Online Safety',
    summary: 'Spot fake links and scam calls, audit hidden cameras, lock galleries, and tighten privacy.'
  },
  {
    number: '04',
    title: 'Body & Health',
    summary: 'Doctor-led clarity on periods, hygiene, relationships, and women-only Q&A guidance.'
  },
  {
    number: '05',
    title: '10 Business Ideas',
    summary: 'Budget-friendly venture models with market intelligence, starter pricing, and a 30-day launch checklist.'
  }
];

