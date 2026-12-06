import type { SystemPage } from "../types";

export const industrialSystems: SystemPage[] = [
  {
    slug: "industrial-shop-floor-pc-support",
    hub: "industrial-and-shop-floor",
    name: "Shop-floor PCs",
    title: "Industrial and shop-floor PC support",
    description:
      "A dusty PC runs a machine, a tester or the workshop paperwork, and there is no spare? We image it, isolate it and write the start-up steps down. UK on-site support.",
    h1: "Shop-floor PC support when the line stops if it reboots",
    lede: "The PC screwed to the machine is not office IT. Dust, a shared password and a vendor who said never to update it are normal. If it dies, production dies. We treat it that way.",
    symptoms: [
      "A production stop when one PC reboots, loses a network drive, or waits on a Windows update",
      "The OEM or integrator said do not patch it, and then disappeared",
      "The password is on a label, and everyone uses it",
      "There is no spare PC, no image and no written start-up",
      "The machine network and the office network are the same cables",
      "A near miss: the disk filled, a fan failed, or a Windows 7 panel PC is getting slower",
    ],
    problems: [
      "Manufacturers and workshops live with these PCs because the alternative is a new control system. The risk is not only ransomware. It is a Monday morning with a dead disk and a fitter who knows the sequence only by habit.",
      "We do not arrive to modernise the factory. We arrive to make this PC recoverable, separate from the office, and boring.",
    ],
    whatWeDo: [
      "Agree a downtime window with the people who run the line, not only with the office",
      "Image the disk and, if we can, prepare a spare disk or a spare PC and boot it once",
      "Put the machine PC on its own network segment, away from email and the accounts share",
      "Replace the shared sticky-note password with a method the operators can still use",
      "Write a one-page start-up and shutdown, in the words the shift already uses",
      "Fit remote access that a production manager understands, for the next failure",
    ],
    remote: "After the visit, remote support is how small faults get looked at without a call-out. The first piece of work is almost always on site. A machine PC with no safe remote path cannot be nursed from a laptop at home.",
    onSite: "We come to the workshop. We need to see the dust, the lead and the operator. Visits in our listed towns are at the day rate with travel included. Farther plants are quoted first.",
    faqs: [
      {
        question: "Will you update Windows on a machine PC?",
        answer: "Not unless we have an image, a window, and a reason. Many of these PCs must stay on the version the machine was built for. Containment is the work.",
      },
      {
        question: "Do you program the machine?",
        answer: "No. We look after the PC. If the fault is in the PLC or the safety circuit, we stop and say so. See the HMI page for the boundary.",
      },
      {
        question: "Can you work around a live shift?",
        answer: "Yes, if the supervisor agrees the window. We do not reboot a running line because the calendar looked free.",
      },
      {
        question: "What if the integrator still exists?",
        answer: "Call them for the machine. Call us if they will not touch the PC, the network or the backup. We can work beside them.",
      },
    ],
    related: ["plc-scada-hmi-support", "windows-xp-support", "windows-7-support"],
    services: ["on-site-visit", "health-check", "care-plans", "emergency-break-fix"],
  },
  {
    slug: "plc-scada-hmi-support",
    hub: "industrial-and-shop-floor",
    name: "PLC and SCADA HMI PCs",
    title: "PLC, SCADA and HMI PC support",
    description:
      "HMI or SCADA PC frozen, runtime missing, or the engineer who installed Wonderware, WinCC or FactoryTalk has retired? We look after the PC and the project backup, not the safety logic.",
    h1: "HMI and SCADA PC support when the screen on the line has frozen",
    lede: "The panel PC running the HMI is a computer, even when it is bolted to a cabinet. We back up the project, keep the runtime available, and we do not edit safety PLC logic.",
    symptoms: [
      "A Wonderware, WinCC, FactoryTalk, Citect or similar screen is frozen or will not start",
      "The runtime licence or a USB dongle is missing after a disk failure",
      "The project file that could rebuild the screen has never been copied off the panel",
      "The engineer who installed it has retired, and the panel password is unknown",
      "The HMI, the office PCs and a guest wifi share one flat network",
      "A controls quote arrived for a full replacement when the PC disk was the fault",
    ],
    problems: [
      "SCADA and HMI work is easy to overclaim. The rates in engineering adverts are for controls engineers. Our work is the PC, the runtime, the backup of the project, and the network between the screen and the controller.",
      "If the fault is inside the PLC, a safety program, or a drive, we stop. We can attend with your controls engineer. We will not learn functional safety on your line.",
    ],
    whatWeDo: [
      "Stabilise the PC: disk, operating system, runtime, dongle, and a reboot procedure",
      "Copy the project and the runtime licence notes somewhere that is not the panel itself",
      "Document the version, the vendor and the password location you choose",
      "Separate the machine network from the office where the cabling allows",
      "Agree what a future remote session may touch, and what it must not",
      "Introduce a controls specialist when the work crosses into the controller",
    ],
    remote: "A remote session on a live HMI can stop production if someone clicks the wrong thing. We only do that after an on-site agreement, with a named person on the line.",
    onSite: "Expect a visit. We need the cabinet, the shift supervisor and a window. Out-of-band access, such as a managed power switch or a KVM, is fitted so the next freeze does not need the same drive.",
    faqs: [
      {
        question: "Will you edit the PLC program?",
        answer: "No. We do not change ladder, structured text or safety PLC logic. We will help your controls engineer with the PC around it.",
      },
      {
        question: "The screen is blank. Is that the PC?",
        answer: "Sometimes. A blank panel can be a disk, a loose lead, a runtime licence or a dead display. We find out before anyone orders a new line.",
      },
      {
        question: "Can AI diagnose a SCADA fault?",
        answer: "It can help read a manual or an exported project. It cannot see a loose earth. The person on site is the point.",
      },
      {
        question: "Do you cover building-management PCs as well as factory lines?",
        answer: "Yes, if it is an old supervisory PC rather than a live safety system. Tell us the product name on the triage call.",
      },
    ],
    related: ["industrial-shop-floor-pc-support", "windows-xp-support", "legacy-network-firewall-support"],
    services: ["on-site-visit", "emergency-break-fix", "health-check", "care-plans"],
  },
  {
    slug: "epos-till-system-support",
    hub: "industrial-and-shop-floor",
    name: "EPOS and tills",
    title: "Old EPOS and till system support",
    description:
      "Till down on a trading day, or an old EPOS system stuck on Windows 7? We get sales moving if we can, back up the product file and keep card data out of scope. UK support.",
    h1: "Old till and EPOS support when trade cannot wait",
    lede: "A till that will not open is a Saturday problem, not an IT backlog. We get it taking sales again if that is possible, and we back up the product and sales data while we are there.",
    symptoms: [
      "The till software will not start, or it starts and cannot see the printer, the drawer or the back office",
      "The program is an old package on Windows 7 or Windows XP, and the vendor is gone",
      "End of day is stuck, or yesterday's file never reached the back-office PC",
      "The product file and prices live on one PC with no copy",
      "Card software, the till and the office share one network and one password",
      "A replacement system was sold, and the old one still has the only history",
    ],
    problems: [
      "Tills fail in public. The pressure is to click anything. That is how a product database gets overwritten on the busy day. We slow down just enough to copy the data, then we go for sales.",
      "We are not a card acquirer and we do not want cardholder data. If the fault is inside the PIN pad or the acquirer's software, we involve them. We will not store PANs, ask you to email a till backup that might contain them, or widen who can see the payment PC.",
    ],
    whatWeDo: [
      "Get the till able to take a sale, including a documented fallback if the software cannot be raised today",
      "Copy product, price and sales files to somewhere that is not the till",
      "Write down the vendor, the version and the back-office path",
      "Separate the till network from the office and from any guest wifi",
      "Leave a restart card the staff can follow without a password lesson",
      "Quote a replacement only after the current data is safe",
    ],
    remote: "A till that is already on a safe remote tool can be triaged remotely, which matters on a Saturday morning. We will not talk a member of staff through installing an unknown remote-control product while a queue is watching.",
    onSite: "Most first visits are on site, outside trading if we can, during trading if we must. Tell us the postcode and whether card takings are affected. Travel in our listed towns is included in the day rate.",
    faqs: [
      {
        question: "Can you come during trading?",
        answer: "Yes, if the till is down. Say so on the emergency callback. If it can limp through the day, an evening visit is kinder to staff and to the data.",
      },
      {
        question: "Do you handle chip and PIN faults?",
        answer: "We will check cables and whether the till software is talking. The acquirer owns the payment service. We do not take card data away to test it.",
      },
      {
        question: "We have four tills and a back office.",
        answer: "That is a normal small estate. The health check covers how they sync, not only the till that failed today.",
      },
      {
        question: "What if the only backup is last year's?",
        answer: "Then today's product file is the backup, as soon as we can copy it. We will tell you that plainly.",
      },
    ],
    related: ["windows-7-support", "nas-file-server-backup-support", "legacy-network-firewall-support"],
    services: ["emergency-break-fix", "on-site-visit", "health-check", "care-plans"],
  },
];
