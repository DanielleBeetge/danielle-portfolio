const { Field, Input, Textarea, Select, Button, Toast, Card } = window.DS;

function ContactV3({ onNav }) {
  const C = window.CONTACT;
  const MAX = { name:100, email:254, brief:2000 };
  const EMPTY = { name:"", email:"", brief:"", reason:"Hiring: senior or lead role", _gotcha:"" };
  const [v, setV] = React.useState(EMPTY);
  const [touched, setTouched] = React.useState({});
  const [sending, setSending] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const [serverErrors, setServerErrors] = React.useState({});
  const [sent, setSent] = React.useState(false);
  const [cooldown, setCooldown] = React.useState(false);
  const ids = { name:"n", email:"e", brief:"b" };
  const validate = (x) => {
    const e = {};
    const name = x.name.trim(), email = x.email.trim(), brief = x.brief.trim();
    if (!name) e.name = "Please add your name";
    else if (name.length > MAX.name) e.name = "Keep it under " + MAX.name + " characters";
    if (!email) e.email = "Please add your email";
    else if (email.length > MAX.email || !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) e.email = "That email doesn't look right";
    if (brief.length < 20) e.brief = "A sentence or two, so I can reply usefully";
    else if (brief.length > MAX.brief) e.brief = "Keep it under " + MAX.brief + " characters";
    return e;
  };
  const errors = validate(v);
  const shown = (k) => serverErrors[k] || (touched[k] ? errors[k] : undefined);
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (serverErrors[k]) setServerErrors((s) => ({ ...s, [k]: undefined })); };
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));
  const submit = (ev) => {
    ev.preventDefault();
    if (sending || cooldown) return;
    setTouched({ name:true, email:true, brief:true });
    const first = ["name","email","brief"].find((k) => errors[k]);
    if (first) { const el = document.getElementById(ids[first]); if (el) el.focus(); return; }
    if (v._gotcha) { setSent(true); setV(EMPTY); setTouched({}); return; }
    const payload = { name:v.name.trim(), email:v.email.trim(), reason:v.reason, message:v.brief.trim() };
    if (!C.formEndpoint) {
      window.location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(payload.reason + " · " + payload.name) + "&body=" + encodeURIComponent(payload.message + "\n\n" + payload.name + " · " + payload.email);
      return;
    }
    setSending(true); setFailed(false); setServerErrors({});
    fetch(C.formEndpoint, { method:"POST", headers:{ "Content-Type":"application/json", Accept:"application/json" },
      body: JSON.stringify({ ...payload, _replyto:payload.email, _subject:"Portfolio enquiry: " + payload.name, _gotcha:v._gotcha }) })
      .then(async (r) => {
        if (!r.ok) {
          const data = await r.json().catch(() => ({}));
          const fieldMap = { name:"name", email:"email", message:"brief" };
          const se = {};
          (data.errors || []).forEach((er) => { if (er.field && fieldMap[er.field]) se[fieldMap[er.field]] = er.message; });
          if (Object.keys(se).length) { setServerErrors(se); return; }
          throw new Error();
        }
        setSent(true); setV(EMPTY); setTouched({});
        setCooldown(true); setTimeout(() => setCooldown(false), 30000); })
      .catch(() => setFailed(true))
      .finally(() => setSending(false));
  };
  return (
    <section style={{ padding:"var(--space-9) 0 var(--space-10)" }}>
      <div className="wrap two">
        <div style={{ display:"flex", flexDirection:"column", gap:"var(--space-6)" }}>
          <span className="ds-label" style={{ color:"var(--text-accent)" }}>Contact</span>
          <Display size={44} style={{ maxWidth:"18ch" }}>Bring me the complicated one</Display>
          <p style={{ font:"var(--type-lead)", color:"var(--text-secondary)", maxWidth:"44ch" }}>
            Open to senior and lead product design roles in tech and banking. Email is fastest.
          </p>
          <Card tone="lime" padding="var(--space-6)">
            <span className="ds-label">Direct</span>
            <p style={{ font:"var(--type-body-lg)", marginTop:"var(--space-4)" }}><a href={"mailto:"+C.email}>{C.email}</a></p>
            <p style={{ font:"var(--type-body-sm)", color:"var(--c-ink-600)", marginTop:"var(--space-3)" }}>
              <a href={C.linkedin} target="_blank" rel="noopener">LinkedIn</a> · <a href={C.cv} target="_blank" rel="noopener">CV (PDF)</a> · Johannesburg, South Africa
            </p>
          </Card>
        </div>
        <form onSubmit={submit} noValidate aria-label="Contact form" style={{ margin:0 }}>
        <Card tone="paper" padding="var(--space-7)" style={{ display:"flex", flexDirection:"column", gap:"var(--space-6)" }}>
          <div aria-hidden="true" style={{ position:"absolute", left:"-10000px", width:1, height:1, overflow:"hidden" }}>
            <label htmlFor="hp">Leave this empty</label>
            <input id="hp" name="_gotcha" tabIndex={-1} autoComplete="off" value={v._gotcha} onChange={set("_gotcha")} />
          </div>
          <Field label="Name" required htmlFor="n" error={shown("name")}>
            <Input id="n" name="name" autoComplete="name" maxLength={MAX.name} required value={v.name} onChange={set("name")} onBlur={blur("name")} invalid={!!shown("name")} placeholder="Your name" />
          </Field>
          <Field label="Email" required htmlFor="e" error={shown("email")}>
            <Input id="e" name="email" type="email" autoComplete="email" inputMode="email" maxLength={MAX.email} required value={v.email} onChange={set("email")} onBlur={blur("email")} invalid={!!shown("email")} placeholder="you@company.com" />
          </Field>
          <Field label="Reason" htmlFor="r"><Select id="r" name="reason" value={v.reason} onChange={set("reason")} options={["Hiring: senior or lead role","Design system work","Something else"]} /></Field>
          <Field label="Message" required htmlFor="b" error={shown("brief")} hint={v.brief.length > MAX.brief * 0.8 ? v.brief.length + " / " + MAX.brief : undefined}>
            <Textarea id="b" name="message" maxLength={MAX.brief} required rows={4} value={v.brief} onChange={set("brief")} onBlur={blur("brief")} invalid={!!shown("brief")} placeholder="The role, the team, the problem" />
          </Field>
          <Button type="submit" size="lg" fullWidth iconAfter="arrow-right" disabled={sending || cooldown}>{sending ? "Sending…" : cooldown ? "Sent" : "Send"}</Button>
          {failed ? <p role="alert" style={{ font:"var(--type-body-sm)", color:"var(--c-orange-700)", margin:0 }}>That didn't send. <a href={"mailto:" + C.email + "?subject=" + encodeURIComponent(v.reason + " · " + v.name.trim()) + "&body=" + encodeURIComponent(v.brief.trim() + "\n\n" + v.name.trim() + "\n" + v.email.trim())}>Send it from your email app instead</a>, with your message already filled in.</p> : null}
          <p style={{ font:"var(--type-body-sm)", color:"var(--text-secondary)", margin:0 }}>I'll only use your details to reply to you. See the <a href="#/privacy" onClick={(e)=>{e.preventDefault(); if (onNav) onNav("privacy");}}>privacy notice</a> for where they're stored and for how long.</p>
        </Card>
        </form>
      </div>
      {sent ? (<div style={{ position:"fixed", left:"var(--space-7)", bottom:"var(--space-7)", zIndex:9 }}>
        <Toast tone="positive" message="Sent. Thanks, I'll be in touch" onDismiss={() => setSent(false)} />
      </div>) : null}
    </section>
  );
}
/* POPIA section 18 notice. Plain language, first person, matching the rest of the site. */
function PrivacyV3({ onNav }) {
  const C = window.CONTACT;
  const mail = <a href={"mailto:" + C.email}>{C.email}</a>;
  const blocks = [
    ["Who I am", <>I'm Danielle Beetge, a product designer in Johannesburg, South Africa. I'm responsible for any personal information this site collects. You can reach me at {mail}.</>],
    ["What I collect", <>Only what you type into the contact form: your name, email address, reason for getting in touch and message. The site collects nothing else about you.</>],
    ["Why", <>To reply to you. I won't add you to a mailing list, and I won't share your details with anyone else.</>],
    ["Where it goes", <>The form is run by Formspree, a form service in the United States. When you send it, your details are stored on Formspree's servers outside South Africa and emailed to me. If you'd rather they didn't leave South Africa, email me directly instead.</>],
    ["How long I keep it", <>Up to 12 months after we last spoke. Then I delete your message from my inbox and from Formspree.</>],
    ["Cookies and tracking", <>This site sets no cookies and uses no analytics or tracking.</>],
    ["Services the site loads", <>The site is hosted on GitHub Pages, and loads its fonts from Google Fonts and its code from jsDelivr. Like any web server, these services see your IP address and browser details when the page loads. I don't receive that information, and their own privacy policies apply.</>],
    ["Your rights", <>Under the Protection of Personal Information Act (POPIA), you can ask what information I hold about you, and ask me to correct or delete it. Email me at {mail}. If you're not happy with how I've handled your information, you can complain to the <a href="https://inforegulator.org.za/" target="_blank" rel="noopener">Information Regulator</a>.</>],
  ];
  return (
    <section style={{ padding:"var(--space-9) 0 var(--space-10)" }}>
      <div className="wrap" style={{ maxWidth:760 }}>
        <span className="ds-label" style={{ color:"var(--text-accent)" }}>Privacy</span>
        <Display size={44} style={{ marginTop:"var(--space-5)" }}>Privacy notice</Display>
        <p className="mono" style={{ color:"var(--text-secondary)", marginTop:"var(--space-4)" }}>last updated 28 december 2026</p>
        <div style={{ display:"flex", flexDirection:"column", gap:"var(--space-7)", marginTop:"var(--space-8)" }}>
          {blocks.map(([h, body]) => (
            <div key={h} style={{ display:"flex", flexDirection:"column", gap:"var(--space-3)" }}>
              <h2 style={{ font:"var(--type-heading-3)", margin:0, color:"var(--text-primary)" }}>{h}</h2>
              <p style={{ font:"var(--type-body)", color:"var(--text-secondary)", margin:0, maxWidth:"62ch" }}>{body}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop:"var(--space-8)" }}><a href="#/contact" onClick={(e)=>{e.preventDefault(); if (onNav) onNav("contact");}}>Back to contact</a></p>
      </div>
    </section>
  );
}
Object.assign(window, { ContactV3, PrivacyV3 });
