import type { SystemPage } from "../types";

export const networkSystems: SystemPage[] = [
  {
    slug: "nas-file-server-backup-support",
    hub: "networks-and-infrastructure",
    name: "NAS, files and backups",
    title: "Old NAS, file server and backup support",
    description:
      "NAS degraded, file server full, or a backup that has never been restored? We test a restore and tidy who can see the shares. UK on-site and remote.",
    h1: "NAS, file server and backup support when the green light is not enough",
    lede: "A Synology, a Netgear, a Windows file server or a tape in a drawer is often the only copy of the Access backend, the photos and the accounts archive. A green light is not a restore. We test one.",
    symptoms: [
      "A disk has failed or the volume is degraded, and the alert was an email nobody receives",
      "The share is full, or permissions have become everyone-can-edit",
      "Backup software has reported success for years and a restore has never been tried",
      "Tapes or USB disks are in a drawer, unlabelled, or in the same room as the server",
      "The only copy of a database or a photo library is on the NAS",
      "Ransomware worry, because the backup is online and writable by the same people as the files",
    ],
    problems: [
      "File storage fails in two ways: the disks, and the belief that a backup exists. Both are fixable, and both should be fixed before a migration, a new server or a speech about the cloud.",
      "We would rather hand you one restored folder and a diagram than a new box with the same hopeful job on it.",
    ],
    whatWeDo: [
      "Check the disks, the RAID state and the alerts",
      "See who can read and change the important shares",
      "Pick an agreed file and restore it, timing how long it took",
      "Move a backup copy somewhere a ransomware job on the server cannot simply encrypt",
      "Document the shares the business actually uses",
      "Quote a replacement NAS or server only if the hardware is the risk",
    ],
    remote: "A NAS with a working admin page can be checked remotely. A restore test that might affect a live share is agreed first. If the admin page is published to the internet, closing that is the first change.",
    onSite: "We come on site for dead disks, unlabelled tapes, a server that will not boot, and anywhere the only access is a monitor in a cupboard. We label what we touch.",
    faqs: [
      {
        question: "Can you recover a failed RAID?",
        answer: "Sometimes, if you have stopped writing to it. Do not keep rebuilding it while you wait. Tell us the model and whether it is still online. If the disks need a clean-room recovery, we will say so rather than guess.",
      },
      {
        question: "Is a cloud sync a backup?",
        answer: "Only if a deleted or encrypted file can be brought back from a point in time. A sync that copies the encryption is not a backup. We check which one you have.",
      },
      {
        question: "Do you sell a particular NAS?",
        answer: "No. We will recommend a straightforward replacement when you need one. The advice is not tied to a brand we resell.",
      },
      {
        question: "How often should we restore-test?",
        answer: "Monthly is the figure we put in the Watch care plan, for the backup we have agreed. A test you never do is a story.",
      },
    ],
    related: ["windows-server-2012-support", "legacy-network-firewall-support", "microsoft-access-database-support"],
    services: ["health-check", "on-site-visit", "care-plans", "emergency-break-fix"],
  },
  {
    slug: "legacy-network-firewall-support",
    hub: "networks-and-infrastructure",
    name: "Networks and firewalls",
    title: "Old router, firewall and network support",
    description:
      "Old DrayTek, SonicWall, WatchGuard, Cisco or a BT router that is also the firewall? We draw it, close the open ports and separate the till or the machines. UK support.",
    h1: "Old router and firewall support when the network is a folk memory",
    lede: "The router in the cupboard is often the firewall, the VPN and the wifi. It was set up by someone who has left. Port forwards remain because something once needed them. We draw it and close what should be closed.",
    symptoms: [
      "An ageing DrayTek, SonicWall, WatchGuard, Cisco, ZyXEL or ISP router that no longer receives proper updates",
      "Remote desktop or a server is port-forwarded to the internet",
      "The wifi, the tills and the workshop are one flat network",
      "A VPN exists that only one person can explain",
      "There is no drawing, and the admin password is on a sticky note or lost",
      "A new firewall quote arrived as part of a full network replacement you are not ready to buy",
    ],
    problems: [
      "Old edge devices fail in two stages. First they stop getting fixes. Then someone is afraid to replace them because the VPN and the port forwards are undocumented. The fear is reasonable. The answer is a drawing, not a leap.",
      "We are not a security operations centre. We will not watch your firewall at 3am. We will leave you with a device that is supported, a picture of what it allows, and passwords in a store you control.",
    ],
    whatWeDo: [
      "Export or write down the rules, the VPN and the port forwards before anything is replaced",
      "Close remote access that does not need to be open, and record what was closed",
      "Separate the till network or the machine network where the switches allow it",
      "Replace the edge device when it is the risk, in a window, with a way back",
      "Put wifi guests somewhere that cannot see the server",
      "Hand over admin in a password manager you own",
    ],
    remote: "Rule review can be remote if we already have a safe admin path. We will not ask you to expose the admin page so we can see it.",
    onSite: "Replacement day is on site. So is the first visit to a cupboard nobody has opened. We label cables we move. In our listed towns, travel sits inside the day rate.",
    faqs: [
      {
        question: "Can you work with our IT company?",
        answer: "Yes. Many IT companies are glad to have the old firewall documented. We will not lock them out.",
      },
      {
        question: "Is a new firewall the health check?",
        answer: "No. The health check is the drawing and the risks. The new firewall is a quoted day or a fixed install if you want it.",
      },
      {
        question: "What if the router is the phone system too?",
        answer: "Tell us. We do not reboot an ISP router that is also the phones without a plan for the phones.",
      },
      {
        question: "Do you do penetration tests?",
        answer: "No. We close the obvious doors and write them down. A formal test is a different service from a different firm.",
      },
    ],
    related: ["nas-file-server-backup-support", "windows-server-2012-support", "industrial-shop-floor-pc-support"],
    services: ["health-check", "on-site-visit", "stabilise-and-document", "remote-support"],
  },
  {
    slug: "legacy-email-exchange-support",
    hub: "networks-and-infrastructure",
    name: "Legacy email",
    title: "Exchange 2010 and legacy email support",
    description:
      "Exchange 2010, 2013 or SBS mail stopped, or a migration to Microsoft 365 was parked? We get mail flowing, prove a backup and plan a move that keeps history. UK support.",
    h1: "Legacy email support when Exchange or SBS mail has stalled",
    lede: "Exchange 2010, Exchange 2013, or mail on Small Business Server, still carries a lot of UK firms. When a certificate expires or the database dismounts, the office does not politely wait.",
    symptoms: [
      "Outlook only works inside the office, or it has stopped working there too",
      "A certificate expired and external mail or phones stopped authenticating",
      "The mailbox database dismounted, or the disk filled",
      "A migration to Microsoft 365 was quoted, started, or quietly parked",
      "PST files on laptops are the only copy of a leaver's mail",
      "The mail server and the file server are the same SBS box",
    ],
    problems: [
      "Mail is both urgent and easy to damage. Restarting services at random, or cutting over to a new host without a copy, is how a firm loses a year of correspondence. We get mail flowing, then we prove we can restore a mailbox, then we plan the move.",
      "We can also support the unfashionable choice: keep the old server off the internet as an archive for a defined period, after mail has moved. That is a decision, not a default.",
    ],
    whatWeDo: [
      "Get mail sending and receiving again, and say what we changed",
      "Check disk, database and certificate dates",
      "Prove a mailbox restore, or tell you the backup cannot do it",
      "List mail flow: smarthost, spam filter, phones, scanners that email scans",
      "Plan a move that keeps history, including the scanners and the shared mailboxes people forget",
      "Close remote access to the old server once it is no longer the live system",
    ],
    remote: "Mail repair is often remote, as long as we have a console or a safe admin path. If email is our only way to reach you, give us a phone number that is not a mailbox on that server.",
    onSite: "We come on site when the server will not boot, the disk is full and local, or mail is bundled with SBS and the cupboard needs a person. The visit includes a plan for remote work afterwards.",
    faqs: [
      {
        question: "Can you migrate us to Microsoft 365?",
        answer: "Yes, as a quoted project, including the awkward parts: shared mailboxes, aliases, scanners and the archive. We do not flip the DNS and leave.",
      },
      {
        question: "What if we want to keep the old mail for reference?",
        answer: "We can leave a read-only archive off the public internet for an agreed time. It still needs a backup and a note of who can open it.",
      },
      {
        question: "Do you support newer Exchange as well?",
        answer: "The pages and the care are aimed at versions that are out of support or stuck on SBS. If you are on a supported Exchange and the vendor or your IT firm covers it, start with them.",
      },
      {
        question: "A scanner stopped emailing.",
        answer: "That is often the whole fault. Tell us. It is a mail-flow problem, not a reason to replace the copier and the server in one go.",
      },
    ],
    related: ["small-business-server-support", "windows-server-2008-support", "legacy-network-firewall-support"],
    services: ["emergency-break-fix", "health-check", "migration-and-modernisation", "on-site-visit"],
  },
];
