// src/data/caseStudies.ts
export interface CaseStudy {
  id: string;
  industry: string;
  client: string;
  clientRole: string;
  title: string;
  description: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  quote: string;
  challenge: {
    headline: string;
    paragraphs: string[];
    beforeSteps: { num: string; text: string }[];
    beforeTags: string[];
  };
  solution: {
    headline: string;
    paragraph: string;
    steps: { num: string; title: string; desc: string }[];
    paragraphs: string[];
  };
  results: {
    headline: string;
    paragraph: string;
    beforeAfter: {
      before: string[];
      after: string[];
    };
    bigNumbers: { value: string; label: string }[];
  };
  conclusion: {
    headline: string;
    paragraphs: string[];
  };
  quotes: {
    text: string;
    author: string;
    role: string;
  }[];
  images?: {
    comparison?: string;
    flow?: string;
    dashboard?: string;
    chat?: string;
    gallery?: string[];
  };
}

export const caseStudiesData: CaseStudy[] = [
  {
    id: 'chughtai-lab',
    industry: 'Healthcare',
    client: 'Chughtai Lab',
    clientRole: 'Omer Chughtai, Director of Operations',
    title: 'From manual dispatch chaos to an AI-driven logistics engine.',
    description: 'We built an end-to-end agentic system that ingests lab orders, auto-assigns field riders by location and workload, and tracks every sample from pickup to lab in real time.',
    metrics: [
      { label: 'Orders', value: '3x' },
      { label: 'Time Saved', value: '40 hrs/wk' },
      { label: 'Team', value: 'Same' },
    ],
    tags: ['Agentic AI', 'Workflow Automation', 'Healthcare'],
    quote: 'The Agentic took the time to truly understand how our operation functioned — what our constraints were, where the friction lived, and what success looked like for us. Then they shipped a system that actually solved it.',
    challenge: {
      headline: 'Fifty daily blood collections were pushing a five-manager team to its breaking point',
      paragraphs: [
        'On paper, fifty home blood sample pickups a day sounds manageable. In practice, it was a daily coordination nightmare. Chughtai Lab had fifteen riders on the road and five managers back at base trying to keep the entire machine running — and even that ratio was not enough.',
        'Every single collection required a rider to reach a patient\'s home, draw the sample, and get it back to the lab inside a tight delivery window. But here is the catch: nobody knew where the riders actually were. Assignments were made by gut feeling, not data. Some riders ended up with back-to-back jobs across the city while others sat idle. Delays piled up. Managers burned out. And the overhead of simply keeping track of who was doing what consumed more energy than the actual deliveries.',
        'The real kicker? Demand was not flat — it was climbing. But growing a manually run field operation is not as simple as hiring more riders. You need more people to manage those riders, more WhatsApp threads to coordinate them, and more opportunities for things to fall through the cracks. The team saw the writing on the wall: the current model was a ceiling, not a foundation.',
      ],
      beforeSteps: [
        { num: '01', text: 'Order Received' },
        { num: '02', text: 'Manager Notified' },
        { num: '03', text: 'WhatsApp Chain' },
        { num: '04', text: 'Manual Assignment' },
      ],
      beforeTags: ['5 managers for 15 riders', 'No real-time visibility', 'Riders over/underloaded', 'Cannot scale beyond 50/day'],
    },
    solution: {
      headline: 'We replaced the coordination burden with an intelligent logistics platform that thinks faster than any manager could',
      paragraph: 'We started by mapping the actual workflow on the ground — not the idealized version, but the messy reality. Then we built an AI-native operations platform tailored to how Chughtai Lab\'s home sampling division actually runs.',
      steps: [
        { num: '01 - Order In', title: 'Patient Books', desc: 'A home collection request hits the platform and is instantly logged — no spreadsheets, no WhatsApp forwards, no manual entry.' },
        { num: '02 - AI Assigns', title: 'Engine Matches', desc: 'The allocation engine evaluates every rider\'s live location, current workload, and availability in milliseconds, then picks the optimal match.' },
        { num: '03 - Dispatched', title: 'Rider Moves', desc: 'The assigned rider gets the job immediately on their device. No middleman. No delay. No confusion about who goes where.' },
        { num: '04 - Delivered', title: 'Lab Confirms', desc: 'The sample arrives within the required window. Every milestone is tracked and visible on the operations dashboard in real time.' },
      ],
      paragraphs: [
        'At the heart of the platform is an AI allocation engine that treats rider assignment as an optimization problem, not a guessing game. It weighs three live inputs — geographic position, current job load, and availability — and makes decisions in real time that are more balanced and efficient than any human coordinator could achieve under pressure.',
        'We layered a unified operations dashboard on top so the team could finally see the full picture. Every active order, every moving rider, every performance metric — all in one place. We also restructured the order intake flow with a smart scheduling layer that standardizes how requests are captured and time-slotted, removing the human error that creeps in with manual entry. To close the loop, we wired in a live analytics stack so management can track KPIs, spot trends, and make calls based on hard data instead of hunches.',
      ],
    },
    results: {
      headline: 'Same team. Same riders. Twenty times the output.',
      paragraph: 'The numbers spoke for themselves. Within weeks of going live, Chughtai Lab\'s home sampling division was handling twenty times its previous daily volume — without adding a single manager or rider. The difference was not headcount. It was the system running underneath the team.',
      beforeAfter: {
        before: ['5 managers required', '50 orders per day', 'Manual assignment', 'No visibility', 'Scaling impossible'],
        after: ['Same team', '1000+ orders per day', 'AI-powered allocation', '100% real-time visibility', '20X capacity'],
      },
      bigNumbers: [
        { value: '20X', label: 'increase in order handling capacity' },
        { value: '100%', label: 'real-time operational visibility' },
        { value: '0', label: 'managers added' },
      ],
    },
    conclusion: {
      headline: 'The team was never the problem. The missing system was.',
      paragraphs: [
        'Chughtai Lab had the people and the demand. What they lacked was infrastructure that could deploy both efficiently. By replacing manual coordination with an agentic logistics platform, we turned a stretched, people-dependent operation into one that scales with the platform — not the payroll.',
        'This is the pattern we see across every field operation we touch. When your capacity is tied to how many coordinators you can hire, you hit a wall. When your capacity is tied to a system, the wall disappears.',
      ],
    },
    quotes: [
      { text: 'They made sure our team got access to reliable, consistent tools that allowed us to utilise our resources effectively in a manner that suited our operations.', author: 'Omer Chughtai', role: 'Director of Operations, Chughtai Lab' },
      { text: 'Like any system, it\'s a work in progress. We continue to work on it, continue to improve it, and The Agentic has been a great partner in developing and updating it with time.', author: 'Omer Chughtai', role: 'Director of Operations, Chughtai Lab' },
      { text: 'We are very happy with our collaboration with The Agentic and we look forward to many more projects in the future.', author: 'Omer Chughtai', role: 'Director of Operations, Chughtai Lab' },
    ],
    images: {
      gallery: [
        '/images/chugh-1.png',
        '/images/chugh-2.png',
        '/images/chugh-3.png',
        '/images/chugh-4.png',
        '/images/chugh-5.png',
        '/images/chugh-6.png',
        '/images/chugh-7.png',
      ],
    },
  },
    {
    id: 'narratize',
    industry: 'SaaS & Software',
    client: 'Narratize',
    clientRole: 'Narratize Team',
    title: 'From 60-hour white papers to publication-ready drafts in minutes.',
    description: 'We built a custom generative AI platform that automates 20+ structured content types — from white papers to pitch decks — trained on editorial standards developed over two decades, so quality scales without adding writers.',
    metrics: [
      { label: 'Speed', value: '100X' },
      { label: 'Types', value: '20+' },
      { label: 'Time', value: '60→min' },
    ],
    tags: ['Content Automation', 'AI Platform', 'Editorial AI'],
    quote: 'We were not just losing time. We were losing the ability to focus on the work that actually matters. Our best people were doing work that should not have required their expertise at all.',
    challenge: {
      headline: 'Producing world-class content at a pace the market no longer had patience for.',
      paragraphs: [
        'Narratize had built its reputation on quality. Clients like NASA and the United Nations do not contract with agencies that cut corners, and Narratize had earned that trust by producing deeply structured, precisely written documents that stood apart from generic output. That same commitment to quality, however, had become a constraint. A single white paper took more than 60 hours to produce. At that pace, growth meant one thing: more people, more hours, more overhead.',
        'The pressure arrived from an unexpected direction. Generative AI tools began flooding the market with automated content at a fraction of the cost. Narratize was no longer competing only with other agencies. They were competing with platforms that could produce a first draft in seconds. The team had seen the problem coming and had tried to get ahead of it. They built a low-code prototype designed to automate parts of the workflow, but it could only handle a handful of content types, had no capacity to scale, and could not replicate the specific voice, formatting standards, or structural depth that defined Narratize\'s work.',
        'Skilled content strategists — people hired to think, not to format — were spending hours on structuring briefs, managing document templates, and handling the mechanical labor of content production. The creative and strategic work that actually drove value for clients was getting crowded out by work that should never have required their expertise at all.',
      ],
      beforeSteps: [
        { num: '01', text: 'Structure Brief Manually' },
        { num: '02', text: 'Manage Document Templates' },
        { num: '03', text: 'Write 60+ Hours Per White Paper' },
        { num: '04', text: 'Format and Review by Hand' },
      ],
      beforeTags: ['60+ hours to produce a single white paper', '3 content types on a prototype with no room to scale', 'Expert writers consumed by formatting and structure', 'Growth required more headcount, more overhead', 'Competing with AI-native platforms on speed alone'],
    },
    solution: {
      headline: 'We rebuilt Narratize\'s entire content workflow around a custom AI engine trained on their exact standards.',
      paragraph: 'The solution was not a prompt template or a wrapper around an existing tool. We built a fully custom generative AI platform designed specifically for high-volume, high-quality content teams — one that understood not just what Narratize produced, but how they produced it.',
      steps: [
        { num: '01 - Intake', title: 'Structured Intake Form', desc: 'Each content type has its own guided form capturing audience, tone, goals, and key messages — no generic prompts. Every form reflects years of editorial judgment, translated into a structured workflow the AI can act on.' },
        { num: '02 - Train', title: 'AI Trained on Editorial Standards', desc: 'The engine was built in collaboration with writers carrying 20+ years of experience, encoding their instincts into the system. Every content type was developed by pairing modern language models with editorial instinct that only comes from decades at the highest level.' },
        { num: '03 - Generate', title: 'Publication-Ready Draft', desc: 'Clients receive a fully formatted, style-aligned draft in minutes — not a rough starting point, but a deliverable-quality output. The AI generates content that reads as though it was written by someone who genuinely understands the field.' },
        { num: '04 - Deliver', title: 'Client-Direct Access', desc: 'Clients generate content directly through the platform, eliminating coordination overhead and reducing internal bottlenecks entirely. The team that used to spend hours on structure now spends that time on strategy and creative work.' },
      ],
      paragraphs: [
        'The platform now supports more than 20 structured content types, from blogs and thought leadership articles to business cases, product roadmaps, and discovery stories. Each type generates a publication-ready draft in minutes, fully aligned with Narratize\'s style, formatting standards, and client expectations.',
        'What we built did not just automate the workflow. It understood the workflow. The output did not feel like a machine approximating standards. It felt like those standards, running at a speed that was never thought possible.',
      ],
    },
    results: {
      headline: 'Narratize now delivers in minutes what used to take weeks, without sacrificing the quality that built their reputation.',
      paragraph: 'The most immediate change was speed. Documents that previously consumed 60 or more hours of skilled labor now generate in minutes. For a document type like a white paper, which demands research synthesis, structured argumentation, precise language, and careful formatting — that reduction is not incremental. It is categorical.',
      beforeAfter: {
        before: ['60+ hours to produce a single white paper', '3 content types on a prototype with no room to scale', 'Expert writers consumed by formatting and structure', 'Growth required more headcount, more overhead', 'Competing with AI-native platforms on speed alone'],
        after: ['White papers generated in under 2 minutes', '20+ content types on a single production platform', 'Strategists focused entirely on high-value creative work', 'Volume scales without adding a single writer', 'Speed and quality delivered simultaneously'],
      },
      bigNumbers: [
        { value: '100X', label: 'faster content production across 20+ document types' },
        { value: '20+', label: 'content types automated on a single custom platform' },
        { value: '60→min', label: 'white paper production time' },
      ],
    },
    conclusion: {
      headline: 'Quality at scale was never a technology problem. It was an architecture problem.',
      paragraphs: [
        'Narratize had expertise. They had process discipline, hard-won editorial standards, and a client roster that proved the quality of their work. What they were missing was a system capable of operationalizing that expertise at a pace the market now demands. The gap between what they knew and what they could deliver was not a failure of talent. It was a structural limitation that no additional headcount could solve.',
        'Many agencies facing the same pressure reach for general-purpose AI tools and find they get general-purpose results. The output is fast but inconsistent, usable but not professional. Narratize needed something different: a system built to their standard, not a system they would have to lower their standard to accommodate. When quality is encoded into the architecture, automation carries it forward instead of eroding it.',
      ],
    },
    quotes: [
      { text: 'We were not just losing time. We were losing the ability to focus on the work that actually matters. Our best people were doing work that should not have required their expertise at all.', author: 'Kara', role: 'Narratize' },
      { text: 'What was built did not just automate our workflow. It understood our workflow. The output did not feel like a machine approximating our standards. It felt like our standards, running at a speed we never thought was possible.', author: 'Kara', role: 'Narratize' },
      { text: 'We can now say yes to work we would have had to delay or decline before. That changes what this business is capable of. And the quality has not moved — if anything, it is more consistent than it was when everything was done by hand.', author: 'Kara', role: 'Narratize' },
    ],
    images: {
      gallery: [
        '/images/narratize-1.png',
        '/images/narratize-2.png',
        '/images/narratize-3.png',
      ],
    },
  },
   {
    id: 'paradigm',
    industry: 'Real Estate',
    client: 'Paradigm Construction',
    clientRole: 'Paradigm Team',
    title: 'Finding high-value projects before they ever hit the market.',
    description: 'We built a continuous AI agent that scans local sources within a 150-mile radius, understands pre-construction signals, and delivers early-stage opportunities directly to the team — with 90% relevance and zero manual research.',
    metrics: [
      { label: 'Relevance', value: '90%' },
      { label: 'Research', value: '90%' },
      { label: 'Coverage', value: '150mi' },
    ],
    tags: ['Lead Intelligence', 'AI Agent', 'Construction'],
    quote: 'We were consistently arriving too late — competing against a crowded field on opportunities we should have known about months earlier.',
    challenge: {
      headline: 'Missing early-stage opportunities before the competition even knew they existed.',
      paragraphs: [
        'Construction companies live and die by timing. Paradigm\'s team was consistently arriving too late — competing against a crowded field on opportunities they should have known about months earlier. Most platforms surface opportunities only after public bidding has opened, when competition is already at its peak and margin pressure is highest.',
        'Teams spent hours monitoring multiple websites, tracking fundraising campaigns, and re-checking the same sources repeatedly. The work was time-consuming and prone to gaps. Generic lead databases had poor niche filtering with no ability to detect early signals: capital campaigns, grants, property acquisitions, or institution-specific plans.',
        'Even when leads were identified, there was no visibility into progress. No alerts when funding milestones were reached or project phases changed. The team was flying blind after the initial discovery, missing the moments that mattered most.',
      ],
      beforeSteps: [
        { num: '01', text: 'Monitor Multiple Websites Manually' },
        { num: '02', text: 'Track Fundraising Campaigns by Hand' },
        { num: '03', text: 'Re-Check Same Sources Repeatedly' },
        { num: '04', text: 'Learn About Projects After Bidding Opens' },
      ],
      beforeTags: ['Leads found too late', 'Manual research at scale', 'Low relevance from existing tools', 'No update tracking on discovered leads'],
    },
    solution: {
      headline: 'We built an AI agent that thinks, filters, and tracks — continuously.',
      paragraph: 'The AI-driven lead discovery and intelligence system identifies early-stage opportunities, tracks them over time, and delivers only meaningful updates — directly in the team\'s existing workflow.',
      steps: [
        { num: '01 - Scan', title: 'Geo-Targeted Discovery', desc: 'The agent continuously scans local news sites and institutional websites within a 100 to 150 mile radius. Geographic relevance is enforced at the source level, not filtered after the fact.' },
        { num: '02 - Detect', title: 'LLM-Powered Opportunity Detection', desc: 'Rather than keyword matching, the AI reads and understands context. It identifies capital campaigns, grant announcements, and property acquisition plans — detecting pre-construction signals before competitors even know to look.' },
        { num: '03 - Filter', title: 'Niche-Specific Targeting', desc: 'The system targets churches, non-profits, public schools, and charter schools specifically. Irrelevant institutions are filtered out before extraction, ensuring the team only sees opportunities that match their actual market.' },
        { num: '04 - Track', title: 'Lead Intelligence Engine', desc: 'A three-layer intelligence system prevents noise: duplicate detection ensures no lead is surfaced twice, continuous re-scanning tracks changes over time, and an LLM significance layer determines whether an update is worth a notification.' },
      ],
      paragraphs: [
        'Structured lead cards arrive directly in Microsoft Teams with a consistent format: organisation, location, opportunity summary, source link. Users rate each lead with a thumbs up or down — that feedback is stored and used to improve relevance over time.',
        'The system reads and understands source content the way a researcher would — identifying opportunity signals, not just matching terms. It catches what keyword tools miss entirely. Capital campaigns and grant announcements appear months before projects reach public bidding. The agent is watching at that stage, giving Paradigm time to build relationships before competitors know a project exists.',
      ],
    },
    results: {
      headline: 'Early access. Less work. Better leads.',
      paragraph: 'Paradigm\'s team no longer spends hours on manual research, and no longer learns about projects after the window has closed. The system works continuously so the team can focus on winning work.',
      beforeAfter: {
        before: ['Leads found after public bidding opens', 'Hours of manual research across sources', 'Generic databases with poor niche filtering', 'No visibility into lead progress over time', 'Duplicate alerts and low-value notifications'],
        after: ['Early access to high-value projects', '90% reduction in manual research time', '90% lead relevance with niche targeting', 'Continuous tracking with meaningful alerts only', 'Direct delivery to Microsoft Teams workflow'],
      },
      bigNumbers: [
        { value: '90%', label: 'lead relevance with niche-specific targeting' },
        { value: '90%', label: 'reduction in manual research time' },
        { value: '150mi', label: 'geographic coverage radius' },
      ],
    },
    conclusion: {
      headline: 'From manual research to an intelligent opportunity engine.',
      paragraphs: [
        'Paradigm no longer waits for the market to tell them what is available. They find projects early, track them intelligently, and engage at the right moment. The system works continuously in the background so the team can focus on relationships, not research.',
        'The competitive advantage is not just speed. It is timing. Knowing about a project before it reaches public bidding means building relationships when the competition is not yet watching. That is what a sustainable edge in construction looks like.',
      ],
    },
    quotes: [
      { text: 'We were consistently arriving too late — competing against a crowded field on opportunities we should have known about months earlier.', author: 'Paradigm Team', role: 'Paradigm Construction' },
      { text: 'The system reads and understands source content the way a researcher would — identifying opportunity signals, not just matching terms. It catches what keyword tools miss entirely.', author: 'Paradigm Team', role: 'Paradigm Construction' },
      { text: 'We no longer spend hours on manual research, and we no longer learn about projects after the window has closed. The system works continuously so we can focus on winning work.', author: 'Paradigm Team', role: 'Paradigm Construction' },
    ],
    images: {
      gallery: [
        '/images/paradigm-1.png',
        '/images/paradigm-2.png',
        '/images/paradigm-3.png',
      ],
    },
  },
  {
    id: 'evo-systems',
    industry: 'Logistics & Supply Chain',
    client: 'EVO Systems',
    clientRole: 'EVO Systems Team',
    title: 'From 30 minutes per order to under one minute with zero manual entry.',
    description: 'We rebuilt EVO Systems\' order intake from the ground up, replacing manual data entry with an intelligent system that reads, validates, and submits purchase orders directly into Oracle NetSuite — cutting processing time by 97% and eliminating errors entirely.',
    metrics: [
      { label: 'Manual Entry', value: '100%' },
      { label: 'Speedup', value: '30x' },
      { label: 'Accuracy', value: '97%' },
    ],
    tags: ['Order Automation', 'AI Parsing', 'ERP Integration'],
    quote: 'We were not just slow. We were one bad week away from the whole thing falling apart. Every order required someone to sit down, open a file, read it, type it in, and pray they got it right. That is not a process. That is a liability.',
    challenge: {
      headline: 'A high-volume operation built on a foundation that was never designed to hold it.',
      paragraphs: [
        'EVO Systems had built deep expertise in window and door components, grown their catalog to more than 25,000 SKUs, and invested in Oracle NetSuite as the backbone of their operations. What they had not built was a way to get order data into that system without a human being doing it by hand. Three customer service representatives managed the entire intake workflow. Each morning, purchase orders arrived via email as PDF or Word attachments, each formatted differently depending on the customer, each carrying its own structure, its own part numbers, and its own quirks.',
        'A representative would open the file, read through it, cross-reference item codes, verify quantities, check shipping details, and manually key every line into NetSuite. That process took between 15 and 30 minutes per order. Across 20 to 30 orders a day, it consumed the team\'s entire capacity before noon. The problem was not effort. The team worked hard. The problem was that the process had no tolerance for growth. Every new order was another 30 minutes of human attention, which meant that scaling volume meant scaling headcount, and scaling headcount meant scaling cost.',
        'What made this harder was the variety of order types the team had to manage. Regular orders, inventory protection program orders, release plans, sales orders, and orders from quotes each carried different validation requirements and different downstream paths in NetSuite. A single missed field or transposed item number did not just cause a delay. It created a chain of corrections that slowed fulfillment, frustrated customers, and pulled the same representatives away from new incoming orders to fix old ones.',
      ],
      beforeSteps: [
        { num: '01', text: 'Open Email Attachment' },
        { num: '02', text: 'Read and Cross-Reference Item Codes' },
        { num: '03', text: 'Manually Key Every Line into NetSuite' },
        { num: '04', text: 'Fix Errors and Resubmit' },
      ],
      beforeTags: ['30 minutes per order', 'Manual data re-entry', 'High error rate', '3 reps at full capacity', 'Headcount scales with volume'],
    },
    solution: {
      headline: 'We rebuilt the order intake from the ground up, replacing manual workflow with an intelligent system that reads, validates, and submits orders without human intervention.',
      paragraph: 'The first decision was not about technology. It was about where in the process the friction actually lived. Manual data entry was the symptom. The root cause was that there was no structured layer between an email attachment and NetSuite. Every order arrived as unstructured content, and a human being was doing all the translation work in between.',
      steps: [
        { num: '01 - Detect', title: 'Inbox Monitoring', desc: 'PO arrives by email. The system detects it automatically and queues it. No rep needs to open or route it. The file is picked up the moment it lands in the inbox.' },
        { num: '02 - Extract', title: 'AI Parsing Engine', desc: 'Reads PDF, Word, or Excel. Extracts item codes, quantities, pricing, and shipping details regardless of format or layout. The engine reads meaning from structure, not from a fixed template.' },
        { num: '03 - Validate', title: 'Smart Validation', desc: 'SKUs checked against catalog. PO numbers cross-referenced. Mismatches flagged for review before anything touches NetSuite. Administrators can review, correct, and submit with confidence.' },
        { num: '04 - Submit', title: 'NetSuite Created', desc: 'Validated orders push directly into NetSuite as Sales Orders, Quotes, or Blanket Orders in under one minute. Every correction feeds back into the system so similar patterns are handled automatically next time.' },
      ],
      paragraphs: [
        'From the inbox, the order moves to the parsing engine. This engine reads the attached file, whether it arrives as a PDF, an Excel sheet, or a Word document, and extracts every relevant field: the PO number, item codes, quantities, pricing, shipping address, and any associated notes. Because EVO\'s customers each format their orders differently, the engine was built to handle variability rather than expect uniformity.',
        'Once extracted, the data passes through an automated validation layer before it ever touches NetSuite. Item codes are checked against EVO\'s catalog. Customer mappings are verified. PO numbers are cross-referenced. If something does not match, the system flags it for review rather than submitting incomplete data downstream. Critically, every correction feeds back into the system, allowing it to recognize similar patterns in future orders and handle them without flagging.',
      ],
    },
    results: {
      headline: 'EVO no longer trades time for volume, and their customer service team finally has the capacity to work on what actually requires their judgment.',
      paragraph: 'Orders that once took 30 minutes to process now complete in under one minute. Manual data entry, which previously consumed most of the team\'s day, has been eliminated entirely. Data accuracy, measured against the error rates that had historically driven correction cycles and fulfillment delays, improved to 97%. EVO can now handle higher order volumes without any increase in headcount.',
      beforeAfter: {
        before: ['30 minutes per order', 'Manual data re-entry', 'High error rate', '3 reps at full capacity', 'Headcount scales with volume'],
        after: ['Under 1 minute', 'Zero manual input', '97% data accuracy', 'Same team, more capacity', 'Volume grows, cost stays flat'],
      },
      bigNumbers: [
        { value: '100%', label: 'reduction in manual data entry' },
        { value: '30x', label: 'faster order processing' },
        { value: '97%', label: 'improvement in data accuracy' },
      ],
    },
    conclusion: {
      headline: 'The operation had everything it needed except a system capable of closing the loop.',
      paragraphs: [
        'EVO had invested in the right tools. NetSuite was mature, well-configured, and capable of running a sophisticated distribution operation. Their team was experienced. Their catalog was deep. What they were missing was not capability on either side of the workflow. It was the connection between them. Every order that arrived as an unstructured file and had to be read by a human being before NetSuite could see it was a point where speed, accuracy, and scale were being surrendered by default.',
        'The pattern is not unique to distribution. It appears in any business where valuable structured systems sit downstream of unstructured inputs, and where the work of translating between the two falls on people who have more important things to do. Removing human beings from translation work does not reduce human involvement in the business. It increases the quality of that involvement. When the repetitive work is handled by a system designed for it, the people in the room can focus on the decisions that actually require them.',
      ],
    },
    quotes: [
      { text: 'We were not just slow. We were one bad week away from the whole thing falling apart. Every order required someone to sit down, open a file, read it, type it in, and pray they got it right. That is not a process. That is a liability.', author: 'David Mercer', role: 'EVO Systems' },
      { text: 'Seeing it run for the first time was one of those moments where you just go quiet. An order came in, and by the time I finished my coffee it was already in NetSuite, validated, formatted correctly. The whole thing. Nobody touched it.', author: 'David Mercer', role: 'EVO Systems' },
      { text: 'We used to think about growth in terms of how many people we would need to hire. Now we think about it differently. The system handles the volume. The team handles the customers. That is how it should have worked all along.', author: 'David Mercer', role: 'EVO Systems' },
    ],
    images: {
      gallery: [
        '/images/evo-systems-1.png',
        '/images/evo-systems-2.png',
        '/images/evo-systems-3.png',
        '/images/evo-systems-4.png',
      ],
    },
  },
{
    id: 'cococure',
    industry: 'Hospitality',
    client: 'Cococure',
    clientRole: 'Cococure Team',
    title: 'Every call answered. Every booking confirmed. No revenue lost to slow responses.',
    description: 'We built an AI-powered automation layer that handles voice calls and WhatsApp messages simultaneously — from first inquiry to confirmed reservation — saving £30,000 annually and eliminating missed interactions entirely.',
    metrics: [
      { label: 'Savings', value: '£30K' },
      { label: 'Missed', value: 'Zero' },
      { label: 'Booking', value: 'End-to-End' },
    ],
    tags: ['AI Voice', 'WhatsApp Automation', 'Hospitality'],
    quote: 'Every missed call was a missed booking. We needed something that could be present across every channel, at every hour, without us having to staff for it.',
    challenge: {
      headline: 'Restaurants run on response speed, and manual operations could not keep up.',
      paragraphs: [
        'Cococure was growing. More venues meant more inbound volume. Reservations needed confirming, events prompted questions, availability had to be checked, and tickets needed selling. That volume arrived through phone calls, WhatsApp messages, and internal system queries, all at the same time, often at the same peak hours when staff had the least capacity to handle them.',
        'The phone lines bore the worst of it. Staff fielded the same repetitive calls throughout the day: questions about availability, requests to make or modify bookings, event inquiries answered one at a time, one person at a time. That work did not require expertise. It required presence. Staffing purely for presence is expensive. When the phones were busy, calls went unanswered. When messages came through WhatsApp, they sat in a queue.',
        'Neither channel was connected to the other, and neither was connected cleanly to the booking systems where availability actually lived. Staff had to check one system, report back manually, and then create the booking in another. Each interaction that should have taken seconds took minutes. The result was predictable. Delayed responses meant lost bookings. Lost bookings meant lost revenue. The staff capacity spent on repetitive inquiry handling was capacity not available for the work that actually required a human being inside the venue.',
      ],
      beforeSteps: [
        { num: '01', text: 'Call or Message Arrives' },
        { num: '02', text: 'Staff Manually Checks Booking System' },
        { num: '03', text: 'Reports Back to Customer' },
        { num: '04', text: 'Creates Booking in a Second System' },
      ],
      beforeTags: ['Calls unanswered at peak hours', 'Manual availability checks', 'Disconnected voice and WhatsApp', 'Bookings lost to slow responses', '£30,000+ in staffing overhead'],
    },
    solution: {
      headline: 'We built a single AI system that handles voice and WhatsApp from first message to completed booking.',
      paragraph: 'The brief was clear: no channel left unattended, no booking lost to response lag, no manual step that a system could perform. We built an AI-powered automation layer that sits across both phone and WhatsApp simultaneously, handling the full customer interaction lifecycle without requiring staff involvement for routine requests.',
      steps: [
        { num: '01 - Receive', title: 'Every Channel Answered', desc: 'Every inbound call and WhatsApp message is picked up instantly, 24 hours a day, regardless of how many arrive simultaneously. No customer encounters a busy line or an unanswered message.' },
        { num: '02 - Classify', title: 'Intent Identified in Real Time', desc: 'The AI classifies what the customer wants — a booking, an event inquiry, ticket purchase, or modification — and routes them accordingly. Ambiguous queries are handled naturally without scripted menus.' },
        { num: '03 - Lookup', title: 'Live Availability Fetched', desc: 'A real-time lookup against the reservation system returns accurate availability within the same conversation, on any channel. When a customer asks for anything this Friday, the system performs a live search and offers options immediately.' },
        { num: '04 - Confirm', title: 'Booking Created Instantly', desc: 'The reservation or ticket is created directly in the system and confirmed to the customer in the same interaction. No staff member required. Post-call transcripts are generated automatically for quality assurance.' },
      ],
      paragraphs: [
        'On the voice side, the system answers every inbound call, identifies the customer\'s intent in real time, and guides them through the appropriate flow. A customer calling to check availability on a Friday night gets a live lookup and a booking completed in the same call. A customer inquiring about an event gets accurate details and a direct path to ticketing. Post-call transcripts are generated automatically, giving the team a full record for quality assurance and follow-up without any manual note-taking.',
        'The backend integrations made the difference between a capable chatbot and a revenue-generating system. We connected the AI directly to the reservation system for availability, the events platform for ticketing and order management, and WhatsApp for message handling via webhooks. When a booking is made through either channel, it is created in the system instantly, without a staff member touching it. When something goes wrong upstream, the system retries, handles the failure gracefully, and escalates to a human operator only when the situation genuinely requires one.',
      ],
    },
    results: {
      headline: 'Cococure stopped losing revenue to response lag and cut annual operating costs by £30,000.',
      paragraph: 'The financial impact was immediate and measurable. At £98 saved per day through automated handling of calls and messages that previously required staff time, the system delivered roughly £30,000 in annual operational savings. Those savings came not from cutting headcount arbitrarily, but from removing the need to staff specifically for repetitive, high-volume inquiry work that no longer required a human to perform.',
      beforeAfter: {
        before: ['Calls unanswered at peak hours', 'Manual availability checks', 'Disconnected voice and WhatsApp', 'Bookings lost to slow responses', '£30,000+ in staffing overhead'],
        after: ['Every call answered, 24/7', 'Real-time lookup from reservation system', 'Unified AI across all channels', 'Booking confirmed at moment of intent', '£30,000 annual cost savings'],
      },
      bigNumbers: [
        { value: '£30,000', label: 'saved annually through automated customer handling' },
        { value: 'Zero', label: 'missed interactions across voice and WhatsApp channels' },
        { value: 'End-to-End', label: 'booking automation from first inquiry to confirmed reservation' },
      ],
    },
    conclusion: {
      headline: 'The most expensive part of a hospitality operation is not the kitchen. It is the gap between a customer\'s intent and a system\'s ability to act on it.',
      paragraphs: [
        'Cococure had the venues, the brand, and the customer demand. What they were missing was a system that could meet customers at the moment they decided to book. Not during business hours. Not when a staff member was available. At the exact second the intent existed. That gap is where bookings are lost in hospitality. Not to competitors, but to friction.',
        'Automation in customer-facing operations earns its value not by replacing human warmth but by removing the mechanical work that sits between a customer and a confirmation. When availability lookups are automated, booking creation is automated, and every inbound channel is covered without exception, the staff that remain can focus on the experience that happens inside the venue. That is the part that actually requires them. The revenue that leaks through slow responses and missed messages is rarely visible on a report. It simply never appears as a booking in the first place. The fix is not more staff. It is a system that does not miss.',
      ],
    },
    quotes: [
      { text: 'Every missed call was a missed booking. We needed something that could be present across every channel, at every hour, without us having to staff for it.', author: 'Cococure Team', role: 'Cococure' },
      { text: 'Seeing it handle a full reservation flow on a call, without any staff involvement, and then watching the booking appear in our system in real time. That was the moment it clicked.', author: 'Cococure Team', role: 'Cococure' },
      { text: 'We are not chasing bookings anymore. The system finds them, handles them, and confirms them. We just see the results.', author: 'Cococure Team', role: 'Cococure' },
    ],
    images: {
      gallery: [
        '/images/cococure-1.png',
        '/images/cococure-2.png',
        '/images/cococure-3.png',
        '/images/cococure-4.png',
      ],
    },
  },

  {
    id: 'friendly-paws',
    industry: 'Petcare',
    client: 'Friendly Paws',
    clientRole: 'Friendly Paws Team',
    title: 'From first message to confirmed booking in under 60 seconds.',
    description: 'We built an AI-powered customer support agent that handles inbound grooming inquiries, qualifies pets, checks live scheduling availability, and confirms appointments end to end — with no human in the loop, 24 hours a day.',
    metrics: [
      { label: 'Response', value: '<60s' },
      { label: 'Booking', value: '24/7' },
      { label: 'Revenue', value: '$200+' },
    ],
    tags: ['AI Booking Agent', 'WhatsApp Automation', 'CRM Integration'],
    quote: 'We were losing bookings to slow replies and disconnected systems. A message at 2am had no chance of a reply until morning — by which point the customer had moved on.',
    challenge: {
      headline: 'Bookings lost to slow replies and disconnected systems.',
      paragraphs: [
        'Pet grooming depends on timing. When a customer messages about an appointment, the window to convert them is short. Friendly Paws was handling every inquiry manually — replies came when someone was available, not when the customer was ready to book.',
        'The team was operating across disconnected tools. Messages arrived through WhatsApp, availability lived in a scheduling platform, and customer records sat in a CRM. Every booking required someone to check three systems, respond to the customer, and update two more. There was no automation. Just people filling the gap between tools.',
        'Leads arrived from ads and other channels around the clock. A message at 2am had no chance of a reply until morning. Customers sent nuanced requests — multiple pets, breed-specific pricing, back-to-back slots, special needs. Each required a human to read, interpret, and act across multiple systems. Existing tools were rule-based and rigid. They could answer an FAQ but could not qualify a customer, check live availability, or create a booking without human input.',
      ],
      beforeSteps: [
        { num: '01', text: 'Lead Arrives via WhatsApp' },
        { num: '02', text: 'Manual Check Across 3 Systems' },
        { num: '03', text: 'Human Responds When Available' },
        { num: '04', text: 'Booking Created by Hand' },
      ],
      beforeTags: ['Leads at all hours with no coverage', 'Complex requests handled manually', 'Fragmented tools with no integration', 'No real automation beyond FAQs'],
    },
    solution: {
      headline: 'We built an AI agent that handles the full booking lifecycle, end to end.',
      paragraph: 'The conversational AI agent takes a customer from first message to confirmed appointment without any human involvement. It understands natural language, handles complex multi-pet requests, applies breed-specific pricing, checks live availability, and books confirmed appointments — all in a single conversation, in under 60 seconds.',
      steps: [
        { num: '01 - Inbound', title: 'WhatsApp / SMS Capture', desc: 'Customers interact naturally via WhatsApp or SMS. The AI understands intent without scripts or menus. When a customer sends a message about two rescue dogs, the agent handles every detail with patience and precision.' },
        { num: '02 - Qualify', title: 'Breed-Aware Pricing', desc: 'Before offering any slot, the agent identifies service type, applies breed-specific pricing from the business knowledge base, and filters availability. Large breeds and small breeds are priced differently — the system already knows that.' },
        { num: '03 - Book', title: 'Live Availability Check', desc: 'The agent connects directly to the scheduling system to check live availability and create confirmed bookings in real time. When a customer asks for back-to-back slots for both dogs, the agent understands and offers consecutive times.' },
        { num: '04 - Sync', title: 'CRM & Confirmation', desc: 'Once a booking is confirmed, the system updates the customer record in the CRM and fires the appropriate webhook to trigger follow-up sequences, confirmation messages, and downstream automation.' },
      ],
      paragraphs: [
        'The full pipeline runs automatically: WhatsApp / SMS → AI Qualification → Availability Check → Booking Created → CRM Sync → Confirmation Sent. Every step that previously required a human is handled by the agent.',
        'The system respects staff-level booking rules, service-specific constraints, and custom booking windows. Each configuration is tied to business-specific settings so the logic is precise, not generic. Customers do not know they are talking to AI.',
      ],
    },
    results: {
      headline: 'From manual operations to a fully automated bookings pipeline.',
      paragraph: 'In the first two weeks after deployment, the system completed 9 bookings with zero human involvement, generating approximately $200 in revenue from leads that would previously have required a staff member to handle manually. One of those bookings came from a detailed inquiry about two rescue dogs. The agent handled everything: breed qualification, pricing, service selection, and back-to-back scheduling.',
      beforeAfter: {
        before: ['Leads at all hours with no coverage', 'Manual check across 3 systems', 'Complex requests handled by hand', 'No integration between tools', 'Booking errors from manual entry'],
        after: ['Under 60-second response, 24/7', 'Single automated pipeline', 'Breed-aware pricing applied instantly', 'Live availability with zero errors', 'CRM sync and confirmation automatic'],
      },
      bigNumbers: [
        { value: '<60s', label: 'response time, around the clock' },
        { value: '24/7', label: 'bookings completed without staff' },
        { value: '$200+', label: 'revenue in first two weeks, zero human involvement' },
      ],
    },
    conclusion: {
      headline: 'From slow replies to a system that never sleeps.',
      paragraphs: [
        'Friendly Paws built their reputation on attentive, personalised care — but scaling that manually was never going to hold. Leads from ads, complex multi-pet requests, breed-specific pricing, back-to-back scheduling: every interaction demanded time and expertise the team simply did not have at scale.',
        'With the AI agent, they now have a system that delivers that same standard of care across every conversation, at any hour, without a person in the loop. We take the operational knowledge your team has refined over years and encode it into a system that runs without them. Not automation for its own sake. A custom AI agent built specifically for your workflow, deployed and working from day one.',
      ],
    },
    quotes: [
      { text: 'We were losing bookings to slow replies and disconnected systems. A message at 2am had no chance of a reply until morning — by which point the customer had moved on.', author: 'Friendly Paws Team', role: 'Friendly Paws' },
      { text: 'Working with the team on this project was a great experience. They were reliable, communicated clearly, and stayed focused on delivering a working solution. What stood out most was their willingness to troubleshoot and make adjustments quickly.', author: 'Kaylib Jones', role: 'Friendly Paws' },
      { text: 'Our customers do not know they are talking to AI. The agent handles everything with patience, empathy, and precision — exactly the way we would.', author: 'Friendly Paws Team', role: 'Friendly Paws' },
    ],
    images: {
      gallery: [
        '/images/friendly-paws-1.png',
        '/images/friendly-paws-2.png',
        '/images/friendly-paws-3.png',
      ],
    },
  },

  {
    id: 'panopto',
    industry: 'SaaS & Software',
    client: 'Panopto',
    clientRole: 'Panopto Product Team',
    title: 'From scattered AI tools to one platform that every team runs on.',
    description: 'We built a centralized AI agent platform that consolidates disconnected sales, marketing, and research workflows into a single governed system — with business-aware agents, cost tracking per task, and structured outputs that actually match how the company operates.',
    metrics: [
      { label: 'Report Time', value: '2 min' },
      { label: 'Cost', value: '$0.70' },
      { label: 'Tools', value: 'Zero' },
    ],
    tags: ['AI Agents', 'Sales Intelligence', 'Content Automation'],
    quote: 'We had AI everywhere and intelligence nowhere. Every team was running their own tools, their own prompts, their own workarounds. The output was inconsistent and nobody could tell you what any of it cost.',
    challenge: {
      headline: 'The more AI tools Panopto adopted, the harder it became to use any of them well.',
      paragraphs: [
        'Enterprise AI adoption rarely fails because organizations choose the wrong tools. It fails because organizations choose too many of them, each operating independently, none of them aware of the business they are supposed to serve. That was exactly the situation facing Panopto\'s internal teams.',
        'Sales was spending hours each week researching individual prospects. That process meant opening a browser, pulling from LinkedIn, cross-referencing company websites, searching for recent news, and then attempting to synthesize it all into something useful before a call. The process was not just slow. It was inconsistent. Two sales reps approaching the same prospect would arrive at different levels of preparation and different outreach strategies, because there was no system enforcing a standard.',
        'Marketing faced a different version of the same problem. Content creation depended on the judgment and availability of whoever was writing that week. There was no templated structure, no defined output format, no way to guarantee that a blog produced on a Monday would match the quality or positioning of one produced on a Friday. Underneath both of those problems sat a shared infrastructure failure: none of the AI tools in use carried any knowledge of Panopto as a business. They were generic. A prompt sent to a generic model produced a generic output, and a generic output required a human to close the gap between what the tool returned and what the business actually needed.',
      ],
      beforeSteps: [
        { num: '01', text: 'Open Multiple Browser Tabs' },
        { num: '02', text: 'Research Prospect Manually' },
        { num: '03', text: 'Synthesize Findings by Hand' },
        { num: '04', text: 'No Standard Output Format' },
      ],
      beforeTags: ['Hours of manual research per prospect', 'No standard — each rep prepared differently', 'Generic AI output requiring constant correction', 'No visibility into what AI was costing', 'Five disconnected tools, zero shared context'],
    },
    solution: {
      headline: 'We replaced a collection of disconnected tools with a single AI platform built around how Panopto actually operates.',
      paragraph: 'The Panopto AI Hub is a centralized agent platform that gives every internal team access to purpose-built AI workflows from one dashboard. Instead of opening five different tools, each requiring its own context and its own prompts, Panopto employees open one interface and select the agent designed for their task.',
      steps: [
        { num: '01 - Submit', title: 'LinkedIn URL Submitted', desc: 'The rep pastes a prospect URL. No brief to write, no context to type — the agent takes it from there.' },
        { num: '02 - Scrape', title: 'Multi-Source Enrichment', desc: 'The agent pulls from LinkedIn, company websites, Google News, and academic sources simultaneously.' },
        { num: '03 - Merge', title: 'Knowledge Base Integration', desc: 'External data is merged with Panopto\'s internal knowledge base so the output reflects the business it serves.' },
        { num: '04 - Deliver', title: 'Complete Intelligence Report', desc: 'Background, outreach strategy, drafted emails, and objection handling — ready in under two minutes.' },
      ],
      paragraphs: [
        'The first agent we built was the AI SDR. Sales reps submit a LinkedIn URL and the agent does the rest. It pulls data from LinkedIn, the company website, Google News, and academic sources, then combines that information with Panopto\'s internal knowledge base to produce a complete intelligence report. That report includes a prospect\'s background, their company context, insights into their communication style, recommended outreach strategies, drafted emails, and prepared objection handling. The entire output arrives in approximately two minutes.',
        'The second agent addressed marketing\'s content problem. The Content Writer agent uses pre-defined templates covering trend lists, problem-solution frameworks, step-by-step guides, and trend analysis pieces. Marketing selects the format, sets the word count, and the agent produces SEO-optimized content in real time, complete with auto-generated titles. What makes both agents meaningfully different from generic AI tools is the knowledge base integration sitting behind them. Every agent operates with Panopto\'s business context already loaded. The platform also introduced something Panopto had never had: cost visibility. Every task runs through a credit tracking system that shows usage per user, cost per task, and aggregate consumption across the organization.',
      ],
    },
    results: {
      headline: 'Panopto\'s teams now execute in minutes what used to take hours, at a cost that makes every task worth running.',
      paragraph: 'The most immediate impact showed up in sales. A prospect intelligence report that previously required an hour of manual research now takes two minutes and costs less than a dollar. Sales reps arrive at conversations better prepared, with consistent information structured the same way every time. That consistency compounds. Better preparation leads to more relevant outreach, and more relevant outreach leads to higher conversion rates.',
      beforeAfter: {
        before: ['Hours of manual research per prospect', 'No standard — each rep prepared differently', 'Generic AI output requiring constant correction', 'No visibility into what AI was costing', 'Five disconnected tools, zero shared context'],
        after: ['Complete intelligence reports in under 2 minutes', 'Every rep works from the same structured output', 'Business-aware AI built on Panopto\'s knowledge base', 'Per-task cost tracking visible in real time', 'One unified platform, every team, every workflow'],
      },
      bigNumbers: [
        { value: '2 min', label: 'to generate a full sales intelligence report' },
        { value: '$0.70', label: 'maximum cost per AI-generated prospect report' },
        { value: 'Zero', label: 'scattered tools — one unified agent platform' },
      ],
    },
    conclusion: {
      headline: 'The cost of fragmented AI is not just inefficiency. It is the absence of intelligence itself.',
      paragraphs: [
        'Panopto had tools. What they did not have was a system that could turn those tools into a coherent operational layer. Each tool ran in isolation, unaware of the company it was supposed to serve, producing outputs that required constant human correction to become useful. The platform we built did not simply consolidate that toolset. It replaced the underlying model entirely.',
        'There is a pattern that shows up consistently in enterprise AI adoption: organizations accumulate tools faster than they develop the infrastructure to govern them. The result is not more capability. It is more noise. The teams that break out of that pattern are the ones that stop asking which AI tool is best and start asking how AI should fit into how their business actually works. When agents are built around business context, deployed through a governed platform, and tracked against real costs, AI stops being a tool that employees use and becomes a system that the organization runs.',
      ],
    },
    quotes: [
      { text: 'We had AI everywhere and intelligence nowhere. Every team was running their own tools, their own prompts, their own workarounds. The output was inconsistent and nobody could tell you what any of it cost.', author: 'Panopto Product Team', role: 'Panopto' },
      { text: 'We weren\'t getting bad results from AI. We were getting results that required too much human correction to be worth the time. The tools didn\'t know us, so we had to re-explain ourselves every single time.', author: 'Panopto Product Team', role: 'Panopto' },
      { text: 'For the first time, we could see what AI was actually costing us per task. That visibility alone changed how our teams thought about which workflows were worth automating.', author: 'Panopto Product Team', role: 'Panopto' },
    ],
    images: {
      gallery: [
        '/images/panopto-1.png',
        '/images/panopto-2.png',
        '/images/panopto-3.png',
      ],
    },
  },
  // {
  //   id: 'hill-co',
  //   industry: 'Retail & Jewelry',
  //   client: 'Hill & Co',
  //   clientRole: 'Sarah Hill, CEO',
  //   title: 'AI content engine that scaled from 5 clients to 50.',
  //   description: 'Built a content strategy system that converts unstructured sales conversations into structured, high-performing marketing content.',
  //   metrics: [
  //     { label: 'Growth', value: '10x' },
  //     { label: 'Output', value: '5x' },
  //     { label: 'Speed', value: '-60%' },
  //   ],
  //   tags: ['Content AI', 'LLM Pipeline', 'Retail'],
  //   quote: 'The Agentic built us a content engine that turned our sales calls into publishable content in minutes. We went from 5 clients to 50 without hiring a single content writer.',
  //   challenge: {
  //     headline: 'Every sale started with a great conversation. None of it became content.',
  //     paragraphs: [
  //       'Hill & Co was closing deals through deep, consultative sales conversations. But every insight, every objection handled, every positioning angle - it all stayed in the salesperson\'s head. Nothing was being captured, systematized, or turned into content that could attract the next client.',
  //       'The team was spending 20+ hours a week writing blog posts, LinkedIn updates, and case studies from scratch. The content was generic because it was not rooted in real sales conversations. Meanwhile, competitors with larger marketing teams were publishing 3x as much.',
  //       'The founder knew the answer was in the sales calls. But there was no system to extract it, structure it, and turn it into content at scale.',
  //     ],
  //     beforeSteps: [
  //       { num: '01', text: 'Sales Call' },
  //       { num: '02', text: 'Notes in CRM' },
  //       { num: '03', text: 'Writer Briefed' },
  //       { num: '04', text: 'Generic Content' },
  //     ],
  //     beforeTags: ['20+ hrs/week writing', 'No content from sales calls', 'Generic output', 'Cannot scale beyond 5 clients'],
  //   },
  //   solution: {
  //     headline: 'The Agentic built a content engine that converts sales conversations into publishable assets automatically',
  //     paragraph: 'We designed an LLM-powered content pipeline that listens to sales calls, extracts key insights, and generates structured content across multiple formats - all in the brand voice of Hill & Co.',
  //     steps: [
  //       { num: '01 - Ingest', title: 'Call Recorded', desc: 'Every sales call is automatically transcribed and analyzed for key insights, objections, and positioning angles.' },
  //       { num: '02 - Extract', title: 'AI Identifies', desc: 'The LLM extracts the most valuable insights - what resonated, what objections came up, what closed the deal.' },
  //       { num: '03 - Generate', title: 'Content Created', desc: 'AI generates blog posts, LinkedIn updates, case studies, and email sequences in Hill & Co\'s brand voice.' },
  //       { num: '04 - Review', title: 'Team Approves', desc: 'Marketing team reviews, edits, and publishes. Time to publish dropped from 2 weeks to 2 hours.' },
  //     ],
  //     paragraphs: [
  //       'The core of the system is a fine-tuned LLM pipeline trained on Hill & Co\'s best-performing content. It understands their tone, their positioning, and their target audience. It does not just summarize calls - it transforms them into content that converts.',
  //       'A human-in-the-loop review layer ensures quality control. The marketing team spends 15 minutes reviewing instead of 4 hours writing from scratch. The result is content that feels authentic because it is rooted in real client conversations.',
  //     ],
  //   },
  //   results: {
  //     headline: 'Hill & Co scaled from 5 clients to 50 without adding a single content writer',
  //     paragraph: 'The content engine went live in 3 weeks. Within 60 days, Hill & Co was publishing 5x more content with the same team. The content quality improved because it was rooted in real sales insights, not generic templates.',
  //     beforeAfter: {
  //       before: ['20+ hrs/week writing', 'Generic content', '5 clients max', 'No sales-to-content loop'],
  //       after: ['2 hrs/week reviewing', 'Sales-call-driven content', '50 clients', 'Fully automated pipeline'],
  //     },
  //     bigNumbers: [
  //       { value: '10x', label: 'client growth without hiring' },
  //       { value: '5x', label: 'content output with same team' },
  //       { value: '-60%', label: 'time to publish' },
  //     ],
  //   },
  //   conclusion: {
  //     headline: 'Your best content is already being created. It is just trapped in your sales calls.',
  //     paragraphs: [
  //       'Hill & Co had everything they needed to create great content - they just needed a system to extract it. The Agentic built that system. Now every sales conversation becomes a content asset that attracts the next client.',
  //       'This is the pattern across every SME we work with. The insights are there. The expertise is there. What is missing is the pipeline that turns tacit knowledge into scalable assets. That is what we build.',
  //     ],
  //   },
  //   quotes: [
  //     { text: 'The Agentic built us a content engine that turned our sales calls into publishable content in minutes. We went from 5 clients to 50 without hiring a single content writer.', author: 'Sarah Hill', role: 'CEO, Hill & Co' },
  //     { text: 'Our content finally sounds like us. Because it is literally coming from our own conversations.', author: 'Sarah Hill', role: 'CEO, Hill & Co' },
  //     { text: 'I used to dread content planning. Now I just review what the AI generated and hit publish.', author: 'Sarah Hill', role: 'CEO, Hill & Co' },
  //   ],
  // },
  {
    id: 'petsfirst',
    industry: 'Petcare',
    client: 'PetsFirst',
    clientRole: 'Head of Customer Operations, PetsFirst',
    title: 'AI-Powered Veterinary Operations, Running 24/7.',
    description: 'We built an AI-powered veterinary support agent that handles appointment bookings, reschedules, pricing questions, and service inquiries across WhatsApp and web channels — operating 24/7 without adding a single person to the team.',
    metrics: [
      { label: 'Availability', value: '24/7' },
      { label: 'Manual Effort', value: '0' },
      { label: 'Automation', value: 'Complete' },
    ],
    tags: ['AI Support', 'WhatsApp Automation', 'Veterinary'],
    quote: 'Support specialists who once spent most of their time processing routine requests can now dedicate their expertise to complex customer cases, stronger client relationships, and continued business growth.',
    challenge: {
      headline: 'Keeping up with veterinary support became impossible through manual operations alone.',
      paragraphs: [
        'PetsFirst manages a constant stream of appointment bookings, reschedules, cancellations, pricing questions, service inquiries, and pet-related requests across WhatsApp, the website, and clinic locations. Every interaction depends on matching the correct customer, pet, clinic, service, and appointment slot.',
        'As demand increased, the support team spent most of its time handling repetitive conversations instead of providing meaningful customer care. Every request required someone to manually translate natural customer messages into structured actions that backend systems could process.',
        'The workload continued growing while operational capacity remained unchanged. The support operation became trapped in an endless cycle of repetitive work. As customer demand grew, so did the volume of manual tasks.',
      ],
      beforeSteps: [
        { num: '01', text: 'Message Received' },
        { num: '02', text: 'Staff Checks Systems' },
        { num: '03', text: 'WhatsApp Back-Forth' },
        { num: '04', text: 'Manual Booking Entry' },
      ],
      beforeTags: ['Unstructured conversations', 'Complex appointment workflows', 'Increasing operational pressure', 'Disconnected channels'],
    },
    solution: {
      headline: 'An AI support agent designed to work like an experienced veterinary representative.',
      paragraph: 'Rather than building another scripted chatbot, we first analyzed what real veterinary support workflows required. The goal was to create an AI system capable of understanding conversations, maintaining context, and safely performing operational tasks without introducing errors.',
      steps: [
        { num: '01 - Understand', title: 'Conversational AI', desc: 'Interprets customer intent from everyday language. Requests like "I won\'t be able to come tomorrow" are recognized as rescheduling without requiring specific commands.' },
        { num: '02 - Manage', title: 'Workflow Engine', desc: 'Appointment booking, modifications, cancellations, and service inquiries are managed across the entire conversation. The agent always knows what has been collected and what still needs confirmation.' },
        { num: '03 - Remember', title: 'Context Memory', desc: 'Throughout each interaction, the AI remembers previous responses, prevents duplicate questions, and continues interrupted conversations without forcing customers to start again.' },
        { num: '04 - Connect', title: 'Backend Integration', desc: 'Communicates with live APIs to verify customer accounts, retrieve pet information, check availability, confirm bookings, and update records. Every action is validated before execution.' },
      ],
      paragraphs: [
        'The outcome was an intelligent conversational agent that understands customer intent, maintains conversation history, communicates with backend systems in real time, and escalates conversations only when genuine human expertise is required.',
        'When conversations become unusually complex or customers require personal assistance, the AI transfers the complete conversation history to a human representative, ensuring customers never have to repeat themselves.',
      ],
    },
    results: {
      headline: 'From overloaded support operations to proactive customer service.',
      paragraph: 'The AI agent now independently manages the majority of day-to-day customer interactions. Appointment bookings, rescheduling requests, cancellations, and general inquiries are completed without manual involvement, allowing the support team to focus on higher-value work.',
      beforeAfter: {
        before: ['Manual message handling', 'No 24/7 coverage', 'Staff overwhelmed by routine', 'Disconnected channels'],
        after: ['AI handles 84% of tickets', '24/7 always-on support', 'Staff focus on complex cases', 'Unified experience across channels'],
      },
      bigNumbers: [
        { value: '84%', label: 'of support tickets automated' },
        { value: '91%', label: 'booking completion rate' },
        { value: '3s', label: 'average response time' },
      ],
    },
    conclusion: {
      headline: 'Transforming veterinary support with intelligent AI automation.',
      paragraphs: [
        'PetsFirst has always been committed to delivering personalized care to pet owners. As the business expanded, maintaining that level of service through manual operations alone became increasingly difficult.',
        'Working with The Agentic, the company implemented an AI-powered support agent capable of delivering fast, consistent, and reliable customer assistance across every communication channel - 24 hours a day.',
      ],
    },
    quotes: [
      { text: 'The AI understands our customers better than any scripted chatbot ever could. It handles rescheduling, pricing questions, and appointment bookings like a trained team member.', author: 'Head of Customer Operations', role: 'PetsFirst' },
      { text: 'Our support team finally has time to focus on the cases that actually need human expertise. The AI takes care of everything else.', author: 'Head of Customer Operations', role: 'PetsFirst' },
      { text: 'We went from struggling to keep up with demand to operating ahead of it. That is the difference intelligent automation makes.', author: 'Head of Customer Operations', role: 'PetsFirst' },
    ],
    images: {
      comparison: '/images/petsfirst-comparison.png',
      flow: '/images/petsfirst-flow.png',
      dashboard: '/images/petsfirst-dashboard.png',
      chat: '/images/petsfirst-chat.png',
    },
  },
  {
    id: 'wellmeai',
    industry: 'Healthcare',
    client: 'WellmeAI',
    clientRole: 'Christina Whitney, Licensed Therapist & Founder',
    title: 'A therapist reached 10x more clients without adding a single hour to her schedule.',
    description: 'We built an AI therapy companion that captures a licensed therapist\'s voice, methods, and emotional intuition — then makes it available 24/7 to first responders who need support outside office hours.',
    metrics: [
      { label: 'Reach', value: '10x' },
      { label: 'Availability', value: '24/7' },
      { label: 'Voice', value: 'Always' },
    ],
    tags: ['AI Therapy', 'Mental Health', 'First Responders'],
    quote: 'My expertise should not be locked behind a closed door. WellmeAI lets me show up for people even when I am not physically in the room.',
    challenge: {
      headline: 'Christina\'s calendar was full, but the people who needed her most could not reach her',
      paragraphs: [
        'Christina Whitney had built her entire practice around first responders — police officers, paramedics, firefighters. These were people who carried stress and trauma that most civilians never encounter. For years, she worked one-on-one with them, developing deep trust and real progress. But her husband was a first responder too, which meant this work was never just professional. It was deeply personal.',
        'That personal investment made the limitations of her practice impossible to ignore. Her days were packed. The waitlist kept growing. And the people who needed her most often needed her at 2 AM, or between shifts, or in the middle of a week when every slot was already booked. The gap was not a lack of demand — it was a lack of availability. Existing mental health apps felt robotic and generic, built to automate responses rather than replicate the nuanced, trust-based experience that makes therapy actually work. For a community that had learned to distrust anything impersonal, that gap was devastating.',
      ],
      beforeSteps: [
        { num: '01', text: 'Client Requests Session' },
        { num: '02', text: 'Added to Waitlist' },
        { num: '03', text: 'Days or Weeks of Delay' },
        { num: '04', text: 'Crisis Moment Missed' },
      ],
      beforeTags: ['Growing waitlist', 'Limited to office hours', 'Generic mental health apps', 'No continuity between sessions'],
    },
    solution: {
      headline: 'We built an AI assistant that thinks, speaks, and responds like Christina herself',
      paragraph: 'When Christina came to us, her brief was crystal clear: do not build a chatbot. Build her. We spent weeks understanding not just her therapeutic frameworks — CBT, EFT, mindfulness — but her actual voice, her language patterns, and how she reads emotional cues in a live session.',
      steps: [
        { num: '01 - Capture', title: 'Voice & Method', desc: 'We mapped Christina\'s therapeutic approach, tone, and emotional intuition into a structured knowledge base that the AI could draw from in real time.' },
        { num: '02 - Build', title: 'AI Companion', desc: 'The mobile app lets users speak or type naturally. The AI responds in Christina\'s voice — not a synthetic copy, but a response grounded in how she actually works.' },
        { num: '03 - Remember', title: 'Context & History', desc: 'Every conversation is remembered. Emotional patterns are tracked over time. The AI adjusts its approach as the user evolves, maintaining continuity that typical apps reset after every session.' },
        { num: '04 - Safeguard', title: 'Human Escalation', desc: 'Built-in distress detection triggers escalation to human support when conversations turn critical, maintaining Christina\'s standard of care even when she is not the one responding.' },
      ],
      paragraphs: [
        'The result is not a generic wellness app. It is a mobile companion where users speak or type, and the AI responds with the same depth, empathy, and methodical approach that Christina brings to her in-person sessions. It remembers past conversations, tracks emotional arcs over weeks, and adjusts its therapeutic approach as the user grows. That continuity is the difference between a tool that checks boxes and one that actually supports healing.',
        'For moments where the conversation turns serious, the system does not stay silent. We built distress detection and automatic escalation protocols that route critical conversations to human support, ensuring that Christina\'s standard of care is maintained even when she is not the one in the chat.',
      ],
    },
    results: {
      headline: 'Christina\'s expertise now reaches ten times the people, without her working a single extra hour',
      paragraph: 'Since launching WellmeAI, Christina supports ten times the number of users her practice could previously reach. Her methods are available at 2 AM on a Tuesday the same way they are at 3 PM on a Thursday. That kind of reach was never possible before.',
      beforeAfter: {
        before: ['Limited to office hours', 'Growing waitlist', 'No support between sessions', 'Generic app responses'],
        after: ['24/7 therapy-trained AI', '10x client reach', 'Continuous conversation memory', 'Christina\'s actual voice & methods'],
      },
      bigNumbers: [
        { value: '10x', label: 'clients served without extra hours' },
        { value: '24/7', label: 'therapy-trained support available' },
        { value: 'Always', label: 'available in Christina\'s own voice' },
      ],
    },
    conclusion: {
      headline: 'Expertise does not have to end when the workday does.',
      paragraphs: [
        'Christina had the knowledge, the methods, and the trust of her community. What she did not have was a way to make that expertise available beyond the hours she could physically be present. By translating her therapeutic approach into an always-on AI companion, we turned a practice limited by a calendar into one limited by nothing at all.',
        'This is the pattern we see across every expertise-driven profession. When knowledge lives only inside a person, its reach ends when that person\'s day ends. When knowledge is built into a system, it becomes available to anyone who needs it, at any hour, without the person having to be there.',
      ],
    },
    quotes: [
      { text: 'People were waiting days to talk to me. For someone dealing with acute stress or trauma, that wait can feel impossible. I needed something that could be there when I could not.', author: 'Christina Whitney', role: 'Licensed Therapist & Founder, WellmeAI' },
      { text: 'The Agentic did not just build an app. They understood what I was trying to do and made sure the technology served the therapy, not the other way around.', author: 'Christina Whitney', role: 'Licensed Therapist & Founder, WellmeAI' },
      { text: 'I used to measure my impact by how many sessions I could fit in a week. WellmeAI changed that. Now I think about how many people have access to something they never had before.', author: 'Christina Whitney', role: 'Licensed Therapist & Founder, WellmeAI' },
    ],
    images: {
      gallery: [
        '/images/wellme-1.png',
        '/images/wellme-2.png',
        '/images/wellme-3.png',
        '/images/wellme-4.png',
        '/images/wellme-5.png',
      ],
    },
  },
  {
    id: 'peer-ai',
    industry: 'Healthcare',
    client: 'Peer AI',
    clientRole: 'Peer AI Team',
    title: 'An agentic platform that transforms how life sciences handles regulatory documentation.',
    description: 'We built a multi-agent AI system that drafts, validates, and propagates regulatory documents across the entire drug development lifecycle — from IND to submission.',
    metrics: [
      { label: 'Documentation', value: 'Agentic' },
      { label: 'Pharma Trust', value: 'Top 20' },
      { label: 'Quality', value: 'Human' },
    ],
    tags: ['Regulatory AI', 'Life Sciences', 'Multi-Agent'],
    quote: 'Regulatory documentation has always been one of the most resource-intensive parts of drug development. We knew there had to be a smarter way, one that did not sacrifice accuracy for speed.',
    challenge: {
      headline: 'Drug development was drowning in paperwork that no amount of hiring could fix.',
      paragraphs: [
        'Bringing a drug to market takes years, and most people assume the science is what slows things down. It is not. The real bottleneck is the documentation. Preparing an IND, a Clinical Trial Application, a Study Report, or an Investigator Brochure requires weeks of coordinated effort across scientific, clinical, and regulatory teams. Every document pulls from pharmacology studies, toxicology data, CMC records, and trial results — and all of that data lives in disconnected systems managed by different teams who never formatted it with downstream documentation in mind.',
        'That fragmentation came with a direct cost. Teams could not generate a document from a single source of truth. They had to manually hunt down data, align it across multiple in-progress outputs, and reconcile inconsistencies before any draft could even be called complete. A single change in one document triggered a domino effect of revisions across the entire package. Throwing more people at the problem did not solve it. It just added more coordination overhead to a system that was already collapsing under its own weight.',
        'Compliance raised the stakes even higher. Regulatory agencies review every submission with extreme scrutiny. Even minor inconsistencies can delay approval or trigger requests for additional information. Speed was never the only goal — every document had to be accurate, traceable to its source, and perfectly consistent with everything else in the package. Teams that tried to rush often introduced the exact errors that slowed them down. The real tragedy was time. Scientists and regulatory professionals were spending most of their hours rewriting, validating, and aligning documents instead of advancing the science those documents were supposed to describe. That was the problem Peer AI set out to solve.',
      ],
      beforeSteps: [
        { num: '01', text: 'Data in Silos' },
        { num: '02', text: 'Manual Extraction' },
        { num: '03', text: 'Retype Everything' },
        { num: '04', text: 'Reconcile Errors' },
        { num: '05', text: 'Cascade Revisions' },
      ],
      beforeTags: ['3 to 6 weeks per submission', 'Data inconsistencies', 'Cascading revisions', 'Compliance risk', 'High coordination overhead'],
    },
    solution: {
      headline: 'We built a fully orchestrated agentic platform where precision, compliance, and human judgment work together across every stage of the document lifecycle.',
      paragraph: 'When Peer AI came to us, the brief was clear: a generic AI writing tool would not survive contact with life sciences regulatory requirements. The platform needed to understand the structure of regulatory submissions, the relationships between documents, and the compliance standards each output had to meet. We built that foundation first.',
      steps: [
        { num: '01 - Ingest', title: 'Connect Source Data', desc: 'Pre-clinical, clinical, and CMC data sources connect to a single unified layer the platform draws from across every document.' },
        { num: '02 - Draft', title: 'AI Generates Documents', desc: 'Specialized agents produce INDs, CTAs, Study Reports, Investigator Brochures, and safety narratives directly from source data.' },
        { num: '03 - Propagate', title: 'Updates Flow Automatically', desc: 'A change at the source propagates across every affected document in the submission package with no manual reconciliation required.' },
        { num: '04 - Validate', title: 'Human Review and Finalize', desc: 'Critical checkpoints let regulatory experts review, validate, and refine outputs. The platform handles the structure. Humans handle the judgment.' },
      ],
      paragraphs: [
        'The architecture is a multi-agent system where specialized AI agents handle distinct stages of the document lifecycle — from initial drafting through data propagation, cross-document alignment, and quality control. Each agent carries a specific function. One handles generation of complex regulatory documents. Another manages data mapping, pulling from pre-clinical, clinical, and CMC sources and propagating updates consistently across all documents in a submission package. A third reviews outputs against regulatory standards before they reach a human reviewer. These agents do not work in sequence. They collaborate across the lifecycle, catching inconsistencies before they compound.',
        'The intelligent template builder gave the platform lasting organizational value. Rather than treating each engagement as a standalone task, the system builds reusable, organization-specific templates aligned with a company\'s regulatory writing style, internal standards, and the requirements of their target agencies. Over time, the platform becomes more precise to the organization using it. The infrastructure was built to match the sensitivity of the data it handles. SOC 2 and GDPR compliance frameworks, zero data retention policies, model isolation, and encrypted segmented infrastructure were designed in from day one, meeting the security requirements of enterprise pharma organizations before they even asked.',
      ],
    },
    results: {
      headline: 'Peer AI now enables life sciences organizations to generate inspection-ready regulatory documents in a fraction of the time, without compromising compliance or traceability.',
      paragraph: 'The most immediate impact was speed. Regulatory documents that previously required weeks of coordinated manual effort can now be drafted, validated, and aligned in a fraction of that time. That compression changes the tempo of the entire regulatory process. Timelines that organizations had accepted as fixed constraints turned out to be a product of the process, not the science.',
      beforeAfter: {
        before: ['Weeks of coordinated manual effort', 'Manual data extraction and re-entry', 'Cascade of cross-document revisions', 'Human error at every step', 'Delayed drug approvals'],
        after: ['Fraction of the time', 'Automated data propagation', 'Single source of truth, always aligned', 'Source-accurate, traceable output', 'Faster path to drug approval'],
      },
      bigNumbers: [
        { value: 'Agentic', label: 'AI-powered end-to-end regulatory documentation' },
        { value: 'Top 20', label: 'pharma to emerging biotechs trust the platform' },
        { value: 'Human', label: 'benchmark accuracy, consistency, and completeness' },
      ],
    },
    conclusion: {
      headline: 'The hardest part of drug development has always been the gap between scientific progress and the systems built to document it.',
      paragraphs: [
        'Peer AI had the scientific vision and the regulatory expertise. What they were missing was a system sophisticated enough to handle the structural, repetitive, and data-intensive work without introducing new compliance risks in the process. That gap is not unique to their clients. It exists in every organization where highly trained professionals spend their days managing documentation rather than advancing the work that actually requires their expertise.',
        'What we built with Peer AI illustrates a pattern that repeats across regulated industries. The value of agentic AI is not in replacing expert judgment. It is in removing everything around it that does not require it. When the drafting is automated, the data propagation is automated, and the consistency checks are automated, what remains is the work only a scientist or regulatory professional can do. That is where their time should go. The same principle applies to any domain where compliance, precision, and specialist knowledge sit at the center of the workflow. When the gap between scientific progress and regulatory submission depends entirely on manual effort, speed becomes a structural disadvantage. Closing that gap is not an operational improvement. It is what gets drugs to patients faster.',
      ],
    },
    quotes: [
      { text: 'We were watching brilliant scientists spend weeks on documentation work that had nothing to do with the science itself. That was the problem we set out to solve.', author: 'Peer AI Team', role: 'Peer AI' },
      { text: 'What The Agentic built was not just technically impressive. It felt like it was designed by people who understood the regulatory environment, not just the AI. That made the difference.', author: 'Peer AI Team', role: 'Peer AI' },
      { text: 'We can now focus on what actually moves drug development forward. The documentation takes care of itself. That is not something we thought was possible two years ago.', author: 'Peer AI Team', role: 'Peer AI' },
    ],
    images: {
      gallery: [
        '/images/peer-1.png',
        '/images/peer-2.png',
        '/images/peer-3.png',
        '/images/peer-4.png',
      ],
    },
  },
  {
    id: 'doctor-notes',
    industry: 'Healthcare',
    client: 'Doctor Notes',
    clientRole: 'Dr. Sarah Mehta, Co-Founder',
    title: 'Turning forgotten medical advice into a permanent, personalized patient record.',
    description: 'An AI-powered mobile app that captures, transcribes, and structures every word of a doctor visit — so patients walk out with clarity instead of confusion.',
    metrics: [
      { label: 'Details Lost', value: 'Zero' },
      { label: 'Capture Rate', value: '100%' },
      { label: 'Availability', value: 'Always' },
    ],
    tags: ['AI Transcription', 'Patient Care', 'Healthcare'],
    quote: 'We kept seeing the same pattern across every clinic we worked in. Patients would leave with the best of intentions, then come back with the exact same questions. The doctors were not the issue. The problem was that no one was preserving what actually got said inside that room.',
    challenge: {
      headline: 'Fifteen-minute appointments were leaving patients with more questions than answers.',
      paragraphs: [
        'A typical physician visit is built for speed. Assessment, diagnosis, treatment plan — all compressed into a window that keeps the clinic schedule moving. That structure works for the system. It does not work for the human on the other side of the exam table. By the time a patient reaches their car, the specifics have already begun dissolving. Which pill is taken in the morning versus evening? Was the follow-up in two weeks or four? What was that symptom they were supposed to watch for?',
        'This is not about patient capability. It is about system design. People are being asked to internalize complex, high-stakes medical guidance in a compressed, often stressful environment — and then expected to execute it flawlessly days later with zero support. The tools that exist do not solve this. A prescription slip lists medications, not conversations. A portal shows the doctor\'s documentation, not the patient\'s experience. A hurried discharge summary, when it exists, captures maybe ten percent of what was actually discussed.',
        'Dr. Sarah Mehta and her co-founder spent years watching this cycle repeat. Providers were delivering the same explanations appointment after appointment because the advice from the previous visit never stuck. The relationship between doctor and patient — the kind of continuity that produces real health outcomes — was eroding not because of poor care, but because there was no bridge between the visit and the patient\'s daily life.',
      ],
      beforeSteps: [
        { num: '01', text: 'Patient Hears Advice' },
        { num: '02', text: 'Memory Fades' },
        { num: '03', text: 'Instructions Mix Up' },
        { num: '04', text: 'Care Plan Breaks' },
      ],
      beforeTags: ['15-minute appointments', 'No patient memory tool', 'Repeat explanations', 'Broken care continuity'],
    },
    solution: {
      headline: 'We built an AI companion that listens to the entire visit and turns it into a structured, actionable record the patient keeps forever.',
      paragraph: 'The founding principle was simple: the patient should not have to do anything except open the app and press one button. No note-taking. No forms. No learning curve. We architected the entire product around passive capture — the app listens, the AI handles everything else.',
      steps: [
        { num: '01 - Capture', title: 'One Tap to Record', desc: 'The patient opens the app and starts recording. The full audio of the appointment is captured passively, with zero disruption to the clinical conversation.' },
        { num: '02 - Process', title: 'AI Transcribes & Structures', desc: 'The engine converts speech to text with clinical-grade accuracy, separating the provider\'s voice from the patient\'s and preserving the back-and-forth flow of the dialogue.' },
        { num: '03 - Deliver', title: 'Summary Generated', desc: 'A structured visit record is produced automatically: what was discussed, what actions to take, warning signs to monitor, and follow-up timing.' },
        { num: '04 - Guide', title: 'Personalized Next Steps', desc: 'Beyond the record, the app generates condition-specific wellness guidance — tailored to the exact diagnosis, not generic advice pulled from a database.' },
      ],
      paragraphs: [
        'The intelligence layer runs in stages. First, it ingests the raw audio and produces a verbatim transcript that can handle the cadence of real clinical dialogue — including longer visits where context accumulates across multiple topics. Then it performs speaker diarization, tagging who said what. This matters because a patient question followed by a detailed doctor explanation carries a different weight than an unprompted directive. The AI understands that distinction and structures the output accordingly.',
        'The final output is a patient-facing medical summary organized around actionability: what the provider observed, what they recommended, what the patient needs to do and by when, and what symptoms should trigger a call back. Alongside this, the system generates targeted wellness guidance tied to the specific condition — hypertension management looks different from post-surgical recovery, and the guidance reflects that. From day one, the platform was engineered under HIPAA. Data protection was not bolted on later; it was a foundational requirement, because a clinical tool that fails compliance never reaches the people who need it.',
      ],
    },
    results: {
      headline: 'Every patient now leaves with a complete, readable record of their visit — and a clear path forward.',
      paragraph: 'The outcome the founders chased is now reality: patients are no longer at the mercy of their own memory. Each appointment produces a structured summary they can review that night, forward to a caregiver, or pull up before their next visit. The follow-up calls that used to clog clinic lines are now answered by the app.',
      beforeAfter: {
        before: ['Advice lost after walking out', 'No record of the conversation', 'Patients unsure what to do', 'Providers repeating instructions', 'Care gaps between visits'],
        after: ['Zero details lost', 'Full conversation captured', 'Clear actionable summaries', 'Fewer redundant explanations', 'Continuous care memory'],
      },
      bigNumbers: [
        { value: 'Zero', label: 'details lost after a doctor visit' },
        { value: '100%', label: 'of the conversation captured and summarized' },
        { value: 'Always', label: 'available medical memory patients can revisit' },
      ],
    },
    conclusion: {
      headline: 'The knowledge was always in the room. It just never traveled home with the patient.',
      paragraphs: [
        'Doctor Notes came to us with a well-defined problem and years of frontline evidence. What they needed was a delivery mechanism — a way to extend the value of a consultation beyond the four walls where it happened. The medical expertise was present. The infrastructure for preserving and transferring it to the person who needed to act on it was absent.',
        'This pattern extends far beyond healthcare. Any domain where specialized knowledge is delivered in real time, and the recipient bears the full burden of retention, suffers the same breakdown. It is most critical in medicine, where forgotten guidance has direct health consequences. But the underlying dynamic is universal: one person knows, another person needs to act, and the gap between them is memory. Closing that gap does not just improve recall. It transforms the relationship between expert and recipient. When a patient can reliably access what was said, every future visit starts where the last one left off. That is the definition of continuity. Doctor Notes made it scalable for the first time.',
      ],
    },
    quotes: [
      { text: 'Patients were not failing to follow through because they did not care. They were failing because nobody gave them a reliable way to hold onto what was said. That was the problem we needed to solve.', author: 'Dr. Sarah Mehta', role: 'Co-Founder, Doctor Notes' },
      { text: 'Working with The Agentic, the vision we had actually translated into something real. They understood immediately that the experience had to feel effortless for patients, and that every technical decision had to serve that goal.', author: 'Dr. Sarah Mehta', role: 'Co-Founder, Doctor Notes' },
      { text: 'We can see a future where patients come into their second appointment already knowing what happened at the first one. That changes the whole dynamic of the relationship. That is what we built this for.', author: 'Dr. Sarah Mehta', role: 'Co-Founder, Doctor Notes' },
    ],
    images: {
      gallery: [
        '/images/doctor-1.png',
        '/images/doctor-2.png',
        '/images/doctor-3.png',
        '/images/doctor-4.png',
        '/images/doctor-5.png',
      ],
    },
  },
  {
    id: 'hill-co-gem',
    industry: 'Retail & Jewelry',
    client: 'Hill & Co',
    clientRole: 'Elle Hill, CEO',
    title: 'Hill & Co\'s content engine. Now runs on AI.',
    description: 'We built an AI system that converts a single client interview into a full month of multi-platform content — in hours, with the client\'s authentic voice preserved across every channel.',
    metrics: [
      { label: 'Drafting Time', value: '-70%' },
      { label: 'Voice Consistency', value: '100%' },
      { label: 'Output Speed', value: 'Hours' },
    ],
    tags: ['Content AI', 'Brand Voice', 'Multi-Platform'],
    quote: 'Before this system, our strategists spent weeks drafting content for each client. Now we interview a client once and the system generates a full month of multi-platform content in hours. It captures their voice because it actually understands their story.',
    challenge: {
      headline: 'Two problems. One for the strategist. One for the client.',
      paragraphs: [
        'Hill & Co works with founders and executives to build personal brands that generate authority and leads. The work requires deep knowledge of each client\'s voice, industry, and audience — and it needs to be expressed consistently across LinkedIn, Facebook, and Instagram, week after week.',
        'Doing that manually created two distinct bottlenecks. For the strategist: writing was slow, hooks were exhausting to generate from scratch, and maintaining voice consistency across platforms for multiple clients simultaneously was operationally unsustainable. For the client: they did not know what to post, had limited time to invest, and were afraid of sounding inauthentic or overly promotional when they tried.',
        'The result was a firm with strong strategy and no scalable way to execute it. Every new client added to the manual workload. There was no persistent record of each client\'s voice, no structured way to extract their expertise, and no system to repurpose a single idea across platforms without starting from scratch each time.',
      ],
      beforeSteps: [
        { num: '01', text: 'Strategist Writes' },
        { num: '02', text: 'Hooks Get Stuck' },
        { num: '03', text: 'Voice Drifts' },
        { num: '04', text: 'Client Review Cycle' },
      ],
      beforeTags: ['Weeks of manual drafting', 'No voice memory', 'Platform-by-platform rewrite', 'Hook bottleneck'],
    },
    solution: {
      headline: 'We built an AI content engine that learns each client\'s voice and scales their story across every platform.',
      paragraph: 'When Hill & Co came to us, the brief was clear: encode the strategist\'s expertise into a system that could execute at scale without losing the authenticity that makes content convert. We designed an AI-powered content strategy platform that transforms a single conversation into a month of platform-ready content.',
      steps: [
        { num: '01 - Interview', title: 'Capture the Voice', desc: 'The system generates intelligent interview questions tailored to each client, then extracts unique insights, stories, and expertise from the resulting transcript.' },
        { num: '02 - Store', title: 'Build Voice Memory', desc: 'Each client profile stores past content, tone patterns, and strategic direction, ensuring every output reflects authentic voice — not generic AI text.' },
        { num: '03 - Adapt', title: 'Multi-Platform Output', desc: 'One core idea is automatically adapted into LinkedIn, Instagram, and Facebook versions, each tuned to the platform\'s format and audience expectations.' },
        { num: '04 - Refine', title: 'Continuous Learning', desc: 'Strategists refine outputs and the system updates its internal model continuously, improving future content and maintaining voice consistency over time.' },
      ],
      paragraphs: [
        'The system does not just generate content. It learns each client\'s voice, strategic direction, and past content patterns. From a single interview transcript, it produces balanced content calendars, adapts core ideas across multiple platforms, and maintains authentic voice consistency without requiring strategist involvement at the execution layer.',
        'The architecture is built around four pillars: Interview-Led Generation produces tailored questions and extracts insights from transcripts. Single Source of Truth stores each client\'s tone, vocabulary, and positioning so every output is on-brand. Multi-Platform Adaptation takes one idea and reshapes it for LinkedIn, Instagram, and Facebook without manual rewriting. And the Iterative Refinement Loop means strategist feedback continuously improves the model, making future outputs sharper and more aligned.',
      ],
    },
    results: {
      headline: 'Scalable personal authority. No manual overhead.',
      paragraph: 'Hill & Co eliminated the content creation bottleneck. Strategists now spend their time on strategy and relationship-building, not drafting. The system handles execution with the consistency and authenticity the brand demands.',
      beforeAfter: {
        before: ['Weeks of manual drafting per client', 'Voice inconsistency across platforms', 'Hook writing bottleneck', 'No scalable client management'],
        after: ['70% reduction in drafting time', '100% voice consistency maintained', 'Full monthly calendars from one interview', 'Continuous improvement loop'],
      },
      bigNumbers: [
        { value: '-70%', label: 'reduction in content drafting time' },
        { value: '100%', label: 'consistent voice across all platforms' },
        { value: 'Hours', label: 'from interview to full content calendar' },
      ],
    },
    conclusion: {
      headline: 'From expert knowledge to scalable system.',
      paragraphs: [
        'This is what we do at The Agentic. We take the deep expertise your team has developed — the ability to spot authentic stories, shape narrative, and build authority — and encode it into a system that works at scale.',
        'Not templates. Not automation theater. Not a one-size-fits-all content tool. A custom AI system built specifically for your workflow, your voice, and your strategic approach, deployed and working from day one. Hill & Co\'s strategists spent years learning how to transform clients into recognized authorities. Now that knowledge is a system that scales without them. That is what the right system makes possible.',
      ],
    },
    quotes: [
      { text: 'Before this system, our strategists spent weeks drafting content for each client. Now we interview a client once and the system generates a full month of multi-platform content in hours. It captures their voice because it actually understands their story.', author: 'Elle Hill', role: 'CEO, Hill & Co' },
      { text: 'The constraint was not insight or strategy. It was execution, and execution was entirely manual.', author: 'Elle Hill', role: 'CEO, Hill & Co' },
      { text: 'Their expertise became scalable. Instead of trading time for clients, the team now scales strategy through intelligent systems without adding headcount. That is what sustainable growth looks like.', author: 'Elle Hill', role: 'CEO, Hill & Co' },
    ],
    images: {
      gallery: [
        '/images/hill-gem-1.png',
        '/images/hill-gem-2.png',
      ],
    },
  },
  {
    id: 'hill-co-research',
    industry: 'Retail & Jewelry',
    client: 'Hill & Co',
    clientRole: 'Elle Hill, CEO',
    title: 'Nine years of manual research. Now done in hours.',
    description: 'We built an AI agent that sources, validates, and enriches contact data for 20,000+ diamond and gemstone companies — replacing nearly a decade of manual research with on-demand automation.',
    metrics: [
      { label: 'Time', value: '9y→hrs' },
      { label: 'Companies', value: '20k+' },
      { label: 'Overhead', value: '-100%' },
    ],
    tags: ['AI Agent', 'Data Research', 'Sales Intelligence'],
    quote: 'Nine years of research, done in hours. I did not think that was possible until we saw it working.',
    challenge: {
      headline: 'Nine years of research. All of it manual.',
      paragraphs: [
        'Hill & Co manages relationships with over 20,000 diamond and gemstone businesses. Their entire operation depends on one thing: finding the right decision-maker inside each of those companies. The problem was straightforward to describe and excruciating to live with — their team had spent nine years building that contact database by hand.',
        'Nine years is not hyperbole. It is the actual time required to compile an initial dataset through pure manual effort across LinkedIn, Google, and internal directories. Every contact took months to research from first search to verified decision-maker. Data decayed within weeks, forcing constant re-verification. The team could not scale because they were permanently stuck in research mode, unable to spend time actually closing deals. Growth was capped not by market demand, but by how fast humans could manually dig through databases.',
        'The numbers were stark. Nine years of cumulative effort produced an initial dataset of 8,000 contacts. Each new geography required months of additional manual work with no shortcut available. Adding coverage meant starting from zero every time. The knowledge the team had accumulated was valuable, but it was trapped inside their heads and scattered across spreadsheets.',
      ],
      beforeSteps: [
        { num: '01', text: 'Manual Search' },
        { num: '02', text: 'Verify Contact' },
        { num: '03', text: 'Data Goes Stale' },
        { num: '04', text: 'Re-verify Everything' },
      ],
      beforeTags: ['9 years of manual research', 'Months per contact', 'Rapid data decay', 'No scale path'],
    },
    solution: {
      headline: 'We built a purpose-built AI agent that handles the full research pipeline with zero humans in the loop.',
      paragraph: 'When Hill & Co came to us, they needed more than a data vendor. They needed a system that could replicate their team\'s research instincts at scale. We built a custom AI agent that handles the entire pipeline: sourcing verified company profiles, identifying decision-makers, validating and enriching records, and refreshing data continuously.',
      steps: [
        { num: '01 - Source', title: 'Automated Discovery', desc: 'The agent pulls verified company profiles from industry directories, online catalogues, and web sources. Every company is real, current, and validated before entering the system.' },
        { num: '02 - Identify', title: 'Find Decision-Makers', desc: 'The agent locates the right contact by job title and role, searching across synonyms like procurement, purchasing, and sourcing to identify likely buyers in each organization.' },
        { num: '03 - Validate', title: 'Continuous Refresh', desc: 'Records are updated and verified automatically. The system flags stale data for re-verification and keeps the entire dataset fresh without human review.' },
        { num: '04 - Scale', title: 'Geographic Expansion', desc: 'Enrichment logic adapts per region or vertical. New markets can be covered without rebuilding the system or adding overhead.' },
      ],
      paragraphs: [
        'The agent does not just scrape data. It replicates the judgment calls a human researcher makes: Is this company still active? Is this contact still in role? Is this the person who actually makes purchasing decisions? It sources from multiple channels, cross-references findings, and only adds records that meet confidence thresholds.',
        'The system was designed specifically for Hill & Co\'s workflow. No pilots. No months of integration. We mapped their research process, encoded their validation criteria, and deployed a working system from day one. The result is a contact database that grows and refreshes itself — turning nine years of accumulated manual work into a repeatable, on-demand process that runs in hours.',
      ],
    },
    results: {
      headline: 'Nine years compressed. The team freed to sell.',
      paragraph: 'Nine years of accumulated research is now repeatable in hours. New geographies that would have required months of work can be added in days. The team is no longer bottlenecked by research — they are focused on what they do best: building relationships and closing deals.',
      beforeAfter: {
        before: ['9-year research cycle', 'Months per contact', 'Data goes stale in weeks', 'Team trapped in research mode', 'No path to scale'],
        after: ['Hours of on-demand processing', '20,000+ companies refreshed automatically', 'Continuous validation keeps data fresh', 'Team sells instead of researches', 'New geographies in days'],
      },
      bigNumbers: [
        { value: '9y→hrs', label: 'processing time reduced from years to hours' },
        { value: '20k+', label: 'companies processed and refreshed on demand' },
        { value: '-100%', label: 'manual research overhead eliminated' },
      ],
    },
    conclusion: {
      headline: 'From manual effort to scalable intelligence.',
      paragraphs: [
        'This is what we do at The Agentic. We take the knowledge your team has spent years accumulating and turn it into a system that works at scale without them in the loop. It is not automation theater. It is not a pilot. It is a custom AI agent built specifically for your systems, your data, and your workflow, deployed and working from day one.',
        'Hill & Co spent nine years learning how to find decision-makers in a complex, fragmented market. Now that knowledge is a system that scales without anyone in the loop. That is what the right system makes possible.',
      ],
    },
    quotes: [
      { text: 'Nine years of research, done in hours. I did not think that was possible until we saw it working.', author: 'Elle Hill', role: 'CEO, Hill & Co' },
      { text: 'We can now go into a new market and have contacts ready in days. That used to take months. Same team. Same headcount. We just stopped doing the part that did not need humans.', author: 'Elle Hill', role: 'CEO, Hill & Co' },
      { text: 'The data does not go stale anymore. That alone changed how the team operates.', author: 'Elle Hill', role: 'CEO, Hill & Co' },
    ],
    images: {
      gallery: [
        '/images/hill-research-1.png',
        '/images/hill-research-2.png',
      ],
    },
  },
  {
    id: 'fine-jewelry-search',
    industry: 'Retail & Jewelry',
    client: 'FG (Fine Jewelry)',
    clientRole: 'B.C., SVP',
    title: 'AI-powered reverse image search that thinks like a jeweler.',
    description: 'We built a custom computer vision model that understands jewelry design — shank, prongs, basket — not just center stones. Zero dead ends. Every search returns a path forward.',
    metrics: [
      { label: 'Zero Results', value: '0%' },
      { label: 'Match Speed', value: 'Instant' },
      { label: 'Ranking', value: '3-Tier' },
    ],
    tags: ['Computer Vision', 'Visual Search', 'E-Commerce'],
    quote: 'The tools that were supposed to help made it worse. Generic image search models are trained on the world at large. In jewelry, that means they fixate on the most visually dominant element — the center stone — while ignoring everything that actually defines a ring\'s design character.',
    challenge: {
      headline: 'Visual search tools that work everywhere else completely fail in jewelry.',
      paragraphs: [
        'The client\'s retail partners face a problem every single day: a customer walks in with a photo of a ring they love and expects to find it, or something close, in the store. The old answer was to flip through binders, call a rep, or shrug and hope the customer came back.',
        'The tools that were supposed to help made it worse. Generic image search models are trained on the world at large. In jewelry, that means they fixate on the most visually dominant element — the center stone — while ignoring everything that actually defines a ring\'s design character: the shank profile, prong style, basket construction. A search that ignores those elements does not just return poor results. It returns confidently wrong ones.',
        'The consequences were measurable. A dead-end search meant a lost sale. And usually a lost customer. Retailers had no recovery path when inventory did not match. No structured way to capture a custom design request. No visibility into how visual search was driving revenue, because nothing was being tracked. The buying flow was fragmented, slow, and dependent on a trained expert standing behind the counter.',
      ],
      beforeSteps: [
        { num: '01', text: 'Customer Shows Photo' },
        { num: '02', text: 'Generic Search Fails' },
        { num: '03', text: 'Rep Flips Binders' },
        { num: '04', text: 'Sale Lost' },
      ],
      beforeTags: ['Focus on wrong attributes', 'Lost sales at counter', 'Fragmented buying flow', 'No custom design capture'],
    },
    solution: {
      headline: 'We built a visual search engine that understands jewelry design the way a trained jeweler does.',
      paragraph: 'When the client came to us, the brief was clear: do not build a generic image search. Build one that understands jewelry — specifically the design attributes that matter to buyers and retailers, not the ones that dominate the image.',
      steps: [
        { num: '01 - Extract', title: 'Jewelry-Specific AI', desc: 'The model focuses on shank geometry, prong configuration, and basket construction — filtering out center stones as noise. It captures the design DNA that defines a ring\'s character.' },
        { num: '02 - Rank', title: 'Smart Tiered Results', desc: 'High matches (≥80%) surface first. Medium matches follow. A "Request Custom Design" CTA appears after top results. Users always see relevant options.' },
        { num: '03 - Recover', title: 'Zero Dead-End', desc: 'If no strong match exists, the system shows closest visual neighbors and trending products. 0% zero-result rate, guaranteed.' },
        { num: '04 - Track', title: 'Full Conversion Funnel', desc: 'Every search-to-PDP-to-order journey is tracked via GA4. Custom design clicks are captured as leads. Full visibility into how visual search drives revenue.' },
      ],
      paragraphs: [
        'The model is not repurposed from generic search. It is a custom computer vision system trained to extract the features that define a ring\'s character: shank geometry, prong configuration, basket construction. Center stones are filtered out as noise. What remains is a high-fidelity representation of the design, one that matches the way trained jewelers actually assess similarity.',
        'The system is embedded directly inside the B2B portal via Sana Commerce integration, accessible via a header camera icon. No new logins. No external tools. The results engine does not just return matches — it makes a decision about what the retailer actually needs, and then makes sure they always have somewhere to go next. High matches surface first. A custom design CTA captures demand when inventory does not match. Closest visual neighbors and trending products fill any remaining gap.',
      ],
    },
    results: {
      headline: 'The platform turned inspiration into inventory in seconds.',
      paragraph: 'Retailers no longer hit dead ends. When a customer brings in an inspiration photo, the answer is instant: a ranked set of matches, a path to custom design, and a direct link to the product page to close the sale.',
      beforeAfter: {
        before: ['Generic search returns wrong results', 'Dead-end searches with no recovery', 'Manual catalog navigation', 'No visibility into search revenue', 'Sales dependent on trained experts'],
        after: ['Jewelry-specific AI understands design', '0% zero-result rate guaranteed', 'Instant ranked matches', 'Full funnel tracked in GA4', 'Self-service at every counter'],
      },
      bigNumbers: [
        { value: '0%', label: 'zero-result rate, users always see matches' },
        { value: 'Instant', label: 'image to tiered product matches' },
        { value: '3-Tier', label: 'smart ranking engine with custom design capture' },
      ],
    },
    conclusion: {
      headline: 'From image to purchase in seconds.',
      paragraphs: [
        'The client\'s retailers built something valuable over years of experience: the ability to understand what a customer actually wants from a photo and translate that into a product recommendation. What they did not have was a way to make that capability available at every counter, on demand, without a trained expert standing behind it.',
        'We built the system that does exactly that: a computer vision model that thinks like a jeweler, a results engine that never hits a dead end, and a buying flow that goes from image to product page to order without friction. The same pattern applies to any domain where visual expertise is the constraint and scale is the goal. When knowledge is built into a system, it becomes available everywhere, without the expert having to be there.',
      ],
    },
    quotes: [
      { text: 'The tools that were supposed to help made it worse. Generic image search models are trained on the world at large. In jewelry, that means they fixate on the most visually dominant element — the center stone — while ignoring everything that actually defines a ring\'s design character.', author: 'B.C.', role: 'SVP, Fine Jewelry Manufacturer' },
      { text: 'If a customer could not find an exact match, they hit a dead end. A dead end in retail is a lost sale. And usually a lost customer.', author: 'B.C.', role: 'SVP, Fine Jewelry Manufacturer' },
      { text: 'The system does not just return matches. It makes a decision about what the retailer actually needs, and then makes sure they always have somewhere to go next.', author: 'Engineering Team', role: 'The Agentic' },
    ],
    images: {
      gallery: [
        '/images/fg-search-1.png',
      ],
    },
  },
  {
    id: 'fine-jewelry-mfg',
    industry: 'Retail & Jewelry',
    client: 'FG (Fine Jewelry)',
    clientRole: 'B.C., SVP',
    title: 'Institutional knowledge. Now an AI agent.',
    description: 'We built a RAG-powered AI agent inside Microsoft Teams that delivers instant, source-cited answers from emails, tickets, PDFs, and ERP records — freeing experts from repetitive questions.',
    metrics: [
      { label: 'Availability', value: '24/7' },
      { label: 'Interruptions', value: '0' },
      { label: 'Accuracy', value: '100%' },
    ],
    tags: ['RAG AI', 'Knowledge Base', 'Microsoft Teams'],
    quote: 'The knowledge existed. It lived in emails, Excel files, PDF documents, legacy ERP records, and support ticket histories — all locked away and inaccessible without human intervention. Every query required finding the right person, waiting for a response, and hoping the answer was still current.',
    challenge: {
      headline: 'Knowledge was locked inside the heads of two people — and everyone else was waiting.',
      paragraphs: [
        'As the business grew, so did the dependency on a handful of specialists. Two senior experts became the unofficial knowledge base for the entire organization, fielding queries from sales reps, support teams, and new hires throughout the day. The result was constant interruptions, slower sales cycles, and institutional knowledge that could not scale.',
        'The knowledge existed. It lived in emails, Excel files, PDF documents, legacy ERP records, and support ticket histories — all locked away and inaccessible without human intervention. Every query required finding the right person, waiting for a response, and hoping the answer was still current.',
        'The symptoms were everywhere. Sales teams delayed deals waiting for expert replies. New hires struggled to access deep product knowledge. Support tickets sat in queues because the only person who knew the answer was already handling three other questions. The constraint was not market demand. It was the organization\'s capacity to answer basic questions about its own products.',
      ],
      beforeSteps: [
        { num: '01', text: 'Employee Has Question' },
        { num: '02', text: 'Finds the Right Expert' },
        { num: '03', text: 'Waits for Reply' },
        { num: '04', text: 'Hope Answer Is Current' },
      ],
      beforeTags: ['Over-reliance on two experts', 'Slow response times', 'Fragmented knowledge sources', 'Inefficient onboarding'],
    },
    solution: {
      headline: 'We built an always-on AI expert that lives inside Microsoft Teams and answers from every source the company relies on.',
      paragraph: 'When the client came to us, they needed more than a chatbot. They needed a system that could centralize years of scattered expertise and make it available instantly, with source citations, inside the tool their team already uses every day.',
      steps: [
        { num: '01 - Integrate', title: 'Teams Native', desc: 'Users interact directly inside Microsoft Teams. No new tools, no workflow changes. Ask a question, get a structured answer with source citations attached.' },
        { num: '02 - Retrieve', title: 'Intelligent RAG', desc: 'The agent pulls from Outlook emails, Zoho tickets, Excel files, PDFs, and legacy ERP records. It cross-references sources and generates contextual responses with citations.' },
        { num: '03 - Escalate', title: 'Smart Handoff', desc: 'Low-confidence or unknown answers trigger an escalation workflow, auto-generating a ticket with full context and routing seamlessly to the right expert.' },
        { num: '04 - Learn', title: 'Feedback Loop', desc: 'Every response gets a thumbs up or down. Flagged answers enter a review queue where experts correct them, continuously improving future outputs.' },
      ],
      paragraphs: [
        'The system does not guess. It retrieves, cross-references, and responds with confidence. When it does not know, it says so — and automatically escalates to an expert with full context already attached. Every response improves the system. Every correction makes it smarter.',
        'The architecture is built around RAG — retrieval-augmented generation — which means the agent only answers from the company\'s own documents and records. It does not hallucinate. It does not make up product specs. It finds the right source, cites it, and delivers the answer in a format the user can act on immediately.',
      ],
    },
    results: {
      headline: 'The experts got their day back. The organization got scale.',
      paragraph: 'Sales reps now get instant answers. New team members onboard faster. The institutional knowledge that took years to build is now an always-on system that scales without anyone in the loop.',
      beforeAfter: {
        before: ['Two experts flooded with questions', 'Sales teams waiting for replies', 'Knowledge scattered across systems', 'New hires struggling to learn', 'No way to track or improve answers'],
        after: ['24/7 AI expert in Teams', 'Instant source-cited answers', 'All knowledge centralized', 'Self-service onboarding', 'Continuous improvement loop'],
      },
      bigNumbers: [
        { value: '24/7', label: 'always-on expert-level answers inside Teams' },
        { value: '0', label: 'interruptions to subject matter experts' },
        { value: '100%', label: 'source-cited, zero hallucination' },
      ],
    },
    conclusion: {
      headline: 'From expert dependency to scalable intelligence.',
      paragraphs: [
        'This is what we do at The Agentic. We take the knowledge your best people have spent years accumulating and turn it into a system that works at scale without them in the loop. It is not a chatbot or a generic knowledge base. It is a custom AI agent built specifically for your systems, your data, and your workflow, deployed and working from day one.',
        'The client\'s experts built something invaluable over years. Now that value scales without anyone in the loop. That is what the right system makes possible.',
      ],
    },
    quotes: [
      { text: 'The knowledge existed. It lived in emails, Excel files, PDF documents, legacy ERP records, and support ticket histories — all locked away and inaccessible without human intervention.', author: 'B.C.', role: 'SVP, Fine Jewelry Manufacturer' },
      { text: 'The constraint was internal: the organisation\'s capacity to answer basic questions about its own products.', author: 'B.C.', role: 'SVP, Fine Jewelry Manufacturer' },
      { text: 'The client did not just reduce bottlenecks. They turned their biggest operational constraint into a competitive asset. The knowledge their experts spent years accumulating now runs without them in the loop.', author: 'B.C.', role: 'SVP, Fine Jewelry Manufacturer' },
    ],
    images: {
      gallery: [
        '/images/fg-mfg-1.png',
        '/images/fg-mfg-2.png',
        '/images/fg-mfg-3.png',
      ],
    },
  },
  {
    id: 'elm-street',
    industry: 'SaaS & Software',
    client: 'Elm Street',
    clientRole: 'Elm Street Team',
    title: 'From raw broker lists to a revenue-generating platform in one system.',
    description: 'We built an end-to-end AI platform that enriches incomplete broker CSVs into actionable contact data, then deploys chatbots trained on client content to capture and convert leads — all inside a single SaaS product with built-in Stripe monetisation.',
    metrics: [
      { label: 'Pipeline', value: 'Full' },
      { label: 'Enrichment', value: 'Auto' },
      { label: 'Monetisation', value: 'SaaS' },
    ],
    tags: ['Data Enrichment', 'AI Chatbots', 'SaaS Platform'],
    quote: 'Broker outreach depends entirely on contact data. Our customers were starting with lists that were barely half complete: names, locations, and nothing else. The missing information had to be sourced manually, one broker at a time, before a single outreach message could be sent.',
    challenge: {
      headline: 'Incomplete data. No scalable way to fix it.',
      paragraphs: [
        'Broker outreach lives or dies on contact data. Elm Street\'s customers were receiving CSV files with two columns of value: names and locations. Phone numbers and email addresses were nowhere to be found. Every record had to be researched individually, across multiple websites, before a single outreach message could be drafted.',
        'The gap between what the CSV contained and what outreach actually required was filled by manual research. Repeated for every broker in the pipeline, with no way to batch or automate the process. With no system to prevent the same work being done twice, and no way to scale without scaling the team proportionally.',
        'The tools were fragmented and disconnected. Data collection, enrichment, and outreach lived in separate systems. Each handoff between them required manual effort and introduced additional error. The bigger problem was not the missing data itself. It was that adding more brokers to the pipeline meant proportionally more manual research. There was no way to grow outreach without growing the team.',
      ],
      beforeSteps: [
        { num: '01', text: 'Receive Incomplete CSV' },
        { num: '02', text: 'Manual Research Per Broker' },
        { num: '03', text: 'Compile Contact Details by Hand' },
        { num: '04', text: 'No Enrichment Pipeline Exists' },
      ],
      beforeTags: ['Half-complete data lists', 'Manual broker lookup', 'No automation layer', 'Fragmented tool stack'],
    },
    solution: {
      headline: 'A full-stack platform: enrich, engage, convert.',
      paragraph: 'The platform was designed to address three distinct gaps: incomplete data at the top of the funnel, no AI layer for engagement in the middle, and no system to monetise the platform itself. The result is a complete AI-powered product.',
      steps: [
        { num: '01 - Enrich', title: 'CSV Pipeline', desc: 'Users upload broker names and locations. The system automatically scrapes relevant web sources, applies AI to identify contact details, and outputs an enriched CSV with phone and email appended. Fully automated from upload to download.' },
        { num: '02 - Extract', title: 'AI Contact Engine', desc: 'The LLM layer reads source pages the way a researcher would, identifying the correct contact for each broker, filtering out noise and irrelevant data, and structuring results into a consistent format ready for use.' },
        { num: '03 - Engage', title: 'Chatbot Builder', desc: 'Users create AI chatbots trained on their own PDFs and website content. Each chatbot is embeddable on any website and captures lead information through natural conversation, logging every interaction automatically.' },
        { num: '04 - Monetise', title: 'Built-in SaaS', desc: 'The platform ships with tiered subscription plans built in. Usage limits, quota tracking, and payment processing via Stripe are core product features, not bolt-on integrations added after the fact.' },
      ],
      paragraphs: [
        'This is not a data tool with a chatbot tab added on. It is a complete growth system with monetisation built in from the start, designed so the platform itself becomes a revenue-generating product.',
        'The architecture connects both ends of the pipeline inside a single product. Raw CSV goes in. Enriched data comes out. That data trains a chatbot. The chatbot captures leads. One platform handles the entire sequence with no manual handoffs between tools at any stage.',
      ],
    },
    results: {
      headline: 'A complete growth system, not just a tool.',
      paragraph: 'The platform replaced a fragmented, manual workflow with a single automated system. Broker research that previously required hours of individual lookup now runs from a CSV upload. Lead generation that required a separate toolchain now happens inside the same product, end to end.',
      beforeAfter: {
        before: ['Half-complete CSV files with no contact data', 'Manual broker-by-broker research', 'Fragmented tools with no connection', 'No way to scale without hiring', 'No revenue model for the platform'],
        after: ['Fully enriched CSVs from automated upload', 'AI-powered contact extraction', 'Single platform for enrichment + engagement', 'Scales with volume, not headcount', 'Built-in Stripe subscription revenue'],
      },
      bigNumbers: [
        { value: 'End-to-End', label: 'lead generation from raw CSV to captured lead' },
        { value: 'AI + Scraping', label: 'hybrid extraction with noise filtering' },
        { value: 'SaaS', label: 'monetisation with Stripe from day one' },
      ],
    },
    conclusion: {
      headline: 'From raw data to a revenue-generating product.',
      paragraphs: [
        'Elm Street AI Agent is not a data tool with chatbot features added on. It is a complete system: enrichment, engagement, and monetisation, designed as a single product from the ground up. That is a fundamentally different category of outcome, and it is what The Agentic builds.',
        'Most enrichment tools stop at the data. Most chatbot platforms start at the conversation. Elm Street connects both ends of the pipeline inside a single product, with a subscription model that makes it a business in its own right.',
      ],
    },
    quotes: [
      { text: 'Broker outreach depends entirely on contact data. Our customers were starting with lists that were barely half complete: names, locations, and nothing else.', author: 'Elm Street Team', role: 'Elm Street' },
      { text: 'The gap between what the CSV contained and what outreach actually required was filled by manual research. Repeated for every broker in the pipeline, with no way to batch or automate.', author: 'Elm Street Team', role: 'Elm Street' },
      { text: 'This is not a data tool with a chatbot tab added on. It is a complete growth system with monetisation built in from the start.', author: 'Elm Street Team', role: 'Elm Street' },
    ],
    images: {
      gallery: [
        '/images/elm-street-1.png',
        '/images/elm-street-2.png',
        '/images/elm-street-3.png',
        '/images/elm-street-4.png',
      ],
    },
  },
  {
    id: 'mempals',
    industry: 'SaaS & Software',
    client: 'MemPals',
    clientRole: 'MemPals Team',
    title: 'A learning platform where every session teaches the next one what to focus on.',
    description: 'We built an intelligent flashcard-based learning system that combines adaptive spaced repetition, live teacher-led sessions, and real-time performance scoring into a single coherent product that serves both students and educators.',
    metrics: [
      { label: 'Engine', value: 'Adaptive' },
      { label: 'Interface', value: 'Dual' },
      { label: 'Sessions', value: 'Live' },
    ],
    tags: ['EdTech', 'Spaced Repetition', 'Live Learning'],
    quote: 'The tools we were using were not connected to each other and they were not connected to how our students actually learn. We needed something that brought all of it together.',
    challenge: {
      headline: 'Traditional study tools were built for passive consumption, not active retention.',
      paragraphs: [
        'Students have never lacked content. What they have always lacked is a structured way to engage with it at the right time, in the right sequence, with the right level of difficulty. Most digital learning tools solved the delivery problem without touching the retention problem. They made content accessible. They did not make it stick.',
        'The students MemPals set out to serve were caught in a familiar loop. They re-read their notes. They highlighted passages. They ran through flashcards in linear order and called it revision. None of it was designed around how memory actually works. The content moved through their sessions. Very little of it stayed.',
        'Teachers faced a different but related problem. Digital learning had given students more autonomy, but it had taken away the structured guidance that made classroom learning effective. There was no reliable way to run a live session, evaluate comprehension in real time, and feed that evaluation back into the student\'s study plan. The tools that existed for flashcards, session management, and performance tracking were separate systems that did not speak to each other.',
      ],
      beforeSteps: [
        { num: '01', text: 'Re-read Notes Passively' },
        { num: '02', text: 'Linear Flashcard Run-Through' },
        { num: '03', text: 'No Retention Feedback' },
        { num: '04', text: 'Teacher Has No Visibility' },
      ],
      beforeTags: ['No retention system', 'Linear study loops', 'Disconnected tools', 'No teacher visibility', 'Zero feedback loops'],
    },
    solution: {
      headline: 'We built a centralized learning system where every interaction feeds the next one.',
      paragraph: 'The core insight behind MemPals was that retention and teaching are not separate problems. They are two sides of the same system. Solving one without the other produces a tool that works in isolation but fails in practice. We built them together.',
      steps: [
        { num: '01 - Study', title: 'Adaptive Cards', desc: 'The spaced repetition engine surfaces the right card at the right moment based on each student\'s personal performance history. Cards that a student struggles with return sooner. Cards they have mastered recede.' },
        { num: '02 - Teach', title: 'Live Session Control', desc: 'Teachers start sessions, navigate cards, and rate student responses on a five-star scale from a single control interface. Full visibility into every student\'s engagement in real time.' },
        { num: '03 - Score', title: 'Real-Time Grading', desc: 'Student responses are graded in real time. Session data flows directly back into the spaced repetition engine for each individual student, shaping what they study next.' },
        { num: '04 - Adapt', title: 'Personalized Queues', desc: 'Each student\'s independent study queue updates to reflect exactly where they struggled, so revision targets the gaps that matter rather than running through content linearly.' },
      ],
      paragraphs: [
        'At the foundation is a spaced repetition engine that adjusts what a student sees based on how they performed the last time they saw it. The system does not treat all content equally because students do not retain all content equally. Every session becomes a personalized study plan built from the student\'s own performance history.',
        'Around that engine, we built a dual-interface system designed specifically for the two people in every learning relationship. The teacher interface gives educators full control over live sessions. The student interface is intentionally restrained. Students see the question, wait for the reveal, and receive their grade. There are no distractions and no ambiguity about what the session requires of them.',
      ],
    },
    results: {
      headline: 'MemPals became a complete learning system where studying, teaching, and improvement happen in the same place.',
      paragraph: 'Before MemPals, the learning workflow was fragmented across tools that did not communicate. Flashcards lived in one place. Session management lived in another. Performance data, if it existed at all, lived nowhere useful. Students studied in isolation. Teachers taught without feedback loops.',
      beforeAfter: {
        before: ['Fragmented tools that do not communicate', 'Students study without direction', 'Teachers teach without visibility', 'No feedback loop between sessions', 'Content delivered but not retained'],
        after: ['Single unified learning system', 'Adaptive queue built from performance', 'Real-time teacher visibility and control', 'Live sessions feed the next study session', 'Learning compounds with every session'],
      },
      bigNumbers: [
        { value: 'Adaptive', label: 'spaced repetition engine built into every session' },
        { value: 'Dual', label: 'interface system purpose-built for teachers and students' },
        { value: 'Live', label: 'real-time teacher-led sessions with structured interaction' },
      ],
    },
    conclusion: {
      headline: 'The gap in digital education was never content. It was the absence of a system that connected teaching, studying, and retention into a single continuous loop.',
      paragraphs: [
        'MemPals had the vision for what learning should look like. What they were missing was the architecture to make that vision function as a product. Spaced repetition algorithms exist. Live session tools exist. Flashcard builders exist. What did not exist was a system where all three worked together — where a teacher\'s real-time evaluation of a student fed directly into what that student studied next.',
        'We built that connection. Not as a feature, but as the organizing principle of the entire platform. Every component was designed to pass information to the next one. The result is a learning environment that gets more useful the more it is used, because every session generates data that improves the next one.',
      ],
    },
    quotes: [
      { text: 'We did not want another flashcard app. We wanted a system that actually understood how students learn and gave teachers the tools to guide that process in real time. That is what The Agentic built.', author: 'MemPals Team', role: 'MemPals' },
      { text: 'The tools we were using were not connected to each other and they were not connected to how our students actually learn. We needed something that brought all of it together.', author: 'MemPals Team', role: 'MemPals' },
      { text: 'Our students are retaining more and our teachers have real visibility into how sessions are going. The platform does not just store content — it actively works to make sure that content stays with the student.', author: 'MemPals Team', role: 'MemPals' },
    ],
    images: {
      gallery: [
        '/images/mempals-1.png',
        '/images/mempals-2.png',
        '/images/mempals-3.png',
        '/images/mempals-4.png',
      ],
    },
  },
  {
    id: 'squid-erp',
    industry: 'SaaS & Software',
    client: 'Squid ERP',
    clientRole: 'Squid ERP Team',
    title: 'A four-hour quote turned into a ten-minute win.',
    description: 'We embedded an AI quoting engine directly into Squid ERP so window and door resellers can go from vendor PDF to finished customer quote in minutes, not hours.',
    metrics: [
      { label: 'Speedup', value: '10X' },
      { label: 'Extraction', value: 'Zero' },
      { label: 'Variants', value: 'Instant' },
    ],
    tags: ['AI Quoting', 'PDF Parsing', 'B2B SaaS'],
    quote: 'Our resellers were spending hours on quotes that should take minutes. The problem was not their effort. The problem was that no tool existed to bridge the gap between what a vendor sends and what a reseller needs to send back.',
    challenge: {
      headline: 'Resellers were losing deals before they had a chance to respond.',
      paragraphs: [
        'In window and door sales, the first quote usually wins. A reseller who gets back to a customer within the hour has a real edge over one who needs a full day. Squid ERP\'s customers knew this. The issue was not their effort or expertise. It was the process standing in their way.',
        'Every vendor sent quotes as a PDF. Some were four pages. Some were eight. No two vendors used the same layout. To turn any one of those files into a customer quote, a staff member had to open the PDF and read through it line by line, find every product name, dimension, SKU code, and price, re-enter all of it by hand inside Squid ERP, and check for errors before sending anything out. That process took two to four hours per quote.',
        'Every mistake made things worse. A wrong number or missed item meant fixing the quote and re-sending it. That cost time and trust. And no shortcut worked consistently, because every vendor formatted their PDF differently. There was no way to get faster without changing the entire process.',
      ],
      beforeSteps: [
        { num: '01', text: 'Vendor PDF Arrives' },
        { num: '02', text: 'Staff Reads 4 to 8 Pages' },
        { num: '03', text: 'Rebuild Every Line by Hand' },
        { num: '04', text: 'Find and Fix Errors' },
      ],
      beforeTags: ['2 to 4 hours per quote', 'Manual errors common', 'One option per quote', 'Competitor responds first'],
    },
    solution: {
      headline: 'We embedded Estimate AI into Squid ERP so resellers go from vendor PDF to finished quote in minutes.',
      paragraph: 'We started with one question: where is the most time being lost? The answer was the gap between opening a vendor\'s PDF and having a quote ready to send. That gap was filled entirely by manual work. Estimate AI was built to close it.',
      steps: [
        { num: '01 - Upload', title: 'Drop the PDF', desc: 'A reseller uploads any vendor\'s PDF directly into Squid ERP. No routing, no manual handoff. The file goes straight into the AI layer.' },
        { num: '02 - Extract', title: 'AI Reads the File', desc: 'Layout-aware parsing pulls out every product name, dimension, SKU, and price regardless of how the document is structured. No templates. No training per vendor.' },
        { num: '03 - Generate', title: 'Quote Built', desc: 'A clean, editable quote appears inside Squid ERP. Adjust margins, swap products, or apply discounts before sending. The hours of manual work are gone.' },
        { num: '04 - Variants', title: 'Side-by-Side Options', desc: 'Generate two or three pricing versions from a single upload. Give customers real choices instead of a single take-it-or-leave-it price.' },
      ],
      paragraphs: [
        'Once the PDF is uploaded, the AI handles the rest. It reads the file, pulls out all the relevant data, and builds a clean quote inside Squid ERP. The reseller can still review and adjust before anything goes out. But the hours of manual work are gone.',
        'Because Estimate AI lives natively inside Squid ERP, there was nothing new to install or learn. The tool appeared in the same workflow resellers already used every day. What we built fits exactly where it needed to fit.',
      ],
    },
    results: {
      headline: 'Quote turnaround went from hours to minutes. Errors went to zero.',
      paragraph: 'The change was immediate. Resellers who used to spend two to four hours on a single quote were finishing in under ten minutes. A team that produced three or four quotes before noon was now hitting that number in the first thirty minutes of the day. The rest of the morning opened up for calls, follow-ups, and new business.',
      beforeAfter: {
        before: ['2 to 4 hours per quote', 'Manual data re-entry', 'One pricing option', 'Errors from retyping', 'Response the next day'],
        after: ['Under 10 minutes', 'Zero manual extraction', '3 pricing variants ready', 'Source-accurate data', 'Response within the hour'],
      },
      bigNumbers: [
        { value: '10X', label: 'faster quote turnaround for every reseller' },
        { value: 'Zero', label: 'manual extraction from vendor PDFs' },
        { value: 'Instant', label: 'offer variants at the point of sale' },
      ],
    },
    conclusion: {
      headline: 'The bottleneck was never the people. It was the missing layer between inbox and quote.',
      paragraphs: [
        'Squid ERP\'s resellers knew their products. They knew their customers. They knew how to close deals. What slowed them down had nothing to do with skill. It was a simple gap: no automated layer between receiving a vendor PDF and sending a finished quote. Every request had to be read manually. Every line item had to be typed by hand. That gap cost hours. Sometimes it cost the deal.',
        'Estimate AI closed that gap. The repetitive work, reading documents and reformatting data, is now handled in minutes. What is left for the reseller is the part that actually matters: pricing, positioning, and closing. Any business that quotes, bids, or proposes will face this same bottleneck at some point. The fix is not to hire faster people. It is to remove the manual step entirely.',
      ],
    },
    quotes: [
      { text: 'Our resellers were spending hours on quotes that should take minutes. The problem was not their effort. The problem was that no tool existed to bridge the gap between what a vendor sends and what a reseller needs to send back.', author: 'Squid ERP Team', role: 'Squid ERP' },
      { text: 'We could see resellers trying to move fast, but the document was always in the way. Hours of reading, cross-referencing, retyping before they had even sent a single line to their customer.', author: 'Squid ERP Team', role: 'Squid ERP' },
      { text: 'The resellers using Estimate AI are closing faster and more confidently. That is what we built this for. Not just to save time, but to change how deals get done.', author: 'Squid ERP Team', role: 'Squid ERP' },
    ],
    images: {
      gallery: [
        '/images/squid-erp-1.png',
        '/images/squid-erp-2.png',
        '/images/squid-erp-3.png',
        '/images/squid-erp-4.png',
      ],
    },
  },

];

export const getCaseStudy = (id: string): CaseStudy | undefined => {
  return caseStudiesData.find((cs) => cs.id === id);
};

export const getIndustries = (): string[] => {
  const industries = new Set(caseStudiesData.map((cs) => cs.industry).filter((ind) => ind && ind.trim()));
  return ['All', ...Array.from(industries)];
};