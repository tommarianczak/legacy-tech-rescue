import { gbp, site } from "../config/site";
import type { ServicePage } from "./types";

const health = gbp(site.prices.healthCheckFrom);
const day = gbp(site.prices.dayRate);
const care = gbp(site.prices.carePlans[0].monthly);

export const services: ServicePage[] = [
  {
    slug: "emergency-break-fix",
    name: "Emergency break-fix",
    title: "Emergency legacy system break-fix",
    description:
      "When an old system has stopped the working day, we triage fast and stabilise it. Remote first where we can, on site when we must. UK support, fixed next step.",
    h1: "Emergency break-fix for the system that has stopped today",
    lede: "Use this when orders, production, the till or the mail have stopped, or will stop before we can book a convenient week. We aim to phone within one hour in working hours.",
    body: [
      "An emergency is a stabilising job, not a modernisation. We find out what stopped, what must work again today, and what must not be touched. A rewrite, a new server or a new till can be discussed after people are working.",
      `If you want us to start before a fixed quote is agreed, the published day rate is ${day}. Where the fault is clear, we would rather name a fixed fee before we begin. The 15-minute triage call is free.`,
      "We still take a copy before we change a live system, unless the disk is failing and the copy is the race. If we have to choose, we tell you.",
    ],
    includes: [
      "A callback with a person, not a ticket queue",
      "A decision: remote now, on site today or tomorrow, or a safe workaround",
      "Stabilising the fault that is blocking the business",
      "A short note of what we changed and what is still fragile",
      "A priced recommendation for the permanent repair",
    ],
    remote: "Remote is the faster path when the PC or server still boots and a safe login exists. We will not ask staff to install an unknown remote-control tool from a search while customers are waiting.",
    onSite: "We come on site when the machine, the till, the dongle or a server that will not boot needs a person. In our listed towns, travel is included in the day rate. Tell us the postcode on the emergency form.",
    faqs: [
      {
        question: "What counts as an emergency?",
        answer: "The business cannot trade, produce, pay or communicate, or it will be in that state before the next planned visit. A slow PC and a tidy-up are not emergencies. Book a health check for those.",
      },
      {
        question: "Do you cover evenings and weekends?",
        answer: "Working hours are Monday to Friday, 8:30am to 6:00pm UK time. If you mark a message urgent outside those hours we see it the next working morning. A true out-of-hours call-out is quoted before we travel, so the price is not a surprise.",
      },
      {
        question: "Can you promise to fix it today?",
        answer: "We promise a person, a diagnosis and an honest limit. Unsupported software and failed disks do not obey a slogan. If we cannot raise it, we say so and leave you with the best workaround we have.",
      },
      {
        question: "What should we do while we wait?",
        answer: "Stop rebooting a clicking disk. Do not run repair tools on the only copy. Keep the phone number you gave us free. If mail is down, do not rely on that mailbox for our reply.",
      },
    ],
    systems: ["microsoft-access-database-support", "epos-till-system-support", "legacy-email-exchange-support", "industrial-shop-floor-pc-support"],
    bookHash: "#emergency",
  },
  {
    slug: "health-check",
    name: "Health check",
    title: "Fixed-price legacy system health check",
    description:
      `A fixed-price health check from ${health} for one old system: what it is, whether the backup restores, the real risks, and a priced next step. UK remote or on site.`,
    h1: "A fixed-price health check, before anyone rewrites anything",
    lede: `The health check is the way to start. From ${health} for one system, looked at remotely where we can. You get a written note, a backup result and a next step with a price.`,
    body: [
      "Specialist legacy work is sold as a fixed look at the system, then a project, then a care plan. We do the same. A day rate for an open-ended poke around leaves you carrying the risk of how long it takes. The health check does not.",
      "It is deliberately narrow. One system, or one server and the application on it. Not a whole company IT review, and not a penetration test. The point is to replace guesswork with a document you can show a colleague, an insurer or an accountant.",
      `${site.prices.vatNote} An on-site survey, when the system cannot be reached remotely, is priced from the day rate of ${day} rather than squeezed into the remote health check.`,
    ],
    includes: [
      "What the system is, what it depends on, and who uses it",
      "A backup and restore test where a backup exists, or a clear statement that it does not",
      "The top risks, in plain English, including what is exposed on the network",
      "What we would not change yet",
      "A recommended next step with a fixed price or a day-rate estimate",
    ],
    remote: "The published from-price is for a remote health check. We need a safe way onto the PC or server, or a copy of the database or code. Screen sharing with the person who uses it is often enough for Access, Excel and a modest application.",
    onSite: "Book an on-site survey when the system is a shop-floor PC, a cupboard server with no remote access, or a till. That visit is the on-site service, and it includes the same written findings.",
    faqs: [
      {
        question: "What do we receive?",
        answer: "A short written report, not a slide deck. It says what we looked at, what the backup did, the risks in order, and the price of the next step. You can stop there.",
      },
      {
        question: "How long does it take?",
        answer: "Usually a single booked session plus the writing-up. If we discover a second system tangled underneath, we stop and tell you rather than quietly expanding the fee.",
      },
      {
        question: "Will you change anything during the check?",
        answer: "Not without asking. Taking a copy and testing a restore is the point. Tightening a dangerous open port is discussed as soon as we see it, because leaving it open overnight can be worse than waiting.",
      },
      {
        question: "Is this a security audit?",
        answer: "No. We look at the obvious exposure of the system you named. A formal audit or a penetration test is a different engagement.",
      },
    ],
    systems: ["microsoft-access-database-support", "vb6-application-support", "windows-server-2012-support", "windows-7-support"],
    bookHash: "#health-check",
  },
  {
    slug: "stabilise-and-document",
    name: "Stabilise and document",
    title: "Stabilise and document a legacy system",
    description:
      "After the health check, we make the old system recoverable: backups, a safer build, accounts tidied, and documentation a new person could follow. Fixed-price projects.",
    h1: "Stabilise and document the system, so it is no longer folklore",
    lede: "Stabilising is the project that follows a health check. The system stays. It gains a backup that restores, a note of how it works, and fewer ways for a normal day to break it.",
    body: [
      "Most old systems fail because they live in one person's head and on one disk. The stabilising project turns that into something a deputy can start, and something we can support on a care plan.",
      "We use AI to draft the documentation and a map of the code more quickly. A person checks it against the system before you see it. The document is part of the delivery, not a side effect.",
      "The price is fixed against the health-check scope. If the scope was wrong, we say so before we spend the fee pretending.",
    ],
    includes: [
      "A backup and a restore you have seen",
      "An image of a critical PC where the disk is the risk",
      "Accounts and shares reduced to the people who need them",
      "Source, workbooks or configuration stored somewhere other than the live PC",
      "A runbook: how to start it, how to stop it, who to call",
      "A list of what is still old on purpose",
    ],
    remote: "Documentation, code reading and careful configuration changes are remote work when access is safe. We work on a copy wherever the system allows it.",
    onSite: "Imaging a shop-floor PC, labelling a cabinet and agreeing the runbook with the operator is on-site work. The remote path we fit is what makes the next change cheaper.",
    faqs: [
      {
        question: "Is this a rewrite?",
        answer: "No. The system you have is the one we leave you with, plus the ability to rebuild it. A rewrite is the migration service, and only if you ask for it.",
      },
      {
        question: "How do you document code you did not write?",
        answer: "By reading it, running the paths the business uses, and checking the draft with the person who operates it. A document that the operator says is wrong is not finished.",
      },
      {
        question: "Can you put the source in git?",
        answer: "Yes, where the language and the licence allow a copy. The point is a history of changes, not a particular host.",
      },
      {
        question: "What does it cost?",
        answer: "It is quoted from the health check, as a fixed fee for an agreed result. Open-ended extra requests use the day rate, and we flag them before we do them.",
      },
    ],
    systems: ["microsoft-access-database-support", "vb6-application-support", "foxpro-support", "cobol-support"],
    bookHash: "#triage",
  },
  {
    slug: "migration-and-modernisation",
    name: "Migration and modernisation",
    title: "Legacy system migration and modernisation",
    description:
      "Move off Access, VB6, old PHP, Exchange or a tired server in stages, with the old system still recoverable. Fixed-price slices, tested against the current behaviour.",
    h1: "Migration and modernisation, after the old system is understood",
    lede: "We migrate when the current system is stable enough to copy and test against. A big-bang replacement of a system nobody has documented is how firms lose history.",
    body: [
      "A move might be Access data into a maintained database, a VB6 screen into a small web application, old PHP onto a supported version, Exchange into Microsoft 365, or a server role onto a supported host. The pattern is the same. List the behaviour, move a slice, check the totals, keep the old one until the new one has been used.",
      "AI shortens the reading and the first draft of a conversion. It does not sign the result off. Awkward rules, the ones that make the business money, stay human. Where a translation is only good enough for the simple screens, we say so and leave those screens for a proper design.",
      "You can stop after any slice. The old system remains documented, so stopping is not the same as being stranded.",
    ],
    includes: [
      "A written list of what the new system must do, taken from the old one",
      "A copy of the data and a check of counts, totals or sample records",
      "The slice we agreed, built and shown to the people who use it",
      "A rollback if the slice is wrong",
      "The old system kept available until you accept the cut-over",
      "A note of what was deliberately not moved",
    ],
    remote: "Data moves, code and most application work are remote. Cut-over day may be remote too, with someone in your office who can see the real process.",
    onSite: "We come on site for a cut-over that involves a till, a machine, a label printer or a group of staff who need to see it together. That day is planned, not improvised.",
    faqs: [
      {
        question: "Do you insist on a full rewrite?",
        answer: "No. Many clients should stay on a stabilised system for years. We recommend a move when the risk or the cost of staying is higher, and we show the figures.",
      },
      {
        question: "Can you match the old screens exactly?",
        answer: "We match the outcome. Copying every quirk is how the new system inherits the old confusion. Where a quirk is actually a business rule, it is in the written list.",
      },
      {
        question: "What about IBM i or a large COBOL estate?",
        answer: "We will document and prepare. A large conversion needs a specialist partner and a programme, not a hopeful weekend. We would rather say that at the start.",
      },
      {
        question: "How is it priced?",
        answer: "Fixed fee for an agreed slice. The health check or the stabilising project is what makes that fee honest.",
      },
    ],
    systems: ["microsoft-access-database-support", "vb6-application-support", "legacy-php-support", "legacy-email-exchange-support"],
    bookHash: "#triage",
  },
  {
    slug: "care-plans",
    name: "Care plans",
    title: "Monthly care plans for legacy systems",
    description:
      `Monthly care for a system we already understand, from ${care} a month. Backup checks, a named way to ask for help, and hours included before the day rate.`,
    h1: "Monthly care plans for a system that must keep running",
    lede: `A care plan is for after we know the system. From ${care} a month. It is not unlimited IT support, and it is not a substitute for the health check.`,
    body: [
      "The plan exists so a small failure does not become a project, and so the backup is tested when nothing is on fire. You get a named way to ask for help, a monthly check, and a stated amount of remote time.",
      `Hours beyond the plan are quoted or charged at the day rate of ${day}, and we tell you before we cross that line. Out-of-scope work does not get silently absorbed.`,
      "We review the plan if the system is replaced. Paying us to watch a server you have switched off helps nobody.",
    ],
    includes: site.prices.carePlans.map(
      (plan) => `${plan.name}, ${gbp(plan.monthly)} a month: ${plan.summary}`,
    ),
    remote: "Care plans are remote by default. The monthly check, the small fix and the question from a bookkeeper are remote work.",
    onSite: `The Priority plan includes one planned on-site visit a year in our listed towns. Other visits are the on-site day rate of ${day}, with travel included in those towns.`,
    faqs: [
      {
        question: "Can we start a care plan before the health check?",
        answer: "We would rather not. A plan for a system we have not seen becomes a promise we cannot price. The health check is the front door.",
      },
      {
        question: "What is not included?",
        answer: "New projects, migrations, emergency out-of-hours call-outs, and work on systems we have not looked at. Those are quoted. Hardware you need to buy is yours to buy.",
      },
      {
        question: "How do we cancel?",
        answer: "Monthly, with a month's notice, unless a written quote says otherwise. We hand back passwords, runbooks and any copies of data we still hold.",
      },
      {
        question: "Do you cover several systems?",
        answer: "Yes. The from-price is one stable system. A second server or a shop floor of PCs is a different plan, written down, not a verbal extra.",
      },
    ],
    systems: ["windows-server-2012-support", "microsoft-access-database-support", "industrial-shop-floor-pc-support", "nas-file-server-backup-support"],
    bookHash: "#triage",
  },
  {
    slug: "on-site-visit",
    name: "On-site visit",
    title: "On-site legacy system visit",
    description:
      "We come on site, secure the old system, then fit remote administration so later support does not need another visit. Day rate published. Towns across Oxfordshire, Bucks and Berkshire.",
    h1: "On-site visits that make the next visit unnecessary",
    lede: `We come to your premises, make the old system recoverable and harder to misuse, then fit a remote path we can support afterwards. The day rate is ${day}, with travel included in our listed towns.`,
    body: [
      "Some systems cannot be rescued from a laptop. A machine PC, a server in a cupboard, a till, a dongle, a tape, a firewall nobody has drawn. The visit is for those. It is also for the first day of a system we will then look after remotely for years.",
      "The order of the day is deliberate. Copy first. Then reduce the ways the system can be reached or broken. Then fit the remote gear. Then write the page the operator will actually use. We do not start by installing a remote tool on a PC we have not backed up.",
      site.travelNote,
    ],
    includes: [
      "A backup or an image, and a check that it reads back",
      "The network narrowed: the old PC taken off the general office network where it can be",
      "Patching only where a patch exists and will not break the job the PC is there to do",
      "Accounts and local passwords brought under control, without a sticky note as the design",
      "Remote administration fitted: a VPN or zero-trust gateway, and out-of-band access such as KVM-over-IP where the PC must be reachable even if the operating system is not",
      "Monitoring for disk, heartbeat or backup failure, so the next fault is a message rather than a stopped line",
      "A one-page note left with the people who use it",
    ],
    remote: "The visit is successful when we can do the next piece of work remotely. Remote support is a separate page because the way we connect matters as much as the fact that we can.",
    onSite: "Tell us the postcode, the parking, who to ask for, and whether the system can be switched off. A survey and a securing visit can be the same day for a single PC. A server cut-over is its own day.",
    faqs: [
      {
        question: "Which towns do you cover?",
        answer: "Thame, Oxford, Aylesbury, High Wycombe, Bicester, Banbury, Reading and Milton Keynes are the regular on-site area. Farther visits are quoted before we book, including the travel, so the day does not grow in the van.",
      },
      {
        question: "What remote gear do you fit?",
        answer: "It depends on the PC. A supported VPN or a zero-trust gateway for a machine that can run one. A KVM-over-IP or similar out-of-band path when the operating system itself may hang. We do not leave a consumer remote-desktop product open to the internet.",
      },
      {
        question: "Will you patch Windows XP?",
        answer: "There is nothing meaningful to patch. We isolate it, image it and say that clearly. Patching is for systems that still have patches and will survive them.",
      },
      {
        question: "Can you work in a live workshop or shop?",
        answer: "Yes, in a window the supervisor agrees. We do not choose the window from a map.",
      },
    ],
    systems: ["industrial-shop-floor-pc-support", "windows-xp-support", "windows-server-2003-support", "epos-till-system-support"],
    bookHash: "#on-site",
  },
  {
    slug: "remote-support",
    name: "Remote support",
    title: "Safe remote support for old systems",
    description:
      "How remote support works once an old system is reachable: least privilege, no open remote desktop, a VPN or zero-trust gateway, and a person who signs the change off.",
    h1: "Remote support, without leaving the front door open",
    lede: "Remote is how we look after a system after the first visit, and how we do a great deal of Access, VBA, code and server work from the start. The method is part of the service.",
    body: [
      "Old systems are often reached by remote desktop forwarded through a router, a shared password, and a tool a staff member once downloaded. That is a common way in for the wrong person. We will not add another one.",
      "Where a safe path already exists, we use it. Where it does not, the on-site visit is how we fit one: a VPN or a zero-trust gateway for a machine that can run it, and an out-of-band KVM where the operating system cannot be trusted to stay up. You see the session. We log what we changed.",
      "Client data stays on your systems. We do not copy a database onto a personal laptop to poke at in the evening, and we do not paste your code into a public AI chat.",
    ],
    includes: [
      "An agreed account, not a shared administrator password sent by email",
      "A path that is closed when we are not using it, or that requires your approval to open",
      "Screen sharing with your staff when that is enough",
      "Changes made on a copy where the system allows it",
      "A note of what we did, sent when the session ends",
      "Remote help included, up to the hours in a care plan, when you are on one",
    ],
    remote: "This is the remote service. UK-wide. A broadband connection and a person who can approve access are the requirements. A ship, a basement with no signal, or a PC with no working operating system needs the on-site page first.",
    onSite: "We come on site to create the remote path, and whenever the fault is physical: disk, dongle, printer, panel, power. After that, the default is remote.",
    faqs: [
      {
        question: "Which remote tools do you use?",
        answer: "A VPN or a zero-trust gateway we can name in the data processing terms, and KVM-over-IP where we fitted it. We do not depend on a particular consumer screen-share brand being left installed and unattended.",
      },
      {
        question: "Can you connect when nobody is in the office?",
        answer: "Only if the care plan or the project terms say so, and only to the systems named. Unattended access is a decision, not a default.",
      },
      {
        question: "What if our IT company already has remote access?",
        answer: "We use their route if it is safe, with their knowledge. We do not set up a second back door.",
      },
      {
        question: "Is remote cheaper?",
        answer: "A remote health check is the from-price on the pricing page. An on-site day is the day rate. The system decides which one is possible, not a preference for the lower number.",
      },
    ],
    systems: ["microsoft-access-database-support", "vba-excel-macro-support", "classic-asp-support", "legacy-php-support"],
    bookHash: "#health-check",
  },
];

export const getService = (slug: string): ServicePage | undefined =>
  services.find((service) => service.slug === slug);
