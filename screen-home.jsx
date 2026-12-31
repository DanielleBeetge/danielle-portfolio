const { Button, Icon, IconButton, Badge, Card } = window.DS;

/* HERO: oversized lowercase headline, orange squircle with a notch, overlapping social pills. */
function Hero({ onOpen }) {
  return (
    <section style={{ padding:"48px 0 96px", position:"relative" }}>
      <div className="wrap two">
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:22 }}>
            <Reg mark="crosshair" size={20} />
            <span className="mono" style={{ color:"var(--text-secondary)" }}>product designer · global payroll & eor platforms</span>
          </div>
          <h1 className="blk" style={{ fontSize:"clamp(52px,7.4vw,116px)" }}>
            complex things,<br />made<br />obvious<span style={{ color:"var(--c-orange-500)" }}>.</span>
          </h1>
          <p style={{ font:"var(--type-lead)", color:"var(--text-secondary)", maxWidth:"40ch", marginTop:28 }}>
            Product designer for complex, cross-border software, currently global payroll at Playroll.
          </p>
          <div style={{ display:"flex", alignItems:"center", gap:24, marginTop:34, flexWrap:"wrap" }}>
            <div className="pillrow">
              {[["in",window.CONTACT.linkedin,"LinkedIn"],["cv",window.CONTACT.cv,"CV (PDF)"],["@","mailto:"+window.CONTACT.email,"Email"]].map(([s,h,t]) => <a key={s} href={h} title={t} aria-label={t}>{s}</a>)}
            </div>
            <span style={{ height:1, flex:1, minWidth:40, background:"var(--border-default)" }}></span>
            <span className="mono" style={{ color:"var(--text-secondary)" }}>open to senior / lead roles · johannesburg</span>
          </div>
          <div className="statrow" style={{ marginTop:44 }}>
            <BigStat value="4h→4m" label="University application time, Adapt IT" />
            <BigStat value="6→1" label="Months to select students, Adapt IT" />
          </div>
        </div>

        {/* the squircle + notch */}
        <div className="sq">
          <div className="sq-pad" style={{ background:"var(--surface-accent)", borderRadius:"var(--squircle)", position:"relative" }}>
            <div className="sq-media" style={{ aspectRatio:"4 / 4.5" }}>
              <Shot id="v3-hero" eager tone="accent" ratio="4 / 4.5" label="your strongest screen" radius="inherit" clip={window.CLIPS.hero}
                img={(window.MEDIA["global-payroll"] || {}).hero} pos="center 40%" />
            </div>
            <span className="mono sq-meta" style={{ color:"#16233a" }}>global payroll · playroll</span>
          </div>
          {/* notch: paper circle biting the corner, holding the arrow */}
          <div className="sq-notch"></div>
          <button className="sq-open" onClick={() => onOpen("global-payroll")} aria-label="Open the Global Payroll case study"
            style={{ borderRadius:999, border:"none", background:"var(--surface-inverse)", color:"var(--c-lime-200)",
              cursor:"pointer", display:"inline-flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:4 }}>
            <Icon name="arrow-up-right" size={26} className="turn" />
            <span className="mono" style={{ fontSize:9, letterSpacing:".12em" }}>open</span>
          </button>
          {/* Flat brand-colour discs: too small to hold a drop caption, so they are
              decorative only. Drop targets live on the slots 230px and larger. */}
          <div className="sq-discs">
            {[["a","var(--surface-mint)"],["b","var(--surface-mid)"]].map(([k,bg]) => (
              <span key={k} aria-hidden="true" className="sq-disc" style={{ borderRadius:999, background:bg, display:"block" }}></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* FEATURED: a card that overlaps the marquee above it. The overlap scales with the marquee type so the words still show on phones. */
function Featured({ onOpen }) {
  return (
    <section style={{ background:"var(--surface-page)" }}>
      <div className="wrap" data-reveal style={{ marginTop:"clamp(-64px,-6vw,-52px)", position:"relative", zIndex:3 }}>
        <div className="two" style={{ background:"var(--surface-mint)", borderRadius:"var(--squircle)",
          padding:"clamp(24px,4vw,44px)", alignItems:"end" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <Reg mark="plus" size={18} style={{ opacity:.7 }} />
              <span className="mono" style={{ color:"var(--c-ink-600)" }}>the one to read first</span>
            </div>
            <h2 className="blk" style={{ fontSize:"clamp(34px,4.4vw,62px)", marginTop:18, maxWidth:"20ch" }}>
              every country's payroll, one place
            </h2>
            <div style={{ display:"flex", gap:16, marginTop:28, flexWrap:"wrap" }}>
              <Button size="lg" variant="ink" iconAfter="arrow-right" onClick={() => onOpen("global-payroll")}>Read the case study</Button>
              <span className="mono" style={{ alignSelf:"center", color:"var(--c-ink-600)" }}>playroll · 2025 – present</span>
            </div>
          </div>
          <div className="statrow" style={{ flexDirection:"column", gap:26 }}>
            <BigStat plus value="10k" label="Employers on the platform" />
            <BigStat value="80%" label="Less payroll processing time, Playroll Global Payroll" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* THE WORK: one tile pair per project, as hellodani.co lays them out: a wide card with two framed screens,
   beside a shape tile in the project's colour and a company tile. Without screens yet, the wide card carries the
   project's headline figure instead. Hover fills the card with the project's colour, eases the screens apart and
   reveals the outcome line (always shown on touch screens). */
const TONE_FILL = { mint:"var(--surface-mint)", lime:"var(--surface-lime)", accent:"var(--surface-accent)",
  mid:"var(--surface-mid)", sunken:"var(--surface-sunken)", ink:"var(--surface-inverse)" };
function TileArt({ p }) {
  const m = window.MEDIA[p.slug];
  if (m && m.phones) return (
    <div className="pt-art pt-phones">
      {m.phones.map((ph, k) => <span key={k} className="pt-phone"><img src={ph.src} alt={ph.alt} loading="lazy" decoding="async" /></span>)}
      {m.badge ? <span className="pt-badge mono">{m.badge}</span> : null}
    </div>
  );
  if (m && m.back) return (
    <div className="pt-art">
      <span className="pt-shot back"><img src={m.back.src} alt={m.back.alt} loading="lazy" decoding="async" style={m.back.pos ? { objectPosition:m.back.pos } : undefined} /></span>
      {m.front ? <span className={"pt-shot front" + (m.front.tall ? " tall" : "")}><img src={m.front.src} alt={m.front.alt} loading="lazy" decoding="async" /></span> : null}
      {m.badge ? <span className="pt-badge mono">{m.badge}</span> : null}
    </div>
  );
  const s = (p.stats || []).find(([v]) => v.indexOf("[") < 0);
  return (
    <div className="pt-art pt-fig">
      {s ? <><span className="blk pt-num">{s[0]}</span><span className="mono dim">{s[1]}</span></>
         : <span className="blk pt-line">{p.outcome.toLowerCase()}</span>}
    </div>
  );
}
function TileShape({ tone }) {
  return (
    <div className="pt-sq pt-shape" style={{ background: TONE_FILL[tone] || TONE_FILL.mint }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="52" r="30" fill="var(--surface-inverse)" />
        <circle cx="74" cy="30" r="14" fill={TONE_FILL[tone] || TONE_FILL.mint} />
        <circle cx="74" cy="30" r="6" fill={tone === "accent" ? "var(--surface-lime)" : "var(--c-orange-500)"} />
      </svg>
    </div>
  );
}
function IndexRows({ onOpen }) {
  const [theme, setTheme] = React.useState("All");
  const list = theme === "All" ? window.PROJECTS : window.PROJECTS.filter((p) => p.theme === theme);
  const { Tag } = window.DS;
  return (
    <section style={{ padding:"104px 0 96px" }}>
      <div className="wrap">
        <div data-reveal style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", gap:24, flexWrap:"wrap" }}>
          <div>
            <span className="mono" style={{ color:"var(--text-accent)" }}>02 · the whole shelf</span>
            <h2 className="blk" style={{ fontSize:"clamp(38px,5vw,74px)", marginTop:16 }}>seven projects,<br />three sectors</h2>
          </div>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {window.THEMES.map((t) => <Tag key={t} selected={t===theme} onClick={() => setTheme(t)}>{t.toLowerCase()}</Tag>)}
          </div>
        </div>
        <p aria-live="polite" className="mono" style={{ color:"var(--text-muted)", margin:"26px 0 24px" }}>
          showing {list.length} of {window.PROJECTS.length}
        </p>
        <div className="tiles" data-reveal>
          {list.map((p, i) => {
            const m = window.MEDIA[p.slug] || {};
            return (
              <article key={theme+"/"+p.slug} className={"pt" + (i % 2 ? " flip" : "")}
                style={{ "--i": i, "--tone": TONE_FILL[p.tone] || "var(--surface-inverse)" }}>
                <a className="pt-main" href={"#/case/"+p.slug} onClick={(e) => { e.preventDefault(); onOpen(p.slug); }}
                  aria-label={p.title + ", " + p.theme + " case study at " + p.company}>
                  <TileArt p={p} />
                  <div className="pt-cap">
                    <div className="pt-txt">
                      <span className="blk pt-title">{p.title.toLowerCase()}</span>
                      <span className="mono dim">{p.company} · {p.year}</span>
                      <span className="pt-out">{p.outcome}</span>
                    </div>
                    <span className="go"><Icon name="arrow-right" size={18} /></span>
                  </div>
                </a>
                <div className="pt-side" aria-hidden="true">
                  {m.square ? <div className="pt-sq pt-photo"><img src={m.square.src} alt="" loading="lazy" decoding="async" /></div> : <TileShape tone={p.tone} />}
                  <div className="pt-sq pt-co">
                    {m.logo ? <img src={m.logo.src} alt="" /> : <span className="blk">{p.company.toLowerCase()}</span>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* HOW I WORK: three numbered blocks with registration marks. */
function Method() {
  const items = [
    ["01","test with real users","Usability testing with the people who use it, and validation with the teams who run it.","lime"],
    ["02","design for the rules","Regulatory, financial and multi-jurisdiction complexity, turned into interfaces that hold up at scale.","mint"],
    ["03","one designer, many squads","Research, UX and shipped UI, with PMs and engineering squads keeping the roadmap grounded.","accent"],
  ];
  return (
    <section style={{ padding:"0 0 104px" }}>
      <div className="wrap">
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:22 }}>
          {items.map(([n,t,d,tone], i) => (
            <div key={n} data-reveal style={{ transitionDelay: (i * 60) + "ms", background: tone==="accent" ? "var(--surface-accent)" : tone==="mint" ? "var(--surface-mint)" : "var(--surface-lime)",
              borderRadius:"var(--squircle)", padding:"34px 30px", minHeight:200, display:"flex", flexDirection:"column", justifyContent:"space-between" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <span className="mono" style={{ color:"var(--c-ink-800)" }}>{n}</span>
                <Reg mark="crosshair" size={20} style={{ opacity:.45, color:"var(--c-ink-800)" }} />
              </div>
              <div>
                <h3 className="blk" style={{ fontSize:32, color:"var(--c-ink-800)" }}>{t}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Close({ onNav }) {
  const { Icon } = window.DS;
  return (
    <section style={{ background:"var(--surface-accent)", padding:"84px 0", position:"relative", overflow:"hidden" }}>
      <div className="wrap" data-reveal style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:40, flexWrap:"wrap" }}>
        <div>
          <span className="mono" style={{ color:"#16233a", opacity:.7 }}>open to senior / lead roles in tech and banking</span>
          <h2 className="blk" style={{ fontSize:"clamp(46px,7vw,110px)", color:"#16233a", marginTop:14 }}>let's talk<span style={{ color:"var(--surface-inverse)" }}>.</span></h2>
          <p style={{ font:"var(--type-body-lg)", color:"#16233a", marginTop:18 }}>
            <a href={"mailto:"+window.CONTACT.email} style={{ color:"#16233a", borderBottom:"2px solid #16233a" }}>{window.CONTACT.email}</a>
            &nbsp;·&nbsp;<a href={window.CONTACT.cv} target="_blank" rel="noopener" style={{ color:"#16233a", borderBottom:"2px solid transparent" }}>cv (pdf)</a>
            &nbsp;·&nbsp;<a href={window.CONTACT.linkedin} target="_blank" rel="noopener" style={{ color:"#16233a", borderBottom:"2px solid transparent" }}>linkedin</a>
          </p>
        </div>
        <button className="close-btn" onClick={() => onNav("contact")} aria-label="Get in touch"
          style={{ borderRadius:999, border:"none", background:"var(--surface-inverse)",
            color:"var(--c-lime-200)", cursor:"pointer", display:"inline-flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:8 }}>
          <Icon name="arrow-up-right" size={38} className="turn" />
          <span className="mono" style={{ fontSize:10 }}>get in touch</span>
        </button>
      </div>
    </section>
  );
}

function HomeV3({ onOpen, onNav }) {
  return (
    <div>
      <Hero onOpen={onOpen} />
      <Marquee word="selected work" tone="ink" />
      <Featured onOpen={onOpen} />
      <IndexRows onOpen={onOpen} />
      <Method />
      <Close onNav={onNav} />
    </div>
  );
}
Object.assign(window, { HomeV3 });
