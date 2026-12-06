import type { SystemPage } from "../types";

export const applicationSystems: SystemPage[] = [
  {
    slug: "vb6-application-support",
    hub: "legacy-applications-and-code",
    name: "VB6",
    title: "VB6 application support",
    description:
      "VB6 program will not install on a new PC, or a missing OCX has stopped it? We recover a working install, image it and document the source. UK remote or on site.",
    h1: "VB6 application support when it will not run on a new PC",
    lede: "A Visual Basic 6 program that still raises invoices or books jobs is not a museum piece. It is production. When the only PC that runs it is failing, we preserve it before anyone rebuilds that PC.",
    symptoms: [
      "The installer fails on Windows 10 or 11, or a component is not registered",
      "An OCX or DLL is missing after a move, often a grid, a report tool or an old data library",
      "The program only works on the original beige or small-form PC",
      "Source code may be on a share, and it may not match the exe people use",
      "A Crystal Reports runtime or an Access backend has gone missing with it",
      "Someone suggested a full .NET rewrite before anyone had opened the code",
    ],
    problems: [
      "VB6 programs fail at the edges: registration, 32-bit components, printers, and a database path baked into an ini file. The business logic is often fine. Treating the whole program as dead because Windows Setup stumbled is an expensive mistake.",
      "A rewrite can be the right second project. The first project is a machine you can rebuild, a copy of the source if it exists, and a list of the screens the office cannot live without.",
    ],
    whatWeDo: [
      "Recover a working install and image that disk before it is the last one",
      "Register the components it needs in a controlled way, and write down the list",
      "Compare the source, if you have it, with the program people actually run",
      "Read the code and document the behaviour a replacement would have to match",
      "Fix small breaks against a written scope, on a copy where we can",
      "Quote a move to a maintained language for the features that matter, with tests against the old screens",
    ],
    remote: "Remote support works when the PC still boots and we can see the error. Reading source, if it is on a share, is a remote job. Installing a fragile runtime on a new PC is safer once we have an image.",
    onSite: "We come on site when the program is tied to a dongle, a serial device, a workshop PC, or a machine nobody wants to put on the internet. We leave a documented way to reach it afterwards.",
    faqs: [
      {
        question: "Can VB6 still be installed?",
        answer: "Often, with the right runtime and the components the program was built against. We do not promise every OCX still exists. We find out on a copy, not on the only live PC.",
      },
      {
        question: "Can you convert VB6 to .NET or the web?",
        answer: "Yes, in slices, once the current behaviour is written down. Simple screens convert more cleanly than the one form that holds the firm's real rules. We test against the old program rather than trusting a translation.",
      },
      {
        question: "What if there is no source code?",
        answer: "We can still keep the executable running and back it up. Changing what it does is a different, harder job, and we will not invent features we cannot see.",
      },
      {
        question: "Is this only for tiny firms?",
        answer: "No. Haulage, plant hire, workshops and professional firms all still have one VB6 tool at the centre. If it takes money or jobs, it is in scope.",
      },
    ],
    related: ["classic-asp-support", "delphi-support", "microsoft-access-database-support"],
    services: ["emergency-break-fix", "health-check", "stabilise-and-document", "migration-and-modernisation"],
  },
  {
    slug: "classic-asp-support",
    hub: "legacy-applications-and-code",
    name: "Classic ASP",
    title: "Classic ASP website support",
    description:
      "Classic ASP site down after a reboot, or stuck on an old IIS server? We bring the pages back, find the code and close the open remote desktop. UK support.",
    h1: "Classic ASP support when the site or the intranet has fallen over",
    lede: "Classic ASP on old IIS is still taking orders, running an intranet or feeding a report. When the server reboots and the site does not come back, we find the pages, the database and the person who knew the password.",
    symptoms: [
      "The site returns 500 errors, or IIS will not start the application after a reboot",
      "A connection string points at a database that has moved or a password that has changed",
      "The server is Windows Server 2008 or 2012, and remote desktop is open to the world",
      "The code is in a folder nobody has opened, mixed with backups of backups",
      "A TLS certificate expired and the pages stopped for customers outside the office",
      "The one person who administered IIS has left",
    ],
    problems: [
      "Classic ASP fails quietly. A missing include, a driver, or a DSN is enough. Because the server is old, people are frightened to reboot it, so it gathers open ports and local administrator accounts until the day it has to be rebooted.",
      "We bring the site back, then we make the server less of a front door. A rewrite can follow. It should follow a backup and a map of the pages, not a panic.",
    ],
    whatWeDo: [
      "Restore the site on the existing server or a contained copy",
      "Find the code, the includes and the database it talks to",
      "Document the pages that matter and the accounts that can change them",
      "Close open remote desktop and other exposure we find",
      "Take a backup that includes the code, the database and the IIS settings we can export",
      "Quote a move onto a maintained stack once the behaviour is known",
    ],
    remote: "This is usually remote work, provided we can reach the server without leaving remote desktop open. If the only access is a password in an old email, we change that as part of the job.",
    onSite: "We come on site when the server is in a cupboard, the credentials are unknown, or the site is the front end of a machine or a till in the building. We fit a safer remote path before we rely on it.",
    faqs: [
      {
        question: "Can you host classic ASP for us?",
        answer: "We can keep it running on a server you control, isolated and backed up. We do not put an unsupported site on the open internet and call that a fix.",
      },
      {
        question: "Will you rewrite it in PHP or .NET?",
        answer: "When you want that, yes, against a list of pages and a checked database. The rescue and the rewrite are separate prices so you can stop after the rescue.",
      },
      {
        question: "What about the database behind it?",
        answer: "Often SQL Server or Access of a similar age. We include that in the health check rather than treating the pages as the whole system.",
      },
      {
        question: "How do we reach you if the site is the phone system too?",
        answer: "Call, WhatsApp or the emergency form. If your own email is on the same server, say so and we will not rely on it for the reply.",
      },
    ],
    related: ["legacy-php-support", "old-wordpress-support", "windows-server-2008-support"],
    services: ["emergency-break-fix", "health-check", "stabilise-and-document", "remote-support"],
  },
  {
    slug: "delphi-support",
    hub: "legacy-applications-and-code",
    name: "Delphi",
    title: "Delphi application support",
    description:
      "Delphi program still running the business, but the source will not build or the PC is dying? We preserve the executable, the data and a build environment. UK support.",
    h1: "Delphi support when the program runs and the source may not build",
    lede: "A Delphi executable can outlive the compiler, the components and the person who wrote it. We keep the program that works, and we find out whether anyone can still build it.",
    symptoms: [
      "The exe runs, but the source fails on a missing commercial component",
      "The only build machine is a PC under a desk, or the Delphi version is long obsolete",
      "Data sits in Paradox, BDE, an old Firebird or Advantage database, or plain files",
      "A report or a label printer broke after a Windows update",
      "There are two folders called Source and nobody knows which one shipped",
      "A replacement was quoted without anyone opening the tables",
    ],
    problems: [
      "Delphi systems in UK workshops and distributors are often one-person works. They are stable until the PC, the dongle or the database engine moves. The risk is not the language. The risk is having a single machine that is both the application and the backup.",
      "We treat the running program as the asset. Source that will not compile is a fact to write down, not a reason to gamble on the live data.",
    ],
    whatWeDo: [
      "Image the PC that runs it, and the PC that builds it if they differ",
      "Identify the Delphi version, the third-party components and the database",
      "Fix the fault that stopped today's work, on a copy where that is possible",
      "Export a readable copy of the data",
      "Document the screens and jobs the business actually uses",
      "Quote further changes only against that written scope",
    ],
    remote: "Reading source, exporting data and talking through a fault is remote work when the PC can be reached. A build machine that has never been online needs a careful first visit.",
    onSite: "We come on site for dongles, label printers, workshop PCs and any machine that is the only copy. We do not take the only disk away without an image you have seen restored.",
    faqs: [
      {
        question: "Do you still write Delphi?",
        answer: "We will maintain a Delphi program when the source builds and the change is clear. If the toolchain cannot be restored, we say so and quote a move of the behaviour instead of a fake repair.",
      },
      {
        question: "Can you rescue the data without the program?",
        answer: "Often, yes. Tables can be copied out even when a form is broken. We check counts and a few known invoices against what the office expects.",
      },
      {
        question: "Is a rewrite cheaper?",
        answer: "Not at the start. A rewrite is cheaper only after someone has listed the features. That list is part of stabilising the current system.",
      },
      {
        question: "Which versions?",
        answer: "From older Delphi desktop apps through later releases that still depend on retired components. Tell us the version on the triage call if you know it. If you do not, we will find it.",
      },
    ],
    related: ["vb6-application-support", "foxpro-support", "microsoft-access-database-support"],
    services: ["health-check", "stabilise-and-document", "on-site-visit", "migration-and-modernisation"],
  },
  {
    slug: "sage-accounting-erp-support",
    hub: "legacy-applications-and-code",
    name: "Sage and old accounts",
    title: "Old Sage and accounts software support",
    description:
      "Old Sage 50, Sage 200 or another ageing accounts package stuck on one PC or server? We keep it opening, backed up and reachable. We are not your accountant. UK support.",
    h1: "Support for old Sage and other ageing accounts software",
    lede: "Year-end does not wait for a server replacement. If Sage, or an older accounts package, will not open on the bookkeeper's PC, we get the data safe and the program running.",
    symptoms: [
      "Sage 50 or an older Line 50 company will not open, or it asks for a dataset path that has moved",
      "Sage 200 or another server-based package sits on a Windows server nobody wants to patch",
      "The bookkeeper's PC is the server, and there is no second copy of the company data",
      "An upgrade quote assumed you would abandon years of history",
      "A different package, such as an old Pegasus, TAS or bespoke ledger, has the same problem and no vendor",
      "HMRC or the bank feed changed, and the old program was left behind",
    ],
    problems: [
      "Accounts software is both a program and a legal record. The temptation in a failure is to click through repairs on the only company file. That is how a year of transactions becomes a support ticket you cannot unwind.",
      "We are not accountants and we do not file your tax. We keep the software available, the data backed up, and the server narrower, and we work alongside the accountant or bookkeeper who owns the numbers.",
    ],
    whatWeDo: [
      "Take a restorable copy of the company data before any repair",
      "Get the program opening on a PC the bookkeeper can use",
      "Write down the version, the data path and who else can log in",
      "Separate the accounts PC from the rest of the network where it is acting as an accidental server",
      "Support the office through the period that cannot slip, such as a year-end or a payroll run that still depends on the old program",
      "Plan a supported version or a clean export with your accountant, without pretending the export is the whole job",
    ],
    remote: "Remote work suits a program that already runs and needs a careful repair, a backup check or a documented data path. We will not remote in and run a company-file repair with no copy.",
    onSite: "We come on site when the data is on one PC, the server is in a cupboard, or payroll and accounts are tangled on Small Business Server. We agree a window with the bookkeeper so we do not interrupt a pay run.",
    faqs: [
      {
        question: "Are you a Sage partner?",
        answer: "No. We are the people you call when the old installation has to keep working and the usual support route has ended or does not cover the server it sits on. Product licensing questions stay with the vendor.",
      },
      {
        question: "Can you upgrade us?",
        answer: "We can plan and carry out a technical move when the vendor's route is clear, and we can extract data when it is not. We will not click an upgrade against the only company file.",
      },
      {
        question: "What about payroll and bank details?",
        answer: "Those are personal data. We access them only as far as the repair needs, under a data processing agreement, and we do not copy them onto a laptop to look at later.",
      },
      {
        question: "We use something that is not Sage.",
        answer: "Say what it is on the triage call. If it is an old ledger with a vendor who has vanished, it sits in the same kind of work. If a vendor still supports it, start there.",
      },
    ],
    related: ["microsoft-access-database-support", "small-business-server-support", "legacy-email-exchange-support"],
    services: ["emergency-break-fix", "health-check", "stabilise-and-document", "on-site-visit"],
  },
  {
    slug: "ibm-i-as400-support",
    hub: "legacy-applications-and-code",
    name: "IBM i and AS/400",
    title: "IBM i and AS/400 support",
    description:
      "IBM i, iSeries or AS/400 still running the business, and the people who knew it have retired? We help with operations, backups, access and documentation. UK remote or on site.",
    h1: "IBM i and AS/400 support when the knowledge has left the building",
    lede: "The green screen is still the order book, the warehouse or the ledger. If the person who knew the jobs, the tapes and the menus has retired, we help you get back in control of the machine you already have.",
    symptoms: [
      "A job failed overnight and nobody is sure which menu restarts it",
      "Backups go to tape or to disk, and nobody has restored one in years",
      "Auditors have asked who can change data, and the answer is a shared profile",
      "A PC5250 session or the console access stopped after a PC replacement",
      "Disk usage is climbing and the warning has been ignored",
      "The vendor ended support and a second-hand specialist quoted a team you do not need",
    ],
    problems: [
      "IBM i shops are often stable and under-documented. The risk is not that the machine is fashionable. The risk is a single operator, a backup that has never been proved, and a change made on the live partition because there is no other one.",
      "We will not bluff our way through a deep RPG change on a live payroll or a live warehouse. Operational support, access, backups and a written map are the work we will start. Development that needs a specialist is named as such and brought in properly, not learned on your production data.",
    ],
    whatWeDo: [
      "Confirm how you sign on, what the critical jobs are, and who to call if one fails",
      "Review backup and, where we can do it safely, prove a restore of an agreed library or object",
      "Separate shared profiles and write down who can change what",
      "Document the menus and overnight jobs the business actually relies on",
      "Help with a PC, console or HMC problem that is blocking access to an otherwise healthy system",
      "Scope development or a modernisation study with a specialist when the work is in the RPG, not in the operations",
    ],
    remote: "IBM i is often best supported remotely, with an agreed profile and a log of what was done. We do not share a QSECOFR password over email.",
    onSite: "We come on site when the console, the HMC, a tape library or the computer room needs a person there, or when nobody can get a session started. The visit includes a plan for remote administration afterwards.",
    faqs: [
      {
        question: "Do you write RPG?",
        answer: "Small, well-understood changes can be scoped. A large development backlog needs a specialist who already lives in RPG. We would rather introduce that person than pretend on a system that runs the company.",
      },
      {
        question: "Can you move us off IBM i?",
        answer: "We can document what it does and what a move would have to keep. A migration of a whole business system is a project with tests and a parallel run, not a weekend.",
      },
      {
        question: "Our system is tiny compared with a bank.",
        answer: "Good. A single partition in a distributor or a manufacturer is a sensible engagement. You do not need a large team to get backups, access and a runbook in order.",
      },
      {
        question: "What should we send before the call?",
        answer: "The model or the partition name if you know it, whether you have a console, and what failed. Do not email passwords.",
      },
    ],
    related: ["cobol-support", "nas-file-server-backup-support", "legacy-network-firewall-support"],
    services: ["health-check", "stabilise-and-document", "care-plans", "remote-support"],
  },
  {
    slug: "cobol-support",
    hub: "legacy-applications-and-code",
    name: "COBOL",
    title: "COBOL support and documentation",
    description:
      "COBOL batch failed, or the last developer has left? We read the programs that matter, document the run and help you keep month-end moving. UK support, human sign-off.",
    h1: "COBOL support when the batch has failed and the author has left",
    lede: "A failed COBOL job at month-end is not a prompt for a chatbot to rewrite the ledger. It is a run to understand, a program to read, and a person to sign the change off.",
    symptoms: [
      "A batch abended and the only note is a printout or a spool file",
      "Source is in a library, and nobody is sure it matches what ran",
      "The system is a mainframe, a midrange box, or a Micro Focus runtime on a Windows server",
      "Month-end, payroll or a billing run depends on a sequence nobody has drawn",
      "A migration programme stalled because nobody could explain the current rules",
      "The last in-house developer retired and the agency CV did not match the code",
    ],
    problems: [
      "COBOL estates reward patience and punish theatre. The programs are often readable. The difficulty is knowing which copybook, which file and which calendar rule the business still trusts. A tool can draft that map quickly. It cannot be accountable for a payroll.",
      "We take carefully scoped support: a failed run, a document of the programs you name, a test around a change. We do not offer to swallow a bank's entire estate in a fortnight.",
    ],
    whatWeDo: [
      "Read the programs and JCL, scripts or schedulers around the job that failed",
      "Explain, in plain English, what the run is supposed to do and where it stopped",
      "Draft documentation and a dependency note, then check it by hand against the source",
      "Agree a small change with a backup and a way back",
      "Help you prepare a migration with tests, rather than a big-bang translation",
      "Say no when the estate is larger than a small practice should hold alone",
    ],
    remote: "Reading source and talking through a batch is remote work. We need access to the source and the job log, not a postcard of a green screen.",
    onSite: "We come on site when access, the scheduler or the people who know the business rules are in one place, or when a server-based runtime is tangled with an old Windows estate we are already securing.",
    faqs: [
      {
        question: "Do you use AI on COBOL?",
        answer: "Yes, to draft a reading of the code and a first document. A person checks it. Client source does not go into a public tool. Nothing is changed until you have agreed the scope and a backup exists.",
      },
      {
        question: "Can you modernise the whole system?",
        answer: "We can prepare and, for a bounded program, carry out a move with tests. A whole core system needs a programme, a parallel run and more than a clever translation. We will say which one you are asking for.",
      },
      {
        question: "We are not a bank.",
        answer: "You do not need to be. Manufacturers, insurers, housing providers and long-standing family firms still run COBOL. The engagement has to fit a small practice. The triage call is where we find that out.",
      },
      {
        question: "How do you charge?",
        answer: "A health check or a documentation piece is fixed-price. Open-ended day work is the published day rate, and we would rather quote the outcome.",
      },
    ],
    related: ["ibm-i-as400-support", "legacy-php-support", "windows-server-2012-support"],
    services: ["health-check", "stabilise-and-document", "migration-and-modernisation", "care-plans"],
  },
  {
    slug: "legacy-php-support",
    hub: "legacy-applications-and-code",
    name: "Legacy PHP",
    title: "Legacy PHP application support",
    description:
      "Old PHP site or internal tool broken after the host turned off PHP 5 or 7? We get it serving safely, back up the database and close the open admin pages. UK support.",
    h1: "Legacy PHP support when the host has turned the old version off",
    lede: "An internal tool or a public site written in old PHP often fails on the day the host upgrades. Orders, bookings or a staff roster sit in that database. We get it back without pretending PHP 5 is a place to stay.",
    symptoms: [
      "A white screen or a fatal error after a PHP upgrade",
      "Code uses ancient mysql_ calls, short tags, or a PHP version the host no longer offers",
      "There is no Composer, no repository, and the only copy is on the server",
      "An admin page is open to the internet with a password from 2014",
      "A form still sends orders by email, and the email has started going to spam or nowhere",
      "The VPS or the internal server has not been patched because the app would break",
    ],
    problems: [
      "Old PHP is both a business tool and an open door. The fix is not always an upgrade in place. Sometimes the honest fix is to freeze the application on an isolated machine, take a proper backup, and plan the rewrite with the real pages in front of us.",
      "We would rather have you on a supported PHP version. Where the code cannot be moved this week, we contain it and say what containment does and does not buy.",
    ],
    whatWeDo: [
      "Find a way to serve the application again, on a supported runtime if the code allows",
      "If it cannot be patched, isolate it so it is not a route into the rest of the firm",
      "Back up the code and the database, and confirm the backup opens",
      "Close admin panels, directory listings and debug switches that are public",
      "Document the pages, the cron jobs and the mail path",
      "Quote an upgrade or a replacement of the parts customers actually touch",
    ],
    remote: "PHP rescue is almost always remote. We need the host panel or the server, and a maintenance window if the site is live.",
    onSite: "We come on site when the PHP tool is an internal server in the office, tied to a label printer, a till or a machine, and the network around it needs drawing before we open a remote path.",
    faqs: [
      {
        question: "Can you upgrade PHP 5 code?",
        answer: "Sometimes in a bounded way. mysql_ and retired extensions need real changes, tested against a copy of the database. We quote that. We do not edit the live site as an experiment.",
      },
      {
        question: "The site was hacked.",
        answer: "We will contain it, find the obvious foothold and restore a clean copy if you have one. We are not a round-the-clock incident team. If card data or a large personal-data breach is involved, we will say what you need beyond us.",
      },
      {
        question: "Do you rebuild it?",
        answer: "Yes, when the current behaviour is documented. A rebuild is a fixed project. Keeping the old site available during that work is part of the plan.",
      },
      {
        question: "What do you need from us?",
        answer: "The address, the host, and someone who can approve access. Do not send the database by email.",
      },
    ],
    related: ["old-wordpress-support", "classic-asp-support", "legacy-email-exchange-support"],
    services: ["emergency-break-fix", "health-check", "stabilise-and-document", "migration-and-modernisation"],
  },
  {
    slug: "old-wordpress-support",
    hub: "legacy-applications-and-code",
    name: "Old WordPress",
    title: "Old WordPress recovery",
    description:
      "WordPress white screen, abandoned plugin or a hacked old site? We recover access, freeze changes until there is a backup, and get you onto a safer footing. UK support.",
    h1: "Old WordPress support when an update or a plugin has taken the site down",
    lede: "A WordPress site from several years ago fails in familiar ways: a PHP mismatch, a plugin nobody maintains, or a hack on a site that was never updated. We get you back in, with a backup that exists before the next click.",
    symptoms: [
      "A white screen of death after an update, or the host's PHP version no longer matches",
      "You cannot log in, or the agency that built it has disappeared",
      "A plugin or a theme was abandoned and now blocks an update",
      "The site has been defaced, is sending spam, or has users you did not create",
      "WooCommerce or a bookings plugin holds orders in a database nobody has exported",
      "The site is oddly slow, or search console is full of pages you did not write",
    ],
    problems: [
      "Old WordPress is often treated as a brochure until it is the catalogue, the enquiry form and the only public face of the firm. Updating everything at once, on a site with no backup, is how a brochure becomes a blank page.",
      "We recover access and contain the damage. A redesign can wait until the content and the orders are somewhere other than a single database on a single host.",
    ],
    whatWeDo: [
      "Regain access to the admin and the host, and take a backup before further updates",
      "Identify the plugin, theme or PHP version that broke it",
      "Remove obvious malware and unexpected admin users, and say what we cannot promise",
      "Freeze automatic updates until a restore has been proved",
      "Move to a supported PHP version when the theme and plugins allow it",
      "Document what you have, and quote a rebuild if the theme is the problem",
    ],
    remote: "WordPress recovery is remote. We work in a maintenance window and keep a copy of the files and database before we update anything.",
    onSite: "Rarely needed for the site itself. We come on site if the WordPress box is an old PC in the office, or if it is part of a wider cupboard of servers we are already securing.",
    faqs: [
      {
        question: "Can you clean a hacked site?",
        answer: "We can remove a common compromise and close the hole we can see. We cannot certify that a long-compromised site is perfectly clean. If it took payments or personal data, we will talk about notification and about rebuilding from a known copy.",
      },
      {
        question: "Should we just rebuild?",
        answer: "If the theme is abandoned and the content is ordinary, a rebuild is often cheaper than surgery. We export the content either way, so the decision is not made under pressure.",
      },
      {
        question: "Do you offer WordPress retainers for new marketing sites?",
        answer: "Our care plans are for systems the business depends on, including a shop or a booking site that must stay up. We are not a brand studio.",
      },
      {
        question: "How do we start if we cannot log in?",
        answer: "The triage call is enough. Host login can be arranged after we know who is allowed to grant it. Do not create a new admin called admin with a password you email to us.",
      },
    ],
    related: ["legacy-php-support", "classic-asp-support", "legacy-email-exchange-support"],
    services: ["emergency-break-fix", "health-check", "migration-and-modernisation", "care-plans"],
  },
];
