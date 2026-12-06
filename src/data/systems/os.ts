import type { SystemPage } from "../types";

const sharedOsServices = ["health-check", "stabilise-and-document", "on-site-visit", "care-plans"];

export const operatingSystems: SystemPage[] = [
  {
    slug: "windows-xp-support",
    hub: "operating-systems-and-servers",
    name: "Windows XP",
    title: "Windows XP PC support",
    description:
      "A Windows XP PC still runs a machine, an instrument or an old program? We image it, take it off the office network and keep that one job available. UK on-site and remote.",
    h1: "Windows XP support for the PC you are not allowed to replace yet",
    lede: "Windows XP is not safe on an office network. It is also, sometimes, the only thing a machine or a program will run on. We keep that one job working and we take the PC off the open network.",
    symptoms: [
      "A machine, instrument, engraver or tester only speaks to an XP PC",
      "The PC is on the same network as the office files and email",
      "There is no spare disk, and the fan or the hard drive is making a new noise",
      "A grey serial lead, a dongle or a custom card has no driver for anything newer",
      "Antivirus signatures stopped years ago, if they were ever there",
      "Someone is about to throw it away because it looks obsolete",
    ],
    problems: [
      "We will not tell you XP can be patched into a modern, safe desktop. It cannot. Leaving it on the same network as the accounts file is how a forgotten PC becomes everyone's problem.",
      "The proportionate answer is an image, a spare if we can make one, a network that only reaches the device it must reach, and a note of how to turn it on. Replacement of the machine comes later, with the vendor if one still exists.",
    ],
    whatWeDo: [
      "Image the disk before we change anything, and test that the image is readable",
      "Remove the PC from the general office network",
      "Leave it able to do the one job, and write the start-up steps down with the operator",
      "Fit remote access that does not publish the PC to the internet",
      "Look for a spare disk or a spare PC of a similar age and test it",
      "Say clearly what we cannot patch",
    ],
    remote: "Once the PC is contained and a remote path exists, later checks can be remote. The first visit is usually on site, because XP machines rarely have a safe way in.",
    onSite: "This is on-site work. We need to see the lead, the device and the people who use it. We do not ship the only disk away.",
    faqs: [
      {
        question: "Can you put Windows XP on a new PC?",
        answer: "Sometimes a virtual machine or similar-era hardware will run the program. If it needs a special card or a dongle, the old PC may have to stay. We find out before we promise a tidy virtual replacement.",
      },
      {
        question: "Is antivirus worth installing?",
        answer: "A current product often will not install, and an old one gives false comfort. Isolation does more. We will not sell you a sticker.",
      },
      {
        question: "What if the disk is already clicking?",
        answer: "We image it with the least stress we can, and we stop if the copy is making the disk worse. Tell us that on the phone so we bring the right kit.",
      },
      {
        question: "Do you cover industrial XP panels?",
        answer: "Yes. See the shop-floor and HMI pages if the PC is screwed to a machine. The approach is the same, with more care about downtime.",
      },
    ],
    related: ["windows-7-support", "industrial-shop-floor-pc-support", "plc-scada-hmi-support"],
    services: sharedOsServices,
  },
  {
    slug: "windows-7-support",
    hub: "operating-systems-and-servers",
    name: "Windows 7",
    title: "Windows 7 PC support",
    description:
      "Windows 7 still runs the workshop, the till or a line-of-business app? We back it up, isolate it and see whether it can move. UK on-site and remote support.",
    h1: "Windows 7 support for PCs the vendor never recertified",
    lede: "Windows 7 is still in daily use because a program, a driver or a till was only ever approved for it. Extended security updates are long gone. The PC is still the working day.",
    symptoms: [
      "A line-of-business application the vendor certified only for Windows 7",
      "Browsers that no longer load the web page the PC needs, or a certificate error",
      "The PC is used all day and sits on the main network",
      "Ransomware worry, because everyone knows the operating system is finished",
      "A replacement quote that meant replacing the machine, the software and the process at once",
      "No image, and a backup that is a folder copy from last year",
    ],
    problems: [
      "Windows 7 is the most common unsupported desktop we see, because it was good and people left it alone. The risk is real. So is the risk of a rushed replacement that the operator cannot use on Monday.",
      "We inventory the PC, prove a backup, and test whether the application will live on a newer Windows. If it will not, we contain this one and write down why.",
    ],
    whatWeDo: [
      "Back up and, where the disk allows, take an image",
      "List what the PC talks to: printers, shares, dongles, websites",
      "Test the important program on a newer Windows when licences and drivers allow",
      "Isolate the PC if it has to stay on Windows 7",
      "Harden what can still be hardened: accounts, shares, autorun, unnecessary services",
      "Put it on a care plan so the next failure is not a surprise",
    ],
    remote: "A Windows 7 PC that already has a safe remote tool can be checked remotely. We will not ask you to install a random remote-control download from a search result.",
    onSite: "The first visit is often on site: imaging, the device it is attached to, and a network change that is easier with someone standing there. After that, remote support is the point.",
    faqs: [
      {
        question: "Can you upgrade Windows 7 to 10 or 11 in place?",
        answer: "Sometimes the PC will take it and the program will survive. Sometimes the driver will not. We test. We do not start an in-place upgrade on a Friday on the only till.",
      },
      {
        question: "Is it illegal to keep running Windows 7?",
        answer: "No. It is unsupported, which means no security fixes. Some insurers and customers ask questions about that. We help you show a contained, documented exception rather than a forgotten PC.",
      },
      {
        question: "What about the browser?",
        answer: "Old browsers fail modern sites. If the PC must open a bank or a supplier site, that may be the reason to move the program, not a reason to browse the web on Windows 7.",
      },
      {
        question: "How is this priced?",
        answer: "A health check is fixed-price. An on-site day is the published day rate, with travel included in our listed towns.",
      },
    ],
    related: ["windows-8-support", "windows-xp-support", "epos-till-system-support"],
    services: sharedOsServices,
  },
  {
    slug: "windows-8-support",
    hub: "operating-systems-and-servers",
    name: "Windows 8 and 8.1",
    title: "Windows 8 and 8.1 support",
    description:
      "A kiosk, till or instrument stuck on Windows 8 or 8.1? We back it up, find the device that pinned it there, and contain or move it. UK support.",
    h1: "Windows 8 and 8.1 support for the PC everyone hoped to ignore",
    lede: "Windows 8 and 8.1 turn up as kiosks, tills and instrument PCs that were installed and then left. The interface was unpopular, so nobody touched them. They are still unsupported.",
    symptoms: [
      "A touchscreen kiosk or a reception PC on Windows 8.1",
      "A device whose only driver disc is for Windows 8",
      "The Start screen is the least of the problems: the disk is full, or updates fail forever",
      "A local account with no password, because the kiosk had to be simple",
      "The PC cannot join a newer domain cleanly, or it was never meant to",
      "Nobody is sure whether the software is licensed to that machine",
    ],
    problems: [
      "These PCs were often installed by a shopfitter or an instrument vendor and then forgotten. The operating system is the clue. The real constraint is the touchscreen, the driver or the kiosk shell.",
      "We find that constraint before we suggest a new PC. A new PC that cannot drive the screen is not an upgrade.",
    ],
    whatWeDo: [
      "Identify the shell, the driver and the account the kiosk uses",
      "Image or back up before we update anything",
      "See whether Windows 10 or 11 will run the same shell and driver",
      "If it must stay, remove it from the general network and set a proper account",
      "Document how staff are supposed to restart it, including the gesture or button they actually use",
      "Leave monitoring or a remote path that does not depend on the kiosk user",
    ],
    remote: "Remote support works after we have a path that does not interrupt a customer standing at the screen. Until then, assume a visit.",
    onSite: "Kiosks and tills need a visit. We agree a time outside trade if the screen faces a customer. Restarting it at noon is how you find out it was important.",
    faqs: [
      {
        question: "Is Windows 8.1 any better than Windows 7?",
        answer: "It is still out of support. Treat it as unsupported Windows with a particular driver problem, not as a slightly newer safe option.",
      },
      {
        question: "Can you remove the tile screen and leave it?",
        answer: "Cosmetics are not the job. If the business need is a working kiosk, we spend the time on backup, accounts and the driver.",
      },
      {
        question: "What if the touchscreen is the fault?",
        answer: "We will say so. A digitiser that has failed is a hardware replacement, and we will not rebuild Windows to avoid that conversation.",
      },
      {
        question: "Do you support embedded Windows of that era?",
        answer: "If it is a standard PC underneath, yes. If it is a locked vendor image, we work with the vendor's constraints and we do not wipe it casually.",
      },
    ],
    related: ["windows-7-support", "epos-till-system-support", "industrial-shop-floor-pc-support"],
    services: sharedOsServices,
  },
  {
    slug: "windows-server-2003-support",
    hub: "operating-systems-and-servers",
    name: "Windows Server 2003",
    title: "Windows Server 2003 support",
    description:
      "Windows Server 2003 still holding files, a domain or an old application? We map what depends on it before anyone switches it off. UK on-site and remote.",
    h1: "Windows Server 2003 support before anyone switches it off",
    lede: "A Windows Server 2003 box in a cupboard is often the file share, the old domain, or the only place an application was allowed to live. Switching it off to see what breaks is not a plan.",
    symptoms: [
      "A server nobody has logged into for a year, which everyone is afraid to reboot",
      "SMB1 file shares that newer PCs complain about, or quietly still use",
      "It is the only DNS or DHCP, and the person who knew that has left",
      "Local administrator passwords are on a spreadsheet, or are the same as in 2009",
      "An application vendor said the program must stay on this operating system",
      "A previous engineer proposed a new domain without listing what the old one does",
    ],
    problems: [
      "Server 2003 is far past any reasonable support window. It is also far more tangled than a desktop, because other machines find it by name, by share and by habit. Demoting it casually can take the office offline in ways that do not show up until Monday.",
      "We map dependencies first. Then we image it. Then we move one service at a time, or we contain it if an application cannot move yet.",
    ],
    whatWeDo: [
      "List shares, printers, scheduled tasks, user accounts and what else points at the server",
      "Image the disks and confirm the backup software is not itself running only on this box",
      "Stop it being reachable from the internet",
      "Plan a move of files, DHCP and the application in an order the office can survive",
      "We do not casually demote a domain controller",
      "Document the passwords into a store the client controls, not into our notebook",
    ],
    remote: "Once we know the server and have a safe path, follow-up work is remote. Discovery on an unknown 2003 box is calmer on site.",
    onSite: "Plan a visit. These servers live in cupboards, the login is unknown, and the network around them needs a person with a laptop and time.",
    faqs: [
      {
        question: "Can you virtualise it and leave it?",
        answer: "Often, and that can be a good bridge. A virtual machine still needs isolation, a backup and a note of why it exists. Virtual is not the same as safe.",
      },
      {
        question: "Will newer PCs talk to it?",
        answer: "SMB1 is the usual fight. Turning SMB1 on across the office to save one server is the wrong trade. We would rather move the share.",
      },
      {
        question: "What if it will not boot?",
        answer: "We work from the disks. Tell us if you hear clicking, and do not keep rebooting it while you wait for the appointment.",
      },
      {
        question: "Is Small Business Server different?",
        answer: "Yes. If mail, remote web access and the domain are on one box, use the Small Business Server page. The order of the work changes.",
      },
    ],
    related: ["small-business-server-support", "windows-server-2008-support", "nas-file-server-backup-support"],
    services: ["health-check", "on-site-visit", "stabilise-and-document", "migration-and-modernisation"],
  },
  {
    slug: "windows-server-2008-support",
    hub: "operating-systems-and-servers",
    name: "Windows Server 2008",
    title: "Windows Server 2008 and 2008 R2 support",
    description:
      "Windows Server 2008 or 2008 R2 still hosting an app, SQL or remote desktop? We test the backup, close the exposure and document the roles. UK support.",
    h1: "Windows Server 2008 support for the box the application still lives on",
    lede: "Server 2008 and 2008 R2 are a common home for the one application, the SQL instance and a remote desktop that staff use without thinking. Support has ended. The application has not.",
    symptoms: [
      "Remote desktop is published to the internet, or it was, once, and nobody closed it",
      "SQL Server of a similar age holds the database the office cannot export",
      "A certificate expired and remote access or a website on the server stopped",
      "Backups are a USB disk that someone swaps, and a restore has never been tried",
      "The vendor's instruction is still 'keep this operating system'",
      "Patching was abandoned because an update once broke the application",
    ],
    problems: [
      "2008 is old enough to be dangerous and common enough that firms treat it as normal. The dangerous part is usually not the logo on the case. It is remote desktop on a port forward, a shared administrator login, and a backup that has never been asked to produce a file.",
      "We do the health check with those three things in mind, then we quote a move or a contained virtual machine. Both are legitimate. Neither is 'do nothing'.",
    ],
    whatWeDo: [
      "Test the backup by restoring something real, not by reading a green tick",
      "Close exposure: RDP, old web ports, unnecessary shares",
      "Document the roles, the SQL instance and the service accounts",
      "Separate patching that is safe from changes that need a window and a rollback",
      "Quote a move to a supported server, or a contained VM if the application cannot move yet",
      "Leave a remote path we would be willing to use ourselves",
    ],
    remote: "Follow-up is remote. If RDP is currently open to the world, the first job is to stop that, which may need a visit or an existing VPN.",
    onSite: "We come on site when the server is the firm's only one, credentials are unclear, or we are fitting out-of-band access so a later blue screen does not mean a drive across the county.",
    faqs: [
      {
        question: "2008 or 2008 R2?",
        answer: "Both. R2 is the one we see more. The approach is the same. The details of an upgrade path are not, and we will not confuse them.",
      },
      {
        question: "Can you move SQL Server as well?",
        answer: "We can plan and carry out a move of a modest instance as part of a quoted project. A large database with a vendor attachment needs the vendor in the room, even if that room is a call.",
      },
      {
        question: "Do you take over from our IT company?",
        answer: "Not by default. We do the legacy system they do not want. If they are happy to keep the printers and the Microsoft 365 tenancy, that split works well.",
      },
      {
        question: "What does the health check produce?",
        answer: "A written note: what the server does, whether the backup restored, what is exposed, and a priced next step.",
      },
    ],
    related: ["windows-server-2012-support", "windows-server-2003-support", "classic-asp-support"],
    services: ["health-check", "stabilise-and-document", "remote-support", "migration-and-modernisation"],
  },
  {
    slug: "windows-server-2012-support",
    hub: "operating-systems-and-servers",
    name: "Windows Server 2012",
    title: "Windows Server 2012 and 2012 R2 support",
    description:
      "Windows Server 2012 or 2012 R2 just out of support and quoted as a full network replacement? We keep, contain or move it in proportion to the risk. UK support.",
    h1: "Windows Server 2012 support without replacing the whole network",
    lede: "Server 2012 and 2012 R2 are often the current server in a small firm: files, maybe Hyper-V, maybe SQL. A quote to replace the entire network is not always the proportionate answer.",
    symptoms: [
      "The server went out of support and the insurer, or a cyber check, has started asking",
      "It is a Hyper-V host with guests nobody has listed",
      "File shares and permissions have grown ad hoc",
      "Backups run, and nobody has restored a single document to prove it",
      "A line-of-business vendor is slow to support a newer server",
      "The quote you received was for a new server, new switches, new wifi and a migration, as one number",
    ],
    problems: [
      "2012 is a real risk and a manageable one. Some of these servers should be replaced this quarter. Some should be backed up properly, narrowed, and left while one application is moved. Telling those apart is the work.",
      "We are not interested in a scare that ends in a trolley of new kit. We are interested in a server you understand, a restore you have seen, and a date for whatever must not stay.",
    ],
    whatWeDo: [
      "A health check that lists roles, guests, shares and the backup",
      "A restore test of an agreed file or virtual machine",
      "Close what should not be open, and tidy the accounts that are local administrators",
      "A written recommendation: keep and contain, move one role, or replace",
      "Fixed-price project work for the path you accept",
      "A care plan if the server remains",
    ],
    remote: "2012 servers are usually reachable, so a good deal of the health check can be remote if access is already safe. We will not open a new port forward to make the health check easier.",
    onSite: "We come on site to prove physical access, to fit out-of-band management, or when the server room and the people are easier to understand in person. Travel in our listed towns is in the day rate.",
    faqs: [
      {
        question: "Is 2012 R2 an emergency?",
        answer: "It is unsupported, so it is not something to ignore. It is rarely a reason to stop the business this afternoon unless it is exposed to the internet or the backup is fiction. The health check tells you which.",
      },
      {
        question: "Can you work alongside our existing IT provider?",
        answer: "Yes. Give us a named contact. We will not change their tenancy or their firewall without them.",
      },
      {
        question: "Do you replace hardware?",
        answer: "We specify what is needed and can fit a straightforward server. We do not pretend to be a warehouse of new kit, and we will not tie the advice to a product we sell.",
      },
      {
        question: "What is the day rate for?",
        answer: "Work outside a fixed quote, or a day you want us on site before a quote is agreed. The rate is published on the pricing page.",
      },
    ],
    related: ["windows-server-2008-support", "small-business-server-support", "nas-file-server-backup-support"],
    services: ["health-check", "stabilise-and-document", "care-plans", "migration-and-modernisation"],
  },
  {
    slug: "small-business-server-support",
    hub: "operating-systems-and-servers",
    name: "Small Business Server",
    title: "Small Business Server support",
    description:
      "SBS 2003, 2008 or 2011 still doing email, files and remote access on one box? We map the roles, prove the backup and unpick it without a Monday outage. UK support.",
    h1: "Small Business Server support when one box does everything",
    lede: "Small Business Server put email, files, remote web access and the domain on a single server. That was convenient. It is now the reason a certificate, a disk or a reboot can stop the whole firm.",
    symptoms: [
      "SBS 2008 or 2011, sometimes 2003, with a console full of red",
      "Exchange of that era is still the company email, or it was meant to be migrated and was not",
      "Remote Web Workplace or a similar portal is still published",
      "SharePoint of that generation is either unused or secretly important",
      "The backup is the SBS wizard to a USB disk",
      "Every migration quote you have received starts with fear and a large number",
    ],
    problems: [
      "SBS fails as a bundle. Mail, names and files depend on each other, so a careful engineer does not start with the interesting part. We start with a restore test and a list of who uses Outlook, the shares and the remote page.",
      "The way out is usually Microsoft 365 or another mail host, a simple file server, and the old box kept only for what truly cannot move. The order matters more than the products.",
    ],
    whatWeDo: [
      "Map mailboxes, shares, remote access and the domain before we change any of them",
      "Prove a backup, or say that you do not have one",
      "Stop the server being the front door: close the old remote portal if it is exposed",
      "Unpick in an order that keeps mail and files available",
      "Leave the old server archived and off the internet if history must stay for a while",
      "Hand the mailboxes and the files over with a note your accountant and your staff can follow",
    ],
    remote: "Once access is safe, much of the unpicking is remote. Discovering an unknown SBS that is open to the internet starts with closing that, which may be a visit.",
    onSite: "A first visit is common: the box is in a cupboard, the wizard has been ignored, and someone needs to be there when we reboot it. We fit a safer remote path as part of that visit.",
    faqs: [
      {
        question: "Can you move our email without losing mail?",
        answer: "That is the aim, with a copy kept until people have opened their new mailbox and found last year's post. We do not cut Exchange over and hope.",
      },
      {
        question: "What about PCs joined to the SBS domain?",
        answer: "They are part of the map. A new login method is a staff change, not only a server change, and we plan it that way.",
      },
      {
        question: "Is SBS 2011 safer than 2008?",
        answer: "It is newer and still unsupported. Treat the bundle, not the version, as the problem.",
      },
      {
        question: "We also have a separate file server.",
        answer: "Good. Tell us on the triage call. The health check covers the set of machines, not a logo.",
      },
    ],
    related: ["legacy-email-exchange-support", "windows-server-2008-support", "windows-server-2003-support"],
    services: ["health-check", "on-site-visit", "migration-and-modernisation", "stabilise-and-document"],
  },
];
