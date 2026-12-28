/* Compiled from screen-about.jsx. Edit the .jsx and rebuild. */
var {
  Card,
  Button,
  Tag,
  Quote
} = window.DS;
function AboutV3() {
  const C = window.CONTACT;
  const jobs = [["Playroll", "Product designer · Johannesburg (hybrid)", "Jan 2025 – present"], ["Adapt IT Holdings", "Product designer → team lead · Midrand", "Jun 2022 – Jan 2025"], ["Flint Studio", "Digital designer · joined permanently after contract work · Johannesburg", "Feb 2021 – Jun 2022"], ["Daxagon", "Owner & digital designer · contract work for Flint Studio · Johannesburg", "Jun 2017 – Jan 2021"], ["Earlier", "O'Brien Design, DSSA & Vega School, Caxton Magazines, Breeze Website Designers", "2015 – 2017"]];
  const voices = [["You are spread across three teams, yet you still show up consistently and meaningfully for each of them.", "Head of Engineering, Playroll"], ["I've noticed how she's been communicating with, leading, and signing off on the work the frontend-leaning devs have been doing across all 3 teams.", "Engineer, Playroll"], ["It's never a case of \"here's the wireframe, just implement it\", she is always ready to walk you through her thinking and find compromises between design intent and functional constraints.", "Engineer, Playroll"], ["She consistently asks the right questions: Is this the best experience for our users? Can we do better? That user-first mindset raises the quality of the work.", "Product manager, Playroll"], ["The EoR redesign simply couldn't have gone as smoothly as it did without your contributions in driving the initiative.", "QA engineer, Playroll"], ["It's also been great to see how quickly you've taken on AI … and gone beyond just using it yourself to actually building a better design process around it for the whole company.", "Product manager, Playroll"]];
  const strengths = ["Leading design across squads", "End-to-end product design", "Complex & regulated systems", "Multi-jurisdiction UX", "Design systems & Storybook", "Usability testing & research", "Cross-functional partnership", "Fraud-reduction design"];
  const strengthsBlock = cls => React.createElement("div", {
    className: cls,
    style: {
      flexDirection: "column",
      gap: "var(--space-4)",
      marginTop: "var(--space-4)"
    }
  }, React.createElement("span", {
    className: "ds-label"
  }, "Core strengths"), React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-3)"
    }
  }, strengths.map(s => React.createElement(Tag, {
    key: s
  }, s))));
  const educationBlock = cls => React.createElement("div", {
    className: cls,
    style: {
      flexDirection: "column",
      gap: "var(--space-3)",
      marginTop: "var(--space-4)"
    }
  }, React.createElement("span", {
    className: "ds-label"
  }, "Education"), React.createElement("p", {
    style: {
      font: "var(--type-body-sm)",
      margin: 0
    }
  }, "IIE BA Honours in Graphic Design (Distinction), The Design School of Southern Africa, 2015\u20132016"), React.createElement("p", {
    style: {
      font: "var(--type-body-sm)",
      margin: 0
    }
  }, "IIE Bachelor in Graphic Design, The Design School of Southern Africa, 2012\u20132014"));
  return React.createElement("section", {
    style: {
      padding: "var(--space-9) 0 var(--space-10)"
    }
  }, React.createElement("div", {
    className: "wrap two",
    style: {
      alignItems: "start"
    }
  }, React.createElement("div", {
    "data-reveal": true,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, React.createElement("div", {
    style: {
      maxWidth: 420
    }
  }, React.createElement(Shot, {
    id: "v3-portrait",
    tone: "mid",
    ratio: "4 / 5",
    label: "a portrait",
    img: {
      src: "img/portrait.webp",
      alt: "Danielle Beetge, smiling, in a beige blazer and round glasses"
    },
    pos: "center top"
  })), React.createElement(Card, {
    tone: "lime",
    padding: "var(--space-6)"
  }, React.createElement("span", {
    className: "ds-label"
  }, "Practicalities"), React.createElement("ul", {
    style: {
      margin: "var(--space-4) 0 0",
      padding: 0,
      listStyle: "none",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      font: "var(--type-body-sm)"
    }
  }, React.createElement("li", null, "Johannesburg, South Africa"), React.createElement("li", null, "Open to senior / lead product design roles"), React.createElement("li", null, "Tech and banking, where cross-border, regulatory or financial complexity is the core problem")), React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-3)",
      marginTop: "var(--space-6)",
      flexWrap: "wrap"
    }
  }, React.createElement(Button, {
    size: "sm",
    icon: "download",
    href: window.CONTACT.cv,
    target: "_blank",
    rel: "noopener"
  }, "CV (PDF)"), React.createElement(Button, {
    size: "sm",
    variant: "outline",
    href: "mailto:" + C.email
  }, C.email))), strengthsBlock("strengths-wide"), educationBlock("strengths-wide")), React.createElement("div", {
    "data-reveal": true,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)",
      transitionDelay: "60ms"
    }
  }, React.createElement("span", {
    className: "ds-label",
    style: {
      color: "var(--text-accent)"
    }
  }, "About"), React.createElement(Display, {
    size: 44
  }, "Danielle Beetge"), React.createElement("p", {
    style: {
      font: "var(--type-body-lg)",
      maxWidth: "var(--measure-prose)"
    }
  }, "Product designer specialising in complex, cross-border software, currently global payroll and employer-of-record platforms serving 10,000+ employers across 180+ countries."), React.createElement("p", {
    style: {
      font: "var(--type-body)",
      color: "var(--text-secondary)",
      maxWidth: "var(--measure-prose)"
    }
  }, "I translate regulatory, financial and operational complexity into interfaces that hold up at scale, not just under a demo. I'm comfortable owning design solo across research, UX and shipped UI, while running design practice across multiple engineering squads."), React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)",
      padding: "var(--space-6)",
      background: "var(--surface-sunken)",
      borderRadius: "var(--radius-card)"
    }
  }, React.createElement("span", {
    className: "ds-label"
  }, "2026 at Playroll"), React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
      gap: "var(--space-5)"
    }
  }, [["40%+", "of design system code commits since August"], ["12+", "components I built in code"], ["~20", "epics I created to shape the roadmap"]].map(([n, l]) => React.createElement("div", {
    key: l
  }, React.createElement("div", {
    className: "blk",
    style: {
      fontSize: "clamp(30px,3vw,40px)",
      lineHeight: 1
    }
  }, n), React.createElement("div", {
    style: {
      font: "var(--type-body-sm)",
      color: "var(--text-secondary)",
      marginTop: "var(--space-2)"
    }
  }, l)))), React.createElement("ul", {
    style: {
      margin: 0,
      paddingLeft: "1.1em",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      font: "var(--type-body-sm)",
      maxWidth: "var(--measure-prose)"
    }
  }, React.createElement("li", null, "I own Playdough, Playroll's design system, end to end: I build components and their Storybook docs myself, and set the usage rules both products follow."), React.createElement("li", null, "I run my own design board and write epic briefs from research and client feedback. One of my briefs was adopted directly as an engineering epic."), React.createElement("li", null, "I'm building an AI-assisted design workflow for the team, with time-boxed experiments, shared assets and a design policy for AI use."), React.createElement("li", null, "I review every build against the designs across EOR and Global Payroll, so UX and visual issues are caught before customers see them."))), React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)"
    }
  }, React.createElement("span", {
    className: "ds-label"
  }, "How I lead"), React.createElement("ul", {
    style: {
      margin: 0,
      paddingLeft: "1.1em",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      font: "var(--type-body)",
      color: "var(--text-secondary)",
      maxWidth: "var(--measure-prose)"
    }
  }, React.createElement("li", null, "As Playroll's only product designer, I work across three development squads, leading them in design best practice and changing how they think about user experience."), React.createElement("li", null, "I take part in strategic development discussions, keeping designs aligned with what's achievable now as an MVP."), React.createElement("li", null, "I led and coordinated the EOR retheme, bringing the older product onto the design system."), React.createElement("li", null, "When I disagree, I bring evidence. On Global Payroll's payslip validation, my manager had a different view of the user flow. I presented feedback from clients, my manager agreed, and my flow went ahead."))), React.createElement("p", {
    style: {
      font: "var(--type-body)",
      color: "var(--text-secondary)",
      maxWidth: "var(--measure-prose)"
    }
  }, "At Adapt IT I also worked as a junior product owner and took on senior PO responsibilities: managing and prioritising the backlog, translating product strategy into development tasks, and working from customer and market requirements."), React.createElement(Quote, {
    attribution: "Paul Rand \xB7 the line that guides my work"
  }, "Design is so simple, that's why it is so complicated."), React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)",
      marginTop: "var(--space-4)"
    }
  }, React.createElement("span", {
    className: "ds-label"
  }, "Where I've worked"), jobs.map(([c, r, d]) => React.createElement("div", {
    key: c,
    style: {
      display: "flex",
      justifyContent: "space-between",
      gap: "var(--space-5)",
      paddingBottom: "var(--space-4)",
      borderBottom: "1px solid var(--border-subtle)",
      flexWrap: "wrap"
    }
  }, React.createElement("div", null, React.createElement("div", {
    style: {
      font: "var(--type-ui)"
    }
  }, c), React.createElement("div", {
    style: {
      font: "var(--type-body-sm)",
      color: "var(--text-secondary)"
    }
  }, r)), React.createElement("span", {
    className: "num",
    style: {
      font: "var(--type-meta)",
      color: "var(--text-muted)"
    }
  }, d)))), strengthsBlock("strengths-narrow"), educationBlock("strengths-narrow"))), React.createElement("div", {
    className: "wrap",
    "data-reveal": true,
    style: {
      marginTop: "var(--space-10)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, React.createElement("span", {
    className: "ds-label",
    style: {
      color: "var(--text-accent)"
    }
  }, "What my team says"), React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "var(--space-5)"
    }
  }, voices.map(([q, who]) => React.createElement("figure", {
    key: who + q.slice(0, 12),
    style: {
      margin: 0,
      padding: "var(--space-6)",
      background: "var(--surface-sunken)",
      borderRadius: "var(--radius-card)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      gap: "var(--space-5)"
    }
  }, React.createElement("blockquote", {
    style: {
      margin: 0,
      font: "var(--type-body)",
      color: "var(--text-primary)"
    }
  }, "\u201C", q, "\u201D"), React.createElement("figcaption", {
    className: "mono",
    style: {
      font: "var(--type-meta)",
      color: "var(--text-secondary)"
    }
  }, who))))));
}
Object.assign(window, {
  AboutV3
});