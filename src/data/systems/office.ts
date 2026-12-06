import type { SystemPage } from "../types";

export const officeSystems: SystemPage[] = [
  {
    slug: "microsoft-access-database-support",
    hub: "databases-and-office",
    name: "Microsoft Access",
    title: "Microsoft Access database rescue",
    description:
      "Access database broken, corrupt or stuck on one PC? We recover it, back it up properly and document the forms, queries and VBA. Fixed prices, UK-wide remote or on site.",
    h1: "Microsoft Access database support when it will not open",
    lede: "If the .accdb or .mdb that runs the office has corrupted, bloated or started refusing people, you do not need a new system this afternoon. You need the database back, and a copy that restores.",
    symptoms: [
      "Access says the database is an unrecognised format, or it opens and then locks",
      "Only one PC can open the file, or everyone is kicked out when someone leaves a form open",
      "The file has grown huge, compact and repair fails, or it was never split into front end and back end",
      "Macros are disabled after an Office update, or a 32-bit database will not run on 64-bit Office",
      "Forms and reports exist, but nobody can explain which query the month-end actually uses",
      "The backend sits on a laptop or a share with no tested backup",
    ],
    problems: [
      "Access databases become the accounts, the jobs book and the stock list without anyone planning it. Years later the file is both the application and the data, the VBA is password-protected or simply unknown, and a Windows or Office update is enough to stop the firm.",
      "The usual advice is to replace it. Replacement is often right later. It is the wrong first move when the only copy of the customers is inside a file that will not compact. We get a trustworthy copy first, then we say what a move would really involve.",
    ],
    whatWeDo: [
      "Recover the file where it can be recovered, and say plainly when a table is beyond repair",
      "Split front end and data if they are still in one file, and stop the database living on one person's laptop",
      "Read the forms, queries and VBA, and write down what the business process actually is",
      "Set a backup that we have restored, not a copy that has never been opened",
      "Lock design changes down so the next keen person does not edit the live file",
      "Quote a later move to SQL Server or a small web application only for the parts that earn it",
    ],
    remote: "Remote work is usually possible when we can reach the PC that has Access installed and the file is on a share we can see. We can read forms and VBA, compact a copy, and document the database without standing next to it.",
    onSite: "We come on site when the file only exists on one PC, the network share is a tangle, passwords are lost, or several people need the database back the same day. We image that PC before we experiment.",
    faqs: [
      {
        question: "Can you repair a corrupt Access database?",
        answer: "Often, yes, from the file itself or from the last backup that actually opens. We work on a copy, tell you which tables came back, and we do not compact the only original until a second copy exists.",
      },
      {
        question: "Do you rewrite Access systems?",
        answer: "We repair and document first. A rewrite is a separate, fixed-price project once we know which forms the business uses every day. Replacing twenty years of VBA in a week is how data goes missing.",
      },
      {
        question: "Will it work with Microsoft 365?",
        answer: "Sometimes. Bitness, trusted locations and disabled macros are the usual blockers. We test on a copy and leave you with a note of the Office version it needs, rather than hoping an update is kind.",
      },
      {
        question: "How do we start?",
        answer: "Book a free 15-minute triage call, or ask for the fixed-price health check. If the database is down today, use the emergency callback and we will aim to phone within the hour in working hours.",
      },
    ],
    related: ["vba-excel-macro-support", "foxpro-support", "sage-accounting-erp-support"],
    services: ["emergency-break-fix", "health-check", "stabilise-and-document", "migration-and-modernisation"],
  },
  {
    slug: "vba-excel-macro-support",
    hub: "databases-and-office",
    name: "VBA and Excel macros",
    title: "Excel VBA and macro repair",
    description:
      "Excel macro broken after an Office update, or a workbook only one person can run? We read the VBA, restore the process and document it. UK remote or on site.",
    h1: "Excel and VBA support when the macros have stopped",
    lede: "The workbook is the system: orders, commissions, a price list, a production plan. When the buttons do nothing, the day stops. We read the code and put the process back.",
    symptoms: [
      "Macros are disabled, or a workbook opens in Protected View and the buttons are dead",
      "A compile error appeared after a move from 32-bit to 64-bit Office",
      "The file only runs on one laptop, with links to an Access database or a drive letter that no longer exists",
      "The VBA project is password-protected and the person who knew it has left",
      "A shared workbook corrupts, or two people overwrite each other's version",
      "The sheet is slow, full of hidden names, or it emails from a mailbox that has changed",
    ],
    problems: [
      "Excel is a reasonable place to start a process and a poor place to leave it for ten years. The logic sits in cells, named ranges and VBA that nobody has read since it was written. A Microsoft 365 update, a new laptop, or a leaver is enough to break it.",
      "We do not begin by scolding the workbook. We find out what decision it makes for the business, get that decision working again, and then tell you whether it should stay in Excel or become something sturdier.",
    ],
    whatWeDo: [
      "Open the workbook on a copy and trace what each button and scheduled macro does",
      "Fix the immediate break: references, bitness, disabled macros, missing files",
      "Write a short note of the inputs, the outputs and the person the process belongs to",
      "Move the master file off a single laptop and onto a place that is backed up",
      "Add a few checks so a blank cell cannot silently produce a wrong total",
      "Quote a replacement only if the workbook has outgrown a sheet",
    ],
    remote: "VBA is well suited to remote work. If we can open the workbook, we can read it, test it and document it. Screen sharing with the person who runs the sheet is often enough.",
    onSite: "We come in when the workbook depends on a local drive, a scanner, an old printer, or a machine that is not allowed on the internet. We also come when several people need showing the restored process the same day.",
    faqs: [
      {
        question: "Can you recover a VBA password?",
        answer: "Sometimes the protection is trivial and sometimes it is not. We will not pretend there is a magic key. If the password is lost we look for an older unlocked copy, and we agree with you before any attempt that could damage the file.",
      },
      {
        question: "Is it safe to keep this in Excel?",
        answer: "For a process one person runs, with a backup and a note, often yes. For money, stock or anything several people edit at once, we will say so and quote a sturdier home for it.",
      },
      {
        question: "Do you use AI to read the macros?",
        answer: "Yes, to read and draft a map of the code more quickly. A person checks that map against the workbook before we change anything, and we do not paste your file into a public chat tool.",
      },
      {
        question: "How fast can you look?",
        answer: "A triage call is fifteen minutes. If the sheet is blocking today's work, ask for an emergency callback. The health check is the fixed-price way to have it read properly.",
      },
    ],
    related: ["microsoft-access-database-support", "legacy-php-support", "sage-accounting-erp-support"],
    services: ["emergency-break-fix", "health-check", "stabilise-and-document", "migration-and-modernisation"],
  },
  {
    slug: "foxpro-support",
    hub: "databases-and-office",
    name: "FoxPro",
    title: "FoxPro and Visual FoxPro support",
    description:
      "FoxPro or Visual FoxPro application down, missing its runtime, or stuck on an old PC? We get the data open, repair tables and plan a careful exit. UK support.",
    h1: "FoxPro support when the program or the tables will not open",
    lede: "Visual FoxPro and the older FoxPro programs are still the stock system, the hire desk or the membership list in plenty of firms. When the runtime or the indexes break, we put the data back in reach.",
    symptoms: [
      "The program asks for a runtime that is not installed, or it only starts on a Windows 7 PC in the corner",
      "A DBF opens with scrambled text, or an index has corrupted after a power cut",
      "Reports stopped after a printer change, or a path points at a drive letter from an old server",
      "The original discs, dongle or source are in a drawer, and nobody has built the program in years",
      "A consultant quoted a full replacement and could not open last year's history",
      "Two copies of the data exist and nobody knows which one the office used last week",
    ],
    problems: [
      "FoxPro applications hide in plain sight. The screens look dated, so people assume the data is dated too. It is often the only complete history the firm has. A failed index or a missing runtime DLL is enough to make that history look lost.",
      "The platform is long out of Microsoft's hands. That does not mean this month's job is a rewrite. The job is a running program, a clean copy of the tables, and a written route out for when you choose to take it.",
    ],
    whatWeDo: [
      "Get the runtime working on a maintained PC or a contained virtual machine",
      "Repair tables and rebuild indexes from a copy, and show you a row count before and after",
      "Find out whether you have source code, a dongle and a build machine, and write that down",
      "Export a clean copy of the data so it is not trapped in DBF files",
      "Document the menus people actually use, which is rarely all of them",
      "Quote a staged move once the data is trustworthy",
    ],
    remote: "If the PC that runs FoxPro can be reached safely, we can do a great deal remotely: runtime repairs, table checks and exports. A dead machine with no remote access needs a visit or a disk we can image.",
    onSite: "We come on site to image the only PC, to deal with a dongle, or when the program sits next to a warehouse process that cannot wait. We isolate that PC from the rest of the network before we leave a remote path in place.",
    faqs: [
      {
        question: "Can you convert FoxPro to something modern?",
        answer: "Yes, as a planned project after the data is safe. We move the tables and the screens people use, and we check totals against the old system. We do not switch the firm over on a promise.",
      },
      {
        question: "What if we have no source code?",
        answer: "We can still keep the compiled program running and extract the data. Changes to behaviour are much harder without source, and we will say that before we quote them.",
      },
      {
        question: "Is the old PC a lost cause?",
        answer: "Not until it has been imaged. Even a machine that barely boots can hold the only runtime and the only data. We copy first.",
      },
      {
        question: "Who is this for?",
        answer: "Distributors, clubs, workshops and family firms whose FoxPro system was written for them and then outlived the author. If a product vendor still supports you, call them first. If they do not, call us.",
      },
    ],
    related: ["microsoft-access-database-support", "delphi-support", "vb6-application-support"],
    services: ["health-check", "stabilise-and-document", "migration-and-modernisation", "on-site-visit"],
  },
];
