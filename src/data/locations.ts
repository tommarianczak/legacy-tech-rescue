import type { LocationPage } from "./types";

export const locations: LocationPage[] = [
  {
    slug: "thame",
    name: "Thame",
    title: "On-site legacy support in Thame",
    description:
      "On-site support in Thame and the villages around it for Access databases, workshop PCs and ageing servers. Remote help across the UK. Fixed prices.",
    h1: "Legacy system support on site in Thame",
    lede: "Thame and the villages around it are the easiest place for us to be on site the same day. Market-town firms, small manufacturers and yards on the edge of town still run on one database or one PC.",
    body: [
      "The work we see around Thame is rarely a data centre. It is an Access file on the office share, a Windows 7 PC in a workshop on Howland Road or along the industrial edge of town, and a server in a back room that also holds the photos and the accounts archive. The person who built it is often the owner, or someone who left five years ago.",
      "Because the journeys are short, a survey and a securing visit can be a morning rather than a project in a diary. We image the awkward PC, take it off the office network if it does not belong there, and fit a remote path so the next fault does not need another drive down the A418.",
      "Haddenham, Long Crendon, Chinnor and the other villages sit in the same visit pattern. If the system can be reached safely, we would still rather do the health check remotely and save the visit for the machine that needs hands.",
      "We do not keep a shop front on the high street, and we do not publish a home address. You book a time, we come to your unit, and the invoice matches the quote.",
    ],
    faqs: [
      {
        question: "How quickly can you be in Thame?",
        answer: "For a stopped system in working hours, we aim to phone within the hour and to be on site the same day when the fault is physical and the diary allows. A planned survey is booked, not squeezed between other calls.",
      },
      {
        question: "Do you cover the industrial estates as well as the town centre?",
        answer: "Yes. The estates and the yards are where the old PCs usually are. Tell us which unit and where to park a car that is not blocking a lorry.",
      },
      {
        question: "We are just over the Buckinghamshire border.",
        answer: "That is still a normal visit. Towersey, Long Crendon and the roads towards Aylesbury are not a different tariff.",
      },
    ],
    systems: ["microsoft-access-database-support", "industrial-shop-floor-pc-support", "windows-7-support", "nas-file-server-backup-support"],
    nearby: ["oxford", "aylesbury", "high-wycombe", "bicester"],
  },
  {
    slug: "oxford",
    name: "Oxford",
    title: "On-site legacy support in Oxford",
    description:
      "On-site support in Oxford for old business software, lab and workshop PCs, and servers that a commercial firm still depends on. Not a student laptop shop.",
    h1: "Legacy system support for Oxford businesses",
    lede: "Oxford has plenty of new technology and a layer of older systems underneath it: a workshop in Cowley, a lab tool that only runs on an old PC, a professional firm with an Access database the practice grew up on.",
    body: [
      "We are not a walk-in repair shop for laptops, and we do not take student machines. The clients are businesses. A manufacturer or an engineering workshop on the eastern side of the city. A company at the science parks with one instrument PC the vendor abandoned. A solicitor or an accountant in the centre whose reporting workbook is the real system.",
      "Parking, loading bays and site induction are part of the visit, so we ask for them when you book. Headington, Botley, Cowley and the ring of business parks are all normal journeys from Thame. We plan the arrival rather than circling looking for the unit.",
      "A lot of Oxford work can be remote once we have seen the awkward machine. The health check for an Access or VBA system often never needs the car. The on-site day is for the PC that is bolted down, or the server cupboard nobody wants to describe over the phone.",
      "If your IT company already looks after Microsoft 365 and the laptops, we do not need to replace them. Ask them to introduce the system they do not want. That split is how this works in a city with plenty of general IT support.",
    ],
    faqs: [
      {
        question: "Do you work in the colleges or the university?",
        answer: "Only where there is a departmental system and a named person who can approve access. We are not on a framework, and we do not bid for large university tenders as a first step.",
      },
      {
        question: "Cowley is not the city centre. Does that matter?",
        answer: "No. Industrial and trade sites are the more likely visit. Tell us the gate procedure.",
      },
      {
        question: "Can you look at an instrument PC in a lab?",
        answer: "Yes, if the job is the PC and the software on it. We do not calibrate the instrument or claim to be the manufacturer.",
      },
    ],
    systems: ["microsoft-access-database-support", "vba-excel-macro-support", "legacy-php-support", "windows-server-2012-support"],
    nearby: ["thame", "bicester", "banbury", "reading"],
  },
  {
    slug: "aylesbury",
    name: "Aylesbury",
    title: "On-site legacy support in Aylesbury",
    description:
      "On-site support in Aylesbury for old accounts software, Access databases, tills and workshop PCs. Fixed-price health checks and planned visits.",
    h1: "Legacy system support on site in Aylesbury",
    lede: "Aylesbury firms often run a modern shop front on an old back office. The county town has builders' merchants, printers, wholesalers and family companies whose ledger or job system was written for them and then left.",
    body: [
      "Gatehouse, Rabans Lane and the other commercial areas are where we expect to be, not on a new housing estate. The pattern is a Sage or other accounts program the bookkeeper cannot open, an Access database of jobs, or a till and a back-office PC that have drifted apart.",
      "The drive from Thame is short, so a planned on-site day is straightforward and an urgent visit is realistic in working hours. We still phone first. A lot of accounts faults are a path, a password or a full disk, and those do not always need a van.",
      "New housing around the town has brought new general IT providers. They are good at laptops and Microsoft 365. They are allowed to turn away a FoxPro program or a Windows 7 workshop PC. That refusal is a sensible introduction, not an insult.",
      "Tell us if the visit has to avoid a yard movement or a shop floor that is only quiet before eight. We would rather start early than pretend a till can be rebuilt at noon.",
    ],
    faqs: [
      {
        question: "Do you cover the villages between Aylesbury and Thame?",
        answer: "Yes. Haddenham, Stone and the roads between are the same kind of visit.",
      },
      {
        question: "We are a charity or a parish with an old PC.",
        answer: "If it is a straightforward old PC with no special system, a local IT company is usually the better call. If it is a membership database or a booking system nobody else will open, talk to us.",
      },
      {
        question: "Can the bookkeeper stay on the phone instead of a visit?",
        answer: "Often, yes. Book the remote health check. We only come in if the data is trapped on one PC or the server is in a cupboard we cannot see.",
      },
    ],
    systems: ["sage-accounting-erp-support", "microsoft-access-database-support", "epos-till-system-support", "windows-7-support"],
    nearby: ["thame", "high-wycombe", "milton-keynes", "bicester"],
  },
  {
    slug: "high-wycombe",
    name: "High Wycombe",
    title: "On-site legacy support in High Wycombe",
    description:
      "On-site support in High Wycombe for workshop PCs, old production software and VB6 or Access systems left over from a factory that became an office.",
    h1: "Legacy system support in High Wycombe",
    lede: "High Wycombe's furniture towns did not vanish from the software. Workshops and the firms that grew out of them still have a production PC, a Delphi or VB6 program, or a spreadsheet that prices the job.",
    body: [
      "Cressex and the M40 edge of town are full of companies that look modern in the reception and old in the production office. We are interested in the production office. A Windows 7 PC driving a machine or a cutter, a label printer tied to an old program, a file server that has been 'temporary' since the unit was fitted out.",
      "The furniture connection is not nostalgia. It explains why the software is bespoke and why the person who wrote it was a local engineer rather than a product vendor. When that engineer has gone, the program is still raising works orders.",
      "Wycombe to Thame is a short cross-country drive, so on-site days are ordinary rather than a special dispatch. If the system is only an Access database, we will say so and do it remotely. The visit is for the machine, the dongle and the cupboard.",
      "We also see professional firms in the town centre with the same shape of problem at a smaller scale: one workbook, one leaver, one month-end. They do not need a workshop visit. They need the health check.",
    ],
    faqs: [
      {
        question: "Do you cover Marlow and Beaconsfield as well?",
        answer: "Yes, as part of the same area. Name the town when you book so we plan the time properly.",
      },
      {
        question: "The machine vendor is in another country.",
        answer: "Then the PC is often our scope and the controller is theirs. We will not pretend an email to a vendor who does not answer is a plan for Monday's shift.",
      },
      {
        question: "Can you work on a Saturday if the workshop is shut?",
        answer: "A planned Saturday is quoted before we book it. It is sometimes the right window. It is not the default.",
      },
    ],
    systems: ["industrial-shop-floor-pc-support", "vb6-application-support", "windows-7-support", "plc-scada-hmi-support"],
    nearby: ["aylesbury", "thame", "reading", "oxford"],
  },
  {
    slug: "bicester",
    name: "Bicester",
    title: "On-site legacy support in Bicester",
    description:
      "On-site support in Bicester for tills, warehouse PCs, old servers and Access systems in firms that outgrew a computer in a cupboard. Not a shopping-trip repair service.",
    h1: "Legacy system support for Bicester businesses",
    lede: "Bicester has grown quickly around logistics, light industry and retail. The systems that struggle are the ones that did not grow with it: a till back office, a server in a cupboard, a workbook that used to be enough.",
    body: [
      "We are not there for the retail day out at the shopping village. We are there for the businesses on Launton Road and the commercial parks, the warehouses, the trade counters and the firms that moved into a new unit and brought an old server with them.",
      "Growth is the usual story. A company adds a second shift or a second site, and the original PC is still the one that prints the pick list. Nobody redesigned it. They added remote desktop. That is the system we are asked to make safe.",
      "Bicester is a short hop from Thame and from the Oxford road, so a survey fits a normal day. Tell us if HGVs gate the site and what time the warehouse will let a car in. A health check booked at the wrong end of the day wastes yours and ours.",
      "Where the problem is only the website or a WordPress shop, we can do that remotely. Where the problem is the PC that talks to the scanner, we come in.",
    ],
    faqs: [
      {
        question: "Do you cover the retail village?",
        answer: "Only if you operate a system there and can get us to the back office. We do not offer gadget repairs to visitors.",
      },
      {
        question: "We have a warehouse in Bicester and an office in Oxford.",
        answer: "Name both. The health check should look at the PC the warehouse actually uses, which is often not the one the Oxford office describes.",
      },
      {
        question: "Is North Oxfordshire the same rate?",
        answer: "Yes inside the towns we list, including Bicester and Banbury. Travel is in the day rate.",
      },
    ],
    systems: ["epos-till-system-support", "nas-file-server-backup-support", "windows-server-2012-support", "microsoft-access-database-support"],
    nearby: ["oxford", "banbury", "aylesbury", "thame"],
  },
  {
    slug: "banbury",
    name: "Banbury",
    title: "On-site legacy support in Banbury",
    description:
      "On-site support in Banbury for manufacturers, food businesses and the Windows PCs and HMI screens their lines still depend on. Fixed prices, then remote care.",
    h1: "Legacy system support for Banbury manufacturers and firms",
    lede: "Banbury is a working town: food production, light manufacturing, distribution, and the suppliers around them. The legacy problem is usually a line that still depends on a Windows PC or a screen nobody is allowed to update.",
    body: [
      "Wildmere, Southam Road, Beaumont and the other industrial estates are the visits we expect. A production PC, an HMI that froze, a file share the quality records sit on, an Access database of recipes or batches that is not quite the official system and is absolutely the real one.",
      "The M40 makes Banbury feel close until you are trying to be there before a shift change. We book the arrival with the supervisor, not with a map. If the line can run, we choose a window when it is allowed to stop. If it has already stopped, the emergency callback is the right form.",
      "We do not edit the PLC. If the fault is the panel PC, the project backup or the network between the screen and the controller, that is our work. If it is the safety logic, we will say so on the day rather than click hopefully.",
      "Office-only firms in the town centre, with a server and a workbook, are just as welcome. They often need the remote health check rather than a factory visit. We would rather tell you that than sell you a day.",
    ],
    faqs: [
      {
        question: "Do you cover the villages north of Banbury towards the motorway?",
        answer: "Yes. If you are farther north, towards Warwickshire in a serious way, we quote the travel before we book.",
      },
      {
        question: "Food production has hygiene rules.",
        answer: "Tell us the induction, the shoes and the phone policy. We follow the site rules. We do not need to be on the production floor if the PC is in the production office.",
      },
      {
        question: "Can you document a system the quality auditor is asking about?",
        answer: "Yes. A runbook and a backup test are often what the question was really about. We write them so an auditor and an operator can both read them.",
      },
    ],
    systems: ["industrial-shop-floor-pc-support", "plc-scada-hmi-support", "windows-7-support", "microsoft-access-database-support"],
    nearby: ["bicester", "oxford", "milton-keynes"],
  },
  {
    slug: "reading",
    name: "Reading",
    title: "On-site legacy support in Reading",
    description:
      "On-site support in Reading for older servers, Exchange, Access and bespoke systems inside firms that have otherwise moved to the cloud. Thames Valley visits.",
    h1: "Legacy system support in Reading and the Thames Valley",
    lede: "Reading looks like a modern services town. Inside the older companies, and in the warehouses along the A33, there is still a server, a mailbox history or a database that never made it into the cloud programme.",
    body: [
      "The typical Reading engagement is a firm that has Microsoft 365, a service desk and a new laptop policy, plus one system that was left behind because it was awkward. Exchange that was meant to be archived. A SQL database on Server 2012. A customer Access tool the sales team still opens. The internal IT team is capable and busy. They want this one thing taken seriously.",
      "We work beside that team. We do not arrive to replace a managed-service contract. We arrive to document the exception, secure it, and either keep it or move it in a slice they can accept.",
      "The journey from Thame is an ordinary one, so Reading is inside the day rate rather than a special Thames Valley surcharge. Green Park, the older commercial streets and the warehouse fringe are all fine. Send the visitor instructions. Some of these buildings take longer to enter than the fault takes to see.",
      "If the system is already reachable on your existing support tools, the health check can be remote and the on-site day can wait. We will not drive down to look at a screen share.",
    ],
    faqs: [
      {
        question: "Do you cover Newbury, Wokingham or Henley?",
        answer: "Henley and the nearer Thames Valley towns, yes. Farther west, ask and we will quote the travel rather than assume.",
      },
      {
        question: "Our security team will want questions answered first.",
        answer: "Good. We will complete a sensible supplier questionnaire, name the remote method, and sign a data processing agreement. We will not install a tool your team has refused.",
      },
      {
        question: "We have a head office in Reading and a plant elsewhere.",
        answer: "Say where the actual PC is. The plant may be the on-site visit and Reading may only be the person who signs the quote.",
      },
    ],
    systems: ["legacy-email-exchange-support", "windows-server-2012-support", "microsoft-access-database-support", "legacy-php-support"],
    nearby: ["high-wycombe", "oxford", "thame"],
  },
  {
    slug: "milton-keynes",
    name: "Milton Keynes",
    title: "On-site legacy support in Milton Keynes",
    description:
      "On-site support in Milton Keynes for warehouse systems, old servers, tills and accounts software inside firms on the grid estates. Fixed prices and a published day rate.",
    h1: "Legacy system support on the Milton Keynes estates",
    lede: "Milton Keynes is new buildings and old line-of-business systems. Logistics, light industry and head offices on the grid often run a warehouse PC, an EPOS back office or a server that was moved unit by unit and never redesigned.",
    body: [
      "Kingston, Tilbrook, Brinklow and the other commercial squares are easy to reach and easy to get wrong. Send the grid square and the gate, not only the postcode. We allow time for the estate roads. A day rate that assumes a front door on a high street is how visits overrun, so we ask first.",
      "The work itself is familiar. A pick-face PC. A back-office till server. Sage or another ledger on a machine that is also the file share. A firewall that was configured when the company had one unit and now has three. We draw it, back it up, and separate the warehouse network from the guest wifi.",
      "Milton Keynes to the rest of our area is dual carriageway, so a planned visit is simple and an emergency visit is possible in working hours when the diary is honest. If the system is a head-office application with a proper remote tool already, stay on the remote health check. The van is for the unit.",
      "Several national firms have a finance or operations office here and the awkward system somewhere else in the country. Remote support covers that other site. The Milton Keynes visit covers what is actually in Milton Keynes.",
    ],
    faqs: [
      {
        question: "Do you cover Bletchley, Stony Stratford and the edges?",
        answer: "Yes. If you are out past the estates towards Northampton in a meaningful way, we quote travel before we book.",
      },
      {
        question: "Warehouse induction takes an hour. Is that the day?",
        answer: "Tell us and we will price the day to include it. We do not discover the induction at the gate and then rush the backup.",
      },
      {
        question: "Can you support a fleet of identical warehouse PCs?",
        answer: "Yes, as a counted estate, not as a vague 'all the PCs'. The health check names how many and which image they should match.",
      },
    ],
    systems: ["epos-till-system-support", "nas-file-server-backup-support", "windows-server-2012-support", "sage-accounting-erp-support"],
    nearby: ["aylesbury", "banbury", "bicester"],
  },
  {
    slug: "uk-wide-remote-support",
    name: "UK-wide remote support",
    title: "UK-wide remote legacy support",
    description:
      "Remote legacy system support anywhere in the UK: Access, VB6, old servers, PHP, email and the rest. On-site visits outside the Thames Valley are quoted first.",
    h1: "Remote legacy support anywhere in the UK",
    lede: "If the system can be reached safely, distance does not matter. We support old software and servers remotely for clients in England, Scotland, Wales and Northern Ireland. On-site work is a different, quoted decision.",
    body: [
      "The regular van area is Thame, Oxford, Aylesbury, High Wycombe, Bicester, Banbury, Reading and Milton Keynes. Everywhere else, remote is the service we are set up to give well. A health check on an Access database in Newcastle is the same work as one in Thame, provided someone can approve a safe login.",
      "We do not pretend to have an engineer in every town. A PC that will not boot in Aberdeen needs a local pair of hands or a planned trip. We will quote that trip properly, including travel and accommodation if it needs them, or we will help your local IT company do the physical part while we do the system.",
      "IBM i operations, a COBOL batch, a classic ASP server and a broken WordPress site are all normal remote work. A shop-floor panel that has never been online is not, until someone has been there once. Read the remote support page before you book, so the access method is not an argument on the day.",
      "The emergency callback is UK-wide for a phone diagnosis. Whether we can fix it remotely is what the call is for. We would rather say 'you need someone in the room' in the first ten minutes than sell a remote session that cannot see the machine.",
    ],
    faqs: [
      {
        question: "Do you charge more for remote work outside the South East?",
        answer: "No. The remote health check and the project quotes are the same. Travel only appears when there is travel.",
      },
      {
        question: "Can you work with our local engineer?",
        answer: "Yes. That is often the right shape: they have the key to the cupboard, we have the patience for the old application. Introduce them on the triage call.",
      },
      {
        question: "What if our broadband is poor?",
        answer: "Say so. A remote session that drops halfway through a repair is worse than a visit. If the link cannot hold, we plan differently.",
      },
    ],
    systems: ["microsoft-access-database-support", "vb6-application-support", "cobol-support", "ibm-i-as400-support"],
    nearby: ["thame", "oxford", "reading", "milton-keynes"],
  },
];

export const getLocation = (slug: string): LocationPage | undefined =>
  locations.find((location) => location.slug === slug);
