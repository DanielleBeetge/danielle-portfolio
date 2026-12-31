/* Compiled from data.jsx. Edit the .jsx and rebuild. */
var DS = window.CardinalPortfolioDesignSystem_3dfbe2;
var PROJECTS = [{
  slug: "global-payroll",
  title: "Global Payroll",
  theme: "Payroll & EOR",
  company: "Playroll",
  year: "2025–now",
  months: "2025 – present",
  role: "Product designer (whole product)",
  team: "Multiple engineering squads · PMs",
  tone: "mint",
  outcome: "One place to run and review payroll across countries",
  verified: "",
  summary: "A centralised payroll product for companies paying people in more than one country, designed end to end.",
  problem: "No existing product let companies manage payroll across multiple countries in one place. Every country meant another provider, another process and another set of rules.",
  problemDetail: "I design the whole product: the end-to-end payroll process, analytics, custom reports, pay group configuration, integrations and data mapping. It has to account for local tax, statutory deductions and currencies across 35+ markets without making the employer learn every jurisdiction.",
  constraints: [["Multi-jurisdiction", "Local tax, statutory deductions and labour law in every market"], ["Multi-vendor data", "Payroll data arrives from many providers in different formats"], ["Financial accuracy", "Variances must be caught before payroll is approved"]],
  process: [["01", "Pay group configuration", "Set up how, when and where each group of employees is paid."], ["02", "Integrations & data mapping", "Bring HR and payroll data from any source into one structure."], ["03", "End-to-end payroll", "Run, review and approve each pay run, with variances flagged."], ["04", "Analytics & custom reports", "Reports finance, HR and leadership can build and share themselves."]],
  outcomeTitle: "payroll, in one place",
  stats: [["35+", "Markets for in-country payroll", "Playroll.com"], ["60+", "Currencies supported", "Playroll.com"], ["80%", "Less payroll processing time", "Playroll.com"]],
  note: "Key decision: on payslip validation, my manager had a different view of the user flow. I countered with facts, presenting feedback from clients. The evidence made the case: my manager agreed, and my flow went ahead."
}, {
  slug: "eor-onboarding",
  title: "EOR onboarding & offboarding",
  theme: "Payroll & EOR",
  company: "Playroll",
  year: "2025–now",
  months: "2025 – present",
  role: "Product designer (onboarding and offboarding flows)",
  team: "Engineering squads · PM · sales, legal and operations",
  tone: "lime",
  outcome: "Offboarding: 3+ weeks of email → self-serve",
  verified: "",
  summary: "Client onboarding that activates the moment the agreement is signed, and self-serve terminations, resignations and contract endings.",
  problem: "Both ends of the employer-of-record relationship were slow. To start, a client had to sign Playroll's master service agreement (MSA) on the platform, with handoffs between systems, slow document syncing and manual countersigning. To end employment (a termination, a resignation or the end of a fixed-term contract), everything ran over email: clients and employees had no way to do it themselves, and it could take more than three weeks.",
  problemDetail: "On offboarding, I refactored the employer flow's second and third steps after they proved unclear, realigned validation so the employee and employer flows behave the same way, and checked and signed off every step through launch. Before it launched, I led the EOR retheme, which brought the client app's colours, type, buttons and icons onto the design system, so the new flows shipped on a consistent base. For onboarding, I mapped the handoffs between Sales, Legal, Salesforce and the platform, then designed a sales-led signing flow: the MSA is generated and signed in Salesforce through Dropbox Sign, the signed agreement and customer details sync to Playroll, and the client's account activates straight away, skipping the manual setup steps. I designed what clients see once their account is active, and checked the build against the designs.",
  constraints: [["Legal requirements", "Ending employment has to follow each country's law"], ["Two systems in sync", "Salesforce and Playroll had to stay aligned both ways"], ["Many audiences", "Clients, employees, sales, legal and operations"], ["Getting it right first time", "Missing information meant more emails and delays"]],
  process: [["01", "Sales-led onboarding", "MSA signing moved into Salesforce with Dropbox Sign, so a signed agreement activates the client's account straight away."], ["02", "Self-serve offboarding", "Clients and employees start terminations, resignations and fixed-term endings themselves. I reworked the unclear employer steps and aligned validation across both flows."], ["03", "Operations workflow", "Requests arrive complete, with their status visible to clients, so the team can act quickly and with less back-and-forth."], ["04", "Next: by country", "Align each termination or resignation with that country's legal rules."]],
  outcomeTitle: "three weeks of email, gone",
  stats: [["3+ wks → self-serve", "Ending employment", "Was manual, over email"], ["Instant", "Account activation", "Once the MSA is signed, with no manual setup"]],
  note: "Next: country-specific terminations and resignations that follow local labour law, cutting the time further and making sure every request is correct."
}, {
  slug: "playroll-design-system",
  title: "Unified design system",
  theme: "Payroll & EOR",
  company: "Playroll",
  year: "2025–now",
  months: "2025 – present",
  role: "Product designer · design system owner",
  team: "Design · engineering squads across both products",
  tone: "accent",
  outcome: "One Storybook-backed system across EOR and Global Payroll",
  verified: "",
  summary: "A design system I built for Global Payroll, then extended to bring EOR in line with the brand.",
  problem: "Playroll had one product that looked modern and another that looked like an old Windows system. Global Payroll was new; EOR was completely out of line with the brand.",
  problemDetail: "I designed the design system while building Global Payroll. As it matured, EOR needed to align with it. To make it accessible to everyone, we built the components in Storybook as a central repository. I still create, develop and maintain components there, so design and development use the same reusable parts. In 2026 I took the system from Figma through to production code: I build Playdough components and write their Storybook documentation myself, which removes a design-to-engineering handoff.",
  constraints: [["Two products", "Built for Global Payroll, then had to fit EOR too"], ["Legacy UI", "EOR's screens were far from the brand"], ["Built for developers", "Components had to live in code, not only in Figma"]],
  process: [["01", "Built for Global Payroll", "Designed the system alongside the new product."], ["02", "Extended to EOR", "I led the EOR retheme that brought the older product in line with the brand: coordinating the work, signing off its colours, type, buttons and icons, and tracing uneven button sizes to their cause in code."], ["03", "Storybook as the source", "I specced around two dozen components for developers, then began building them in code myself, with their Storybook docs."], ["04", "Setting the standards", "Usage rules both products follow, such as Table versus Datagrid, and the move from alert-toasts to a proper Snackbar."]],
  outcomeTitle: "build once, use everywhere",
  stats: [["2", "Products on one system", "EOR + Global Payroll"], ["40%+", "Of design system code commits", "Mine, since August 2026"], ["12+", "Components I built in code", "Plus around two dozen I specced"]],
  note: "Reusable components let developers focus on backend work while keeping both products consistent. I also wrote almost all of the Storybook documentation, so every team builds from the same reference."
}, {
  slug: "asset-scanner",
  title: "ITS Infinity Asset Scanner",
  theme: "Education",
  company: "Adapt IT",
  year: "2024",
  months: "2024",
  role: "Product designer → team lead",
  team: "Adapt IT product team · procurement teams",
  tone: "mint",
  outcome: "Pen-and-paper asset logs, replaced by a phone",
  verified: "",
  summary: "A smartphone app for scanning and logging assets room by room, with a dashboard for procurement.",
  problem: "Many institutions still manage their assets with pen and paper, which leads to frequent problems with data accuracy.",
  problemDetail: "The Asset Management Scanner gives staff an easy, low-cost way to scan and log the assets in each room with a smartphone. It also records each asset's condition and location, flagging items moved off-site or reported stolen.",
  constraints: [["Paper baseline", "Replacing handwritten registers"], ["Low cost", "Runs on a smartphone, no special hardware"], ["Two audiences", "Staff scanning, procurement planning"]],
  process: [["01", "Scan and log", "Room-by-room capture on a phone."], ["02", "Condition & location", "Tracked where each asset is and what state it's in."], ["03", "Loss flags", "Flagged assets moved off-site or reported stolen."], ["04", "Procurement dashboard", "Consolidated it all for budgeting, allocation and replacement."]],
  outcomeTitle: "from clipboard to dashboard",
  stats: [["1 phone", "Hardware needed", "No special scanners"], ["Room by room", "Condition and location logged", "Was handwritten registers"]],
  note: "One of the ITS Infinity products I designed at Adapt IT."
}, {
  slug: "student-applications",
  title: "ITS Infinity Applications",
  theme: "Education",
  company: "Adapt IT",
  year: "2023",
  months: "2023",
  role: "Product designer → team lead",
  team: "Adapt IT product team · university staff",
  tone: "lime",
  outcome: "Applying: ~4 hours → ~4 minutes",
  verified: "",
  summary: "An online application system that helps students apply to universities, with clean data from the start.",
  problem: "Applying to university meant physical queues, paper forms and lost paperwork. It took around four hours in person, and the process was open to fraud.",
  problemDetail: "The main goal was to fix \"dirty data\". By using psychological principles and targeted questions, we made the data more accurate and the process simpler. The system is mobile-first and data-efficient, so it works in areas with limited network coverage.",
  constraints: [["Dirty data", "Bad inputs broke everything downstream"], ["Low connectivity", "Mobile-first and data-efficient"], ["Exact eligibility", "APS scoring had to be right"]],
  process: [["01", "Paper to digital", "Moved admissions from a manual process to a real-time one."], ["02", "APS engine", "Students only see and apply for courses they qualify for."], ["03", "A/B prototype testing", "Tested prototype variants with students to simplify the flow."], ["04", "University validation", "Checked with internal teams that the engine surfaced the right applicants."]],
  outcomeTitle: "four hours to four minutes",
  stats: [["~4h → ~4m", "Time to apply", "In person vs online"], ["3", "Courses per submission", "One application"], ["0", "Physical queues", "Fully online"]],
  note: "One of two Student Information System products designed at Adapt IT."
}, {
  slug: "selection-dashboard",
  title: "ITS Infinity Selections",
  theme: "Education",
  company: "Adapt IT",
  year: "2024",
  months: "2024",
  role: "Product designer → team lead",
  team: "Adapt IT product team · admissions teams",
  tone: "accent",
  outcome: "Selection: 6 months → ~1 month",
  verified: "",
  summary: "Analytical dashboards that help admissions offices find their top candidates.",
  problem: "Admissions teams had no live view of who had applied. Selecting students took around six months.",
  problemDetail: "Selections complements the Applications system. It brings every submitted application together and ranks top-performing candidates using dashboards built on the questions asked during applying, giving the admissions office a full view of each applicant and automating the process.",
  constraints: [["Real-time data", "Applications arrive continuously"], ["High stakes", "Decisions shape students' next years"], ["Trust the engine", "Teams needed to see why applicants qualified"]],
  process: [["01", "Admissions workflow", "Mapped how selection actually ran."], ["02", "Live visibility", "Surfaced applications in real time."], ["03", "Validate with teams", "Confirmed the right applicants rose to the top."], ["04", "Roadmap", "Joined roadmap planning as scope grew."]],
  outcomeTitle: "six months to one",
  stats: [["6 → ~1", "Months to select", "Selection cycle"], ["Real-time", "Application visibility", "Was paper-based"]],
  note: "I moved from individual contributor to team lead during this work."
}, {
  slug: "studio",
  title: "Daxagon design studio",
  theme: "Brand & web",
  company: "Daxagon",
  year: "2017–21",
  months: "Jun 2017 – Jan 2021",
  role: "Owner & digital designer",
  team: "Own clients · contract work for Flint Studio",
  tone: "mint",
  outcome: "3 years 8 months running my own studio",
  verified: "",
  summary: "Logos, print and websites from almost four years running my own design studio.",
  kind: "showcase",
  pieces: [{
    key: "grip-and-rip",
    client: "Grip and Rip",
    what: "Logo · product · poster",
    year: "2020",
    line: "Identity, business cards and an instruction card for a tennis grip training aid.",
    logo: {
      src: "img/gr-logo-mark.webp",
      alt: "Grip and Rip logo"
    }
  }, {
    key: "crossfit-m4m",
    client: "CrossfitM4M",
    what: "Print media · photography",
    year: "2020",
    line: "Flyers and photography for a CrossFit gym.",
    logo: {
      src: "img/cf-logo-mark.webp",
      alt: "CrossFit M4M logo"
    }
  }, {
    key: "shukran-morocco",
    client: "Shukran Morocco",
    what: "Logo · print · website",
    year: "",
    line: "Identity, label, booklet and website for an organic argan oil brand.",
    logo: {
      src: "img/shukran-logo.svg",
      alt: "Shukran Morocco logo"
    }
  }],
  problem: "For three years and eight months I ran Daxagon, my own independent design studio, taking each project from scoping through delivery.",
  problemDetail: "Daxagon offered CI and logo design, social media strategy, website development and branding, for direct clients including Fibre Sense. Daxagon also worked on contract for Flint Studio, a digital marketing agency, handling design above and below the line for their clients, including Moropa Site Solutions, Prism Holdings and Mor-Utilities.",
  constraints: [["Own studio", "Direct clients and agency contracts"], ["Concurrent projects", "Multiple accounts at once"], ["End to end", "Scoping through delivery"]],
  process: [["01", "Branding", "Identity and logo development."], ["02", "Web design", "Website builds for clients."], ["03", "Campaigns", "Campaign design and direction."], ["04", "Delivery", "Owned every project to handover."]],
  outcomeTitle: "where the craft came from",
  stats: [["3y 8m", "Running Daxagon", "Jun 2017 – Jan 2021"], ["4", "Named clients", "Fibre Sense, Moropa, Prism, Mor-Utilities"], ["[x]", "Clients served in total", "Fill in"]],
  note: "Earlier: O'Brien Design, The Design School of Southern Africa & Vega School, Caxton Magazines (freelance) and Breeze Website Designers."
}];
var THEMES = ["All", "Payroll & EOR", "Education", "Brand & web"];
var MEDIA = {
  "global-payroll": {
    back: {
      src: "img/gp-cycles.webp",
      alt: "Pay cycles: UK, Germany, South Africa and Kenya pay groups with their step, owner, deadline and status"
    },
    front: {
      src: "img/gp-payslips.webp",
      alt: "Upload payslips: verify and match, with net pay and name mismatches flagged before payslips are released"
    },
    logo: {
      src: "img/playroll-logo.svg",
      alt: "Playroll"
    },
    badge: "35+ markets",
    hero: {
      src: "img/gp-laptop.webp",
      alt: "Global Payroll sign-up screen on a laptop: global payroll in one place"
    },
    lead: {
      src: "img/gp-monitor.webp",
      alt: "UK Monthly pay run data table on a desktop monitor"
    },
    process: [{
      src: "img/gp-cycles.webp",
      alt: "Pay cycles across four countries, each with its own step and deadline",
      size: "1600 / 871"
    }, {
      src: "img/gp-inputs.webp",
      alt: "Employee payroll inputs: salary, bonuses, allowances and deductions for one employee",
      size: "1400 / 716"
    }, {
      src: "img/gp-comments.webp",
      alt: "A query raised on a basic salary cell, assigned and answered inside the pay run",
      size: "1400 / 722"
    }, {
      src: "img/gp-data.webp",
      alt: "Pay run data with calculated totals, salary and deduction columns and status for each employee",
      size: "1400 / 762"
    }]
  },
  "eor-onboarding": {
    back: {
      src: "img/eor-request.webp",
      alt: "Offboarding request, step 2 of 4: choosing resignation or termination, with a reason and a proposed date checked against country law"
    },
    front: {
      src: "img/eor-summary.webp",
      alt: "Offboarding request summary with the final payments review: leave balance and additional payments"
    },
    logo: {
      src: "img/playroll-logo.svg",
      alt: "Playroll"
    },
    badge: "3+ weeks → self-serve",
    lead: {
      src: "img/eor-monitor.webp",
      alt: "The offboarding request flow on a desktop monitor"
    },
    process: [{
      src: "img/eor-dashboard.webp",
      alt: "Client onboarding home: onboarding 50% complete, with the next tasks to finish",
      size: "1400 / 760"
    }, {
      src: "img/eor-status.webp",
      alt: "An employee's resignation status, under review, from their own profile",
      pos: "right top",
      size: "1400 / 719"
    }, {
      src: "img/eor-contracts.webp",
      alt: "Contracts by stage, from pending and onboarding to offboarding and terminated, with a terminate action",
      size: "1400 / 763"
    }, {
      src: "img/eor-details.webp",
      alt: "Offboarding details warning that the proposed date is earlier than the country's notice period",
      pos: "right top",
      size: "1400 / 756"
    }]
  },
  "playroll-design-system": {
    back: {
      src: "img/ds-dashboard.webp",
      alt: "Playroll home dashboard built from Playdough components, with spacing specs marked over it"
    },
    front: {
      src: "img/ds-calendar.webp",
      alt: "Date picker anatomy: the field, header, month switcher and day states, each numbered"
    },
    logo: {
      src: "img/playroll-logo.svg",
      alt: "Playroll"
    },
    badge: "2 products · 1 system",
    lead: {
      src: "img/ds-board.webp",
      alt: "Playdough type scale, light and dark colour roles, and every button variant"
    },
    process: [{
      src: "img/ds-p-colour.webp",
      alt: "Colour roles for light and dark themes: primary, secondary, error, surface and outline",
      size: "1200 / 900"
    }, {
      src: "img/ds-p-dashboard.webp",
      alt: "The home dashboard rebuilt on the system, with its spacing and alignment marked",
      size: "1200 / 900"
    }, {
      src: "img/ds-p-buttons.webp",
      alt: "Every button variant, colour and state in the system",
      size: "1200 / 900"
    }, {
      src: "img/ds-p-offcycle.webp",
      alt: "The date picker in use, inside the off-cycle payroll dialog",
      size: "1200 / 900"
    }]
  },
  "asset-scanner": {
    back: {
      src: "img/as-dashboard.webp",
      alt: "Asset dashboard: scanned, off-premise and reallocated assets with their inventory value, and assets by condition per building"
    },
    front: {
      src: "img/as-capture.webp",
      alt: "Phone screen: photograph an asset, lining up its barcode",
      tall: true
    },
    logo: {
      src: "img/adaptit-logo.svg",
      alt: "Adapt IT"
    },
    lead: {
      src: "img/as-operations.webp",
      alt: "The asset dashboard on a wall-mounted screen"
    },
    process: [{
      src: "img/as-welcome.webp",
      alt: "The scanner app's welcome screen, asking to scan the registration QR code",
      size: "1400 / 933"
    }, {
      src: "img/as-edit.webp",
      alt: "Editing a scanned asset: barcode, type, value, condition, useful life, room and location",
      size: "1280 / 1173"
    }, {
      src: "img/as-assets.webp",
      alt: "Asset list with each asset's condition, including missing and damaged flags",
      size: "1280 / 999"
    }, {
      src: "img/as-charts.webp",
      alt: "Dashboard charts: assets by category and building, and asset movement per building over the year",
      size: "1280 / 960"
    }]
  },
  "studio": {
    back: {
      src: "img/sm-booklet.webp",
      alt: "Shukran Morocco argan oil booklet cover",
      pos: "center"
    },
    front: {
      src: "img/gr-cards.webp",
      alt: "Grip and Rip business cards in blue and navy"
    },
    badge: "Logos · print · web",
    logo: {
      src: "img/daxagon-logo.svg",
      alt: "Daxagon"
    },
    pieces: {
      "grip-and-rip": [{
        src: "img/gr-cards.webp",
        alt: "Grip and Rip business cards in blue and navy, each with the fist-and-banner logo"
      }, {
        src: "img/gr-instructions.webp",
        alt: "Grip and Rip instruction card: the junior racket cover and the four steps for lining up each tennis grip"
      }, {
        src: "img/gr-logo.webp",
        alt: "The Grip and Rip logo: a line-drawn fist gripping a banner with the name"
      }],
      "crossfit-m4m": [{
        src: "img/cf-flyers.webp",
        alt: "CrossFit M4M flyers: a one-week-free voucher and the membership packages"
      }, {
        src: "img/cf-rope.webp",
        alt: "Photo from the shoot: an athlete about to climb a rope, shot from below against the sky"
      }, {
        src: "img/cf-kettlebell.webp",
        alt: "Photo from the shoot: hands gripping a worn yellow kettlebell on the gym floor"
      }],
      "shukran-morocco": [{
        src: "img/sm-booklet.webp",
        alt: "Shukran Morocco argan oil booklet cover: the bottle beside the logo on a blue Moroccan tile pattern"
      }, {
        src: "img/sm-label.webp",
        alt: "Argan oil dropper bottle with the Shukran Morocco label, framed in a tile border"
      }, {
        src: "img/sm-laptop.webp",
        alt: "The Shukran Morocco website open on a laptop"
      }]
    }
  },
  "student-applications": {
    phones: [{
      src: "img/sa-eligibility.webp",
      alt: "Start your journey: two eligibility questions before anything else"
    }, {
      src: "img/sa-qualifications.webp",
      alt: "Qualification details: only courses the student's APS qualifies for, each with its minimum APS"
    }, {
      src: "img/sa-confirm.webp",
      alt: "Check and confirm: the chosen qualification, year, campus and offering type before submitting"
    }],
    logo: {
      src: "img/adaptit-logo.svg",
      alt: "Adapt IT"
    },
    badge: "~4 hours → ~4 minutes",
    lead: {
      src: "img/sa-library.webp",
      alt: "The application's start screen on a phone in a university library"
    },
    process: [{
      src: "img/sa-signup.webp",
      alt: "Sign up: create an account with Google or an ID number",
      fit: "contain"
    }, {
      src: "img/sa-qualifications.webp",
      alt: "Qualifications filtered by APS, each showing its minimum APS",
      fit: "contain"
    }, {
      src: "img/sa-eligibility.webp",
      alt: "Eligibility questions tested with students to simplify the flow",
      fit: "contain"
    }, {
      src: "img/sa-confirm.webp",
      alt: "Check and confirm before the application is submitted",
      fit: "contain"
    }]
  },
  "selection-dashboard": {
    back: {
      src: "img/sd-faculty.webp",
      alt: "Faculty dashboard: all, undergraduate, postgraduate, national and international applications, headcounts and the submissions trend"
    },
    front: {
      src: "img/sd-queue.webp",
      alt: "Awaiting selection: applications received, admitted and the admit quota, with each applicant's eligibility, APS and documents status"
    },
    logo: {
      src: "img/adaptit-logo.svg",
      alt: "Adapt IT"
    },
    badge: "6 months → ~1 month",
    lead: {
      src: "img/sd-boardroom.webp",
      alt: "The offers dashboard projected in a boardroom"
    },
    process: [{
      src: "img/sd-review.webp",
      alt: "One applicant's review: application details, study choices and why each subject did or didn't count toward their APS",
      size: "1300 / 858"
    }, {
      src: "img/sd-ongoing.webp",
      alt: "Ongoing applications breakdown: each applicant's stage, status and error reason in real time",
      size: "1300 / 729"
    }, {
      src: "img/sd-offers.webp",
      alt: "Offers dashboard acceptance tracker: accepted, no reply and rejected offers for a qualification",
      size: "1300 / 806"
    }, {
      src: "img/sd-cohort.webp",
      alt: "Cohort quality by faculty and applicant status charts",
      size: "1300 / 806"
    }]
  }
};
var CLIPS = {
  hero: "",
  "global-payroll": "",
  "eor-onboarding": "",
  "playroll-design-system": "",
  "student-applications": "",
  "selection-dashboard": "",
  "asset-scanner": "",
  "studio": ""
};
var CONTACT = {
  email: "dbeetge6@gmail.com",
  linkedin: "https://www.linkedin.com/in/danielle-beetge-797305ba/",
  cv: "Danielle-Beetge-CV.pdf",
  formEndpoint: "https://formspree.io/f/mppqpode"
};
Object.assign(window, {
  PROJECTS,
  THEMES,
  CONTACT,
  MEDIA,
  CLIPS,
  DS
});