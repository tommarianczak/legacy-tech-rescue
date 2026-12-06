import type { Hub } from "../types";

export const hubs: Hub[] = [
  {
    slug: "databases-and-office",
    name: "Databases and Office",
    title: "Access, Excel, VBA and FoxPro support",
    description:
      "Rescue for Microsoft Access databases, Excel workbooks, VBA and FoxPro when the file the business runs on has broken or only opens on one PC.",
    h1: "Databases and Office systems that still run the business",
    lede: "The database or the spreadsheet is often the real system, even when nobody called it one. We keep it opening, backed up and understood.",
    body: [
      "Small firms run on Access, on a workbook full of macros, or on a FoxPro program written when the company was half its present size. It fails on a Monday, the person who built it has left, and a general IT contract does not want the job.",
      "We start with a fixed-price health check where we can, document what the file actually does, and only then talk about repair or replacement. Replacing it on day one is how history gets lost.",
    ],
  },
  {
    slug: "legacy-applications-and-code",
    name: "Legacy applications and code",
    title: "VB6, classic ASP, Delphi, Sage, PHP and COBOL support",
    description:
      "Support for old business software and the code behind it: VB6, classic ASP, Delphi, Sage, IBM i, COBOL, legacy PHP and old WordPress.",
    h1: "Old applications and code, kept running on purpose",
    lede: "If the program still takes the orders, pays the suppliers or runs the website, it deserves a careful engineer, not a shrug.",
    body: [
      "These systems are awkward because the tools that built them are old, the install lives on one machine, or the source has drifted away from the program people actually use. We separate those problems. First the business can work. Then we write down how it works. Then, if you want, we plan a move.",
      "Deep changes are quoted as a fixed piece of work. We do not learn a platform on your live system, and we will say when a specialist partner should take the part we should not guess at.",
    ],
  },
  {
    slug: "operating-systems-and-servers",
    name: "Operating systems and servers",
    title: "Windows XP, 7, 8 and old Windows Server support",
    description:
      "Support for Windows XP, 7 and 8 PCs, and for Windows Server 2003, 2008, 2012 and Small Business Server that a firm still depends on.",
    h1: "Old Windows PCs and servers, contained and kept available",
    lede: "Unsupported Windows is a risk. Switching it off on a whim is often a bigger one. We make the risk smaller without stopping the work.",
    body: [
      "A line-of-business program, a machine, or a shared file is the reason these machines are still here. The operating system is the box they live in. We image it, take it off the open network where we can, and write down how to rebuild it.",
      "We will not tell you that Windows XP can be made safe in the modern sense. We will tell you how to keep the one job it does, and what a planned replacement looks like.",
    ],
  },
  {
    slug: "industrial-and-shop-floor",
    name: "Industrial and shop-floor",
    title: "Shop-floor PCs, HMI panels and old till support",
    description:
      "Support for industrial PCs, PLC and SCADA HMI computers, and old EPOS tills that production or trade still depends on.",
    h1: "Shop-floor PCs, HMI screens and tills",
    lede: "When the PC on the machine stops, the line stops. We look after that computer, the screen it runs, and the till that takes the money.",
    body: [
      "Manufacturers, warehouses, plant hire yards and shops often have one dusty PC that nobody is allowed to update. The integrator has gone. The password is on a label. There is no spare.",
      "We image it, isolate it, and agree a start-up note with the people who use it. We do not edit safety PLC logic. If the fault is inside the controller, we stop at that boundary and say so.",
    ],
  },
  {
    slug: "networks-and-infrastructure",
    name: "Networks and infrastructure",
    title: "Old NAS, firewall, router and Exchange support",
    description:
      "Support for old file servers and NAS devices, backups that have never been restored, ageing routers and firewalls, and legacy email such as Exchange 2010.",
    h1: "File servers, backups, old networks and legacy email",
    lede: "The cupboard in the office is often the whole company: the files, the mail, and a router that is also the firewall.",
    body: [
      "A green backup light is not a backup. We test a restore, draw what the network actually does, and close the doors that were left open because something once needed them.",
      "Mail, files and remote access can be unpicked in an order that does not take the firm offline on a Monday. That order is the work.",
    ],
  },
];
