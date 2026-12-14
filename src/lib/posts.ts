// Inkline blog content. Articles are authored here as trusted HTML (rendered
// with dangerouslySetInnerHTML on the article page). Add a new object to POSTS
// to publish; the index, sitemap and static params pick it up automatically.

export interface FaqItem {
  q: string;
  a: string;
}

export interface Post {
  slug: string;
  title: string; // used for <title> and the H1
  description: string; // meta description
  keyword: string; // primary target keyword
  date: string; // ISO (published)
  updated?: string; // ISO (last updated)
  readingMins: number;
  excerpt: string; // shown on the blog index
  bodyHtml: string;
  faq?: FaqItem[];
  related?: string[]; // slugs
}

const AUTHOR = "Emeka Azubuike";

export const POSTS: Post[] = [
  // ------------------------------------------------------------------ newest
  {
    slug: "how-to-sign-a-lease-online",
    title: "How to Sign a Lease Online (Tenant & Landlord)",
    description:
      "Sign a lease online in minutes — whether you're a tenant signing one you were sent, or a landlord getting tenants and guarantors to sign. No printing, no scanning.",
    keyword: "how to sign a lease online",
    date: "2026-12-14",
    readingMins: 6,
    excerpt:
      "Leases are the classic print-sign-scan nightmare — and they almost never need to be. Here's how to sign one online, from both the tenant's and the landlord's side.",
    bodyHtml: `
<p>A lease is the document people most often still print, sign, scan and email back — and it's almost never necessary. Signing a lease online is legal in most places, takes a few minutes, and works from a phone. Here's how, depending on which side you're on.</p>

<h2>If you're a tenant signing a lease</h2>
<p>Your landlord or agent has sent you a lease to sign:</p>
<ol>
<li><strong>Open the link they sent.</strong> A signing tool opens the lease in your browser — no account or app needed.</li>
<li><strong>Read every page.</strong> Check the rent, the term, the deposit, the break clause and who's responsible for what. Don't rush this part.</li>
<li><strong>Sign where marked.</strong> Tap the signature box, draw your signature with your finger, and confirm. If there's a date or initials field, fill those too.</li>
<li><strong>Keep your copy.</strong> You'll get the completed lease back automatically, with a record of when everyone signed.</li>
</ol>
<p>Only sent a plain PDF with no signing link? You can sign it yourself — see <a href="/blog/how-to-sign-a-pdf-on-your-phone">how to sign a PDF on your phone</a> — and send it back, though a proper signing link is better for both sides.</p>

<h2>If you're a landlord or agent sending a lease</h2>
<p>You have the lease and need the tenant (and often a guarantor, or a second tenant) to sign:</p>
<ol>
<li><strong>Have the lease as a PDF.</strong> If it's a Word template, export it to PDF so the layout is fixed.</li>
<li><strong>Upload it to a signing tool</strong> such as <a href="/app">Inkline</a>.</li>
<li><strong>Add every signer</strong> — each tenant, any guarantor, and yourself if you countersign. Everyone signs the same lease.</li>
<li><strong>Mark where each person signs</strong> so nobody signs the wrong line.</li>
<li><strong>Send.</strong> Each person gets their own link, signs from their phone, and the fully-signed lease comes back to everyone.</li>
</ol>
<p>You can also see who has signed and nudge anyone who's holding things up — handy when a tenancy has a move-in date to hit. Full steps: <a href="/blog/how-to-send-a-document-for-signature">how to send a document for signature</a>.</p>

<h2>Is a lease signed online legally valid?</h2>
<p>For most residential and commercial tenancies, yes — an electronic signature on a lease is binding in the US, UK, EU and most countries, as long as there's a record of who signed and when. A few places have specific formalities for certain property documents (and some long leases or deeds can be exceptions), so if yours is unusual or high-value, check your local requirement. More on the law: <a href="/blog/are-electronic-signatures-legally-binding">are electronic signatures legally binding?</a> In Nigeria specifically, see <a href="/blog/how-to-sign-a-tenancy-agreement-in-nigeria">how to sign a tenancy agreement</a>.</p>

<h2>Sign your lease online</h2>
<p>Skip the printer. <a href="/app">Inkline</a> lets you sign a lease you were sent, or send one for your tenants to sign, all from a phone. Free for 7 days, and whoever signs never needs an account.</p>

<p style="font-size:14px;color:#6b7768"><em>General information, not legal advice. Property rules vary by country and region; for an unusual or high-value lease, check your local requirement or ask a qualified lawyer.</em></p>
`,
    faq: [
      {
        q: "Can I sign a lease online?",
        a: "Yes. For most tenancies an electronic signature on a lease is legally binding. You can sign one you were sent by opening the link and signing in your browser, or send one to tenants and guarantors to sign — no printing or scanning.",
      },
      {
        q: "How do I get a tenant to sign a lease online?",
        a: "Upload the lease (as a PDF) to a signing tool like Inkline, add each signer, mark where they sign, and send. They get a link and sign from their phone with no account, and the signed lease returns to everyone.",
      },
      {
        q: "Can two tenants and a guarantor all sign the same lease?",
        a: "Yes. Add each person as a signer with their own signature spot. Everyone signs the same document and you can track who has signed.",
      },
      {
        q: "Is an online lease signature legally binding?",
        a: "In most places, yes, provided there's a record of who signed and when. Some jurisdictions have specific formalities for certain property documents or long leases, so check your local rule if yours is unusual.",
      },
    ],
    related: [
      "how-to-send-a-document-for-signature",
      "how-to-sign-a-tenancy-agreement-in-nigeria",
      "are-electronic-signatures-legally-binding",
    ],
  },
  // ------------------------------------------------------------------
  {
    slug: "how-to-request-a-signature-by-email",
    title: "How to Request a Signature by Email (the Right Way)",
    description:
      "Stop attaching a PDF and asking people to print, sign and scan. Here's how to request a signature by email the right way — with a signing link — plus a copy-paste template.",
    keyword: "how to request a signature by email",
    date: "2026-12-14",
    readingMins: 5,
    excerpt:
      "Attaching a PDF and asking someone to print, sign and scan it back is how signatures get stuck for days. Here's the faster way to request a signature by email — plus a template to copy.",
    bodyHtml: `
<p>There are two ways to request a signature by email. One gets signed in minutes; the other sits in someone's inbox for days. The difference is whether you send an attachment or a link.</p>

<h2>The slow way (what most people do)</h2>
<p>Attach the PDF, and write "please print, sign, scan and send it back." The problem: you've just handed the other person a chore. They need a printer, a scanner or a scanning app, and ten spare minutes. Many don't have all three to hand, so it waits — and you end up chasing. You also get back a crooked phone photo with no record of who actually signed or when.</p>

<h2>The fast way: send a signing link</h2>
<p>Instead of attaching the document, use a signing tool to send a link. The other person opens it, signs in their browser with a finger, and it's done — no printer, no scanner, no app. Here's how:</p>
<ol>
<li><strong>Upload your document</strong> (as a PDF) to a tool like <a href="/app">Inkline</a>.</li>
<li><strong>Add the signer</strong> — their name and email.</li>
<li><strong>Mark where they sign</strong> so there's no guesswork.</li>
<li><strong>Send.</strong> The tool emails them the link for you, or gives you a link to paste into your own email or a message.</li>
</ol>
<p>You both get the signed copy back automatically, with a record of who signed and when. Full walkthrough: <a href="/blog/how-to-send-a-document-for-signature">how to send a document for signature</a>.</p>

<h2>A template you can copy</h2>
<p>If you're sending the link in your own email, keep it short and clear:</p>
<blockquote>
<p>Subject: Quick signature needed — [document name]</p>
<p>Hi [name],</p>
<p>Could you sign [document name]? It takes about a minute — just open the link below and sign on your phone, no account needed:</p>
<p>[signing link]</p>
<p>Let me know if anything looks off. Thanks!</p>
<p>[your name]</p>
</blockquote>
<p>Three things make this work: it says how long it'll take ("about a minute"), it removes the friction ("no account needed"), and the call to action is a single link, not a chore.</p>

<h2>Why a link beats an attachment</h2>
<ul>
<li><strong>Faster for them</strong> — no printing or scanning, signs on a phone.</li>
<li><strong>You can see the status</strong> — whether they've opened and signed it, so you know when to nudge.</li>
<li><strong>A real record</strong> — who signed and when, and the file can't be quietly edited afterwards.</li>
<li><strong>A clean copy for everyone</strong> — not a blurry scan.</li>
</ul>

<h2>Request your next signature the fast way</h2>
<p><a href="/app">Send it with Inkline</a>: upload the document, add the signer, mark where to sign, and send the link. Free for 7 days, and the person signing never pays or signs up.</p>
`,
    faq: [
      {
        q: "How do I request a signature by email?",
        a: "Rather than attaching a PDF and asking the person to print and scan it, upload the document to a signing tool like Inkline, add the signer, mark where they sign, and send them a signing link. They sign in their browser in about a minute.",
      },
      {
        q: "Should I attach the document or send a link?",
        a: "Send a link. An attachment forces the other person to print, sign and scan, which is slow and gives you no record of who signed. A signing link lets them sign on their phone and records who signed and when.",
      },
      {
        q: "What should I write when asking someone to sign?",
        a: "Keep it short: name the document, say it takes about a minute and needs no account, and give a single link as the call to action. There's a copy-paste template in the article above.",
      },
      {
        q: "Can I tell whether they've signed yet?",
        a: "Yes — a signing tool shows you whether each person has opened and signed the document, so you know when to send a reminder instead of guessing.",
      },
    ],
    related: [
      "how-to-send-a-document-for-signature",
      "how-to-sign-a-contract-online",
      "how-to-sign-a-pdf-online-free",
    ],
  },
  // ------------------------------------------------------------------
  {
    slug: "electronic-signature-for-small-business",
    title: "Electronic Signatures for Small Business: A Practical Guide (2026)",
    description:
      "What small businesses actually need from an e-signature tool — low cost, no account for signers, multiple signers, mobile — plus the everyday documents to use it for.",
    keyword: "electronic signature for small business",
    date: "2026-12-14",
    readingMins: 6,
    excerpt:
      "You don't need an enterprise suite to get contracts signed. Here's what a small business actually needs from an e-signature tool, what to use it for, and how to choose.",
    bodyHtml: `
<p>Electronic signatures are one of the easiest wins for a small business: they turn a two-day print-sign-scan-chase cycle into a two-minute link. But the big-name tools are built and priced for large teams. Here's what a small business actually needs, what to use it for, and how to pick without overpaying.</p>

<h2>What a small business actually needs</h2>
<ul>
<li><strong>Low, predictable cost.</strong> A free trial or a single flat plan, not per-seat enterprise pricing or a "free" tier that won't let you send anything.</li>
<li><strong>No account for the people you send to.</strong> Your clients and suppliers won't create an account to sign one document — and that friction is where deals stall. The signer should just open a link.</li>
<li><strong>Mobile-first signing.</strong> Most people sign on a phone, so drawing a signature with a finger should be effortless.</li>
<li><strong>Multiple signers and send-to-many.</strong> Two partners on a contract, or the same form to 20 new hires.</li>
<li><strong>A signing record.</strong> Who signed, when, and proof the document wasn't changed — so a signature holds up if it's ever questioned.</li>
<li><strong>A clean finished file.</strong> Your document back the way you sent it, with the signatures added — not buried under a certificate page.</li>
</ul>

<h2>What to use it for</h2>
<p>Once it's set up, a small business signs far more than contracts:</p>
<ul>
<li>Client contracts, service agreements and SOWs</li>
<li>NDAs and confidentiality agreements</li>
<li>Quotes and estimates you want formally accepted</li>
<li>New-hire and freelancer onboarding paperwork</li>
<li>Consent forms, waivers and policy sign-offs</li>
<li>Supplier and partnership agreements</li>
<li>Tenancy or equipment-hire agreements</li>
</ul>
<p>Anywhere you currently say "print this, sign it, and send it back," a signing link does the job faster.</p>

<h2>How to choose</h2>
<p>Run any tool past one test: <em>will the person I send to have to sign up?</em> If yes, you'll lose some of them to that friction. After that, match the tool to your volume — an occasional sender needs something simple and cheap; a team sending dozens a day might justify a bigger platform. Don't pay for contract-lifecycle features, integrations and seats you won't use. We compare the landscape here: <a href="/blog/best-free-docusign-alternatives">the best free DocuSign alternatives</a>.</p>

<h2>Are they legal for business use?</h2>
<p>Yes — electronic signatures are legally binding for the vast majority of business agreements in the US, UK, EU and most countries. What matters is a record of who signed and when, which any reputable tool keeps for you. Details: <a href="/blog/are-electronic-signatures-legally-binding">are electronic signatures legally binding?</a></p>

<h2>Get started</h2>
<p><a href="/app">Inkline</a> is built for exactly this: upload a document, add your signer (or a whole list), mark where to sign, and send. The signer opens a link and signs on their phone with no account, and everyone gets the finished copy with a signing record. Free for 7 days, then one simple plan.</p>
`,
    faq: [
      {
        q: "What's the best electronic signature tool for a small business?",
        a: "One that's cheap or free to start, lets the people you send to sign without creating an account, works on a phone, supports multiple signers, and keeps a record of who signed. Inkline is built for this; larger teams with heavy volume might prefer a bigger platform.",
      },
      {
        q: "Do my clients need an account to sign?",
        a: "They shouldn't. With Inkline the signer just opens a link and signs in their browser — no account, no app, no payment. Tools that force signers to sign up tend to lose signatures to that friction.",
      },
      {
        q: "What can a small business use e-signatures for?",
        a: "Client contracts, NDAs, quotes and estimates, onboarding paperwork, consent forms and waivers, supplier agreements, and tenancy or hire agreements — anywhere you'd otherwise print, sign and scan.",
      },
      {
        q: "Are electronic signatures legal for business contracts?",
        a: "Yes, for the vast majority of business agreements in most countries. The key is using a tool that records who signed and when.",
      },
    ],
    related: [
      "best-free-docusign-alternatives",
      "how-to-send-a-document-for-signature",
      "are-electronic-signatures-legally-binding",
    ],
  },
  // ------------------------------------------------------------------
  {
    slug: "how-to-sign-a-contract-online",
    title: "How to Sign a Contract Online (Step by Step)",
    description:
      "How to sign a contract online in minutes — whether you've been sent one to sign or you need someone else to sign yours. No printing, no scanning, no account.",
    keyword: "how to sign a contract online",
    date: "2026-12-13",
    readingMins: 5,
    excerpt:
      "No printer, no scanner, no app. Here's how to sign a contract online from any device — both when you've received one, and when you need someone else to sign yours.",
    bodyHtml: `
<p>Signing a contract online takes a couple of minutes and works from any phone or laptop — no printing, no scanning, no posting anything back. There are two situations, so jump to the one you're in.</p>

<h2>If someone sent you a contract to sign</h2>
<p>You've received a link or a PDF and you need to sign it:</p>
<ol>
<li><strong>Open the link.</strong> If the sender used a signing tool, you'll get a link that opens the contract in your browser — no account or app to install.</li>
<li><strong>Read it.</strong> Scroll through the whole thing. A good tool shows you every page.</li>
<li><strong>Add your signature.</strong> Tap the signature box, then draw your signature with your finger (on a phone) or trackpad, or type it. The sender may have already marked exactly where to sign.</li>
<li><strong>Confirm.</strong> Tap to finish. You and the sender both get the completed copy, with a record of when you signed.</li>
</ol>
<p>If you were just emailed a plain PDF with no signing link, you can sign it yourself in a free online tool — see <a href="/blog/how-to-sign-a-pdf-online-free">how to sign a PDF online for free</a> or <a href="/blog/how-to-sign-a-pdf-on-your-phone">on your phone</a> — then send it back.</p>

<h2>If you need someone else to sign your contract</h2>
<p>This is the more common case for businesses, landlords and freelancers. You have the contract and you need the other party to sign it:</p>
<ol>
<li><strong>Have the contract as a PDF.</strong> If it's in Word, export it to PDF first so the layout is locked.</li>
<li><strong>Upload it to a signing tool</strong> such as <a href="/app">Inkline</a>.</li>
<li><strong>Add the signer</strong> — their name and email. Add more than one if several people need to sign.</li>
<li><strong>Mark where they sign.</strong> Tap the spot on the page so they can't miss it.</li>
<li><strong>Send.</strong> They get a link, sign from their phone with no account, and the signed copy comes back to everyone automatically.</li>
</ol>
<p>Full walkthrough here: <a href="/blog/how-to-send-a-document-for-signature">how to send a document for signature</a>.</p>

<h2>Is a contract signed online valid?</h2>
<p>Yes — for the vast majority of agreements, an online signature is as legally binding as a handwritten one in the US, UK, EU and most countries. What matters is that there's a record of who signed and when, which a proper signing tool keeps for you. We cover the law in detail here: <a href="/blog/are-electronic-signatures-legally-binding">are electronic signatures legally binding?</a></p>

<h2>Why not just print, sign and scan?</h2>
<p>You can, but it's slower, needs a printer and scanner, loses quality each round, and leaves you with no record of when it was signed or whether the file changed afterwards. Signing online is faster and gives you a cleaner, more defensible result.</p>

<h2>Sign your next contract online</h2>
<p>Whether you're signing or sending, <a href="/app">Inkline</a> handles it: upload the contract, sign it yourself or send it to whoever needs to, and everyone gets the finished copy back. Free for 7 days, and the person signing never pays or creates an account.</p>

<p style="font-size:14px;color:#6b7768"><em>General information, not legal advice. For high-value or specialised contracts, check the requirement in your country or ask a qualified lawyer.</em></p>
`,
    faq: [
      {
        q: "How do I sign a contract online?",
        a: "If you were sent a signing link, open it, read the contract, tap the signature box and draw or type your signature, then confirm. If you only have a PDF, sign it in a free online tool and send it back. No printing or scanning needed.",
      },
      {
        q: "How do I get someone else to sign a contract online?",
        a: "Upload the contract (as a PDF) to a signing tool like Inkline, add the signer's name and email, mark where they sign, and send. They open a link, sign from their phone with no account, and you both get the signed copy.",
      },
      {
        q: "Is signing a contract online legally binding?",
        a: "Yes, for most agreements — electronic signatures are legally recognised in the US, UK, EU and most countries. The key is using a tool that records who signed and when.",
      },
      {
        q: "Do I need an account or app to sign?",
        a: "Not as the signer. With Inkline you just open the link and sign in your browser — no download, no sign-up, no payment.",
      },
    ],
    related: [
      "how-to-send-a-document-for-signature",
      "are-electronic-signatures-legally-binding",
      "how-to-sign-a-pdf-online-free",
    ],
  },
  // ------------------------------------------------------------------
  {
    slug: "best-free-docusign-alternatives",
    title: "The Best Free DocuSign Alternatives (2026)",
    description:
      "Looking for a free DocuSign alternative? Here's what to look for, the main options in 2026, and a simple, phone-first pick that needs no account for the person signing.",
    keyword: "free docusign alternative",
    date: "2026-12-13",
    readingMins: 6,
    excerpt:
      "DocuSign is powerful, but often more than you need — and the cheaper plans cap how much you can send. Here's what to look for in a free alternative and the main options in 2026.",
    bodyHtml: `
<p>DocuSign is the name everyone knows, and it's a capable product. But for individuals, freelancers and small businesses it's often more tool — and more cost — than you need, and its lower plans cap how many documents you can send a month. If you just want to get things signed without paying for a heavy enterprise suite, here's how to choose an alternative, and the main options in 2026.</p>

<h2>What to look for in a free alternative</h2>
<ul>
<li><strong>A genuinely usable free tier or low flat price</strong> — not a trial that expires in a few days, or a "free" plan that won't let you send anything.</li>
<li><strong>No account required for the person signing.</strong> This is the big one. Many tools force your signer to create an account or install an app, and that's where deals stall. The best ones let the signer just open a link and sign.</li>
<li><strong>Works on a phone.</strong> Most people will sign on their phone, so drawing a signature with a finger should be effortless.</li>
<li><strong>A signing record.</strong> Who signed, when, and proof the document wasn't changed afterwards — this is what makes the signature hold up.</li>
<li><strong>A clean finished file.</strong> Some tools staple a noisy certificate page onto your document; ideally the record is kept separately.</li>
<li><strong>Multiple signers and send-to-many</strong> if you often need several people to sign.</li>
</ul>

<h2>The main options in 2026</h2>
<p>Well-known DocuSign alternatives include <strong>Dropbox Sign</strong> (formerly HelloSign), <strong>SignWell</strong>, <strong>Jotform Sign</strong>, <strong>PandaDoc</strong>, <strong>DocuSeal</strong> (open-source), and <strong>Signaturely</strong>, among many others. They vary a lot: some are full document-workflow platforms, some are form-builders with signing bolted on, some are developer-focused and self-hosted. Most offer a free tier with a monthly send limit, and paid plans from there. Pricing and limits change often, so check each tool's current page before committing — but the categories above tell you most of what you need to pick.</p>
<p>Roughly, they fall into three buckets:</p>
<ul>
<li><strong>Enterprise suites</strong> (DocuSign, PandaDoc) — powerful, lots of features, priced and built for teams and heavy volume.</li>
<li><strong>Developer / self-hosted</strong> (DocuSeal and similar) — great if you want to run it yourself or wire it into your own product.</li>
<li><strong>Simple senders</strong> — lightweight tools for people who just need to get a document signed quickly, without onboarding anyone.</li>
</ul>

<h2>Where Inkline fits</h2>
<p><a href="/app">Inkline</a> is deliberately in that third bucket — built for the person who just needs something signed without friction:</p>
<ul>
<li><strong>The signer needs no account and no app</strong> — they open a link and sign in their browser, on their phone.</li>
<li><strong>You mark where they sign</strong>, so there's no confusion, and you can send to one person or a whole list at once.</li>
<li><strong>Everyone gets a clean signed copy</strong> with a record of who signed and when — no certificate page bolted onto your document.</li>
<li><strong>Simple pricing</strong> — a free trial, then one flat plan, rather than per-seat enterprise tiers.</li>
</ul>
<p>It won't replace a full contract-lifecycle platform if that's what your team needs. But if DocuSign feels like overkill for how you actually sign things, a simpler tool will get you there faster. (In Nigeria specifically, see <a href="/blog/best-docusign-alternatives-nigeria">the best DocuSign alternatives in Nigeria</a>.)</p>

<h2>The quick way to decide</h2>
<p>Ask one question: <em>will the people you send to have to create an account?</em> If yes, you'll lose some of them to that friction. Pick a tool where signing is just opening a link — then the only thing left to do is send the document. <a href="/app">Try it with Inkline</a>: upload a PDF, mark where to sign, and send. Free for 7 days.</p>
`,
    faq: [
      {
        q: "What is the best free alternative to DocuSign?",
        a: "It depends on your need. For simply getting documents signed without making the other person create an account, a lightweight tool like Inkline works well. For heavy team workflows, consider PandaDoc or Dropbox Sign; for self-hosting, DocuSeal. Check each tool's current free-tier limits before committing.",
      },
      {
        q: "Is there a free e-signature tool that doesn't require the signer to sign up?",
        a: "Yes. Inkline sends the signer a link they open and sign in their browser with no account or app. This removes the most common reason signing stalls.",
      },
      {
        q: "Why look for a DocuSign alternative?",
        a: "DocuSign is powerful but can be more tool and cost than individuals and small businesses need, and its lower plans cap monthly sends. A simpler or cheaper tool is often a better fit for occasional signing.",
      },
      {
        q: "Are DocuSign alternatives legally valid?",
        a: "Yes — a signature's legal validity comes from the law (ESIGN, eIDAS, etc.) and from a record of who signed and when, not from the brand. Any reputable e-signature tool that keeps that record produces binding signatures.",
      },
    ],
    related: [
      "best-docusign-alternatives-nigeria",
      "how-to-send-a-document-for-signature",
      "are-electronic-signatures-legally-binding",
    ],
  },
  // ------------------------------------------------------------------
  {
    slug: "are-electronic-signatures-legally-binding",
    title: "Are Electronic Signatures Legally Binding? (US, UK & EU)",
    description:
      "Yes — electronic signatures are legally binding in the US, UK, EU and most of the world. Here's the law behind them, what makes one hold up, and the few exceptions.",
    keyword: "are electronic signatures legally binding",
    date: "2026-12-13",
    readingMins: 7,
    excerpt:
      "The short answer is yes — almost everywhere. Here's the law that backs electronic signatures in the US, UK and EU, what actually makes one stand up, and the handful of documents that still need ink.",
    bodyHtml: `
<p>Short answer: <strong>yes.</strong> In the United States, the United Kingdom, the European Union and most of the world, an electronic signature carries the same legal weight as a pen-on-paper one for the vast majority of everyday agreements — contracts, NDAs, offer letters, consent forms, sales orders, tenancy agreements and the like.</p>
<p>This has been settled law for over two decades. Below is the actual basis for it, what makes a specific signed document hold up if it's ever challenged, and the small list of documents that still need wet ink.</p>

<h2>The law, country by country</h2>

<h3>United States</h3>
<p>Two laws do the work. The <strong>ESIGN Act</strong> (Electronic Signatures in Global and National Commerce Act, 2000) is the federal law that gives electronic signatures and records the same legal standing as handwritten ones, as long as the parties intend to sign and agree to do business electronically. Alongside it, the <strong>UETA</strong> (Uniform Electronic Transactions Act, 1999) provides the same at state level and has been adopted by nearly every state. Together they mean an e-signed contract is enforceable in court just like a paper one.</p>

<h3>European Union</h3>
<p>The governing law is <strong>eIDAS</strong> (Regulation No 910/2014), which applies across all EU member states. It recognises three levels of electronic signature:</p>
<ul>
<li><strong>Simple (SES)</strong> — a basic electronic signature, such as drawing your name or clicking "I agree." Fine for most routine agreements.</li>
<li><strong>Advanced (AES)</strong> — uniquely linked to the signer and able to detect any later change to the document.</li>
<li><strong>Qualified (QES)</strong> — an advanced signature backed by a qualified certificate; it carries the same legal effect as a handwritten signature by law and is used for higher-stakes or regulated documents.</li>
</ul>
<p>eIDAS also says a signature can't be denied legal effect just because it's electronic — so even a simple signature is valid; the higher tiers mainly change how much proof you have.</p>

<h3>United Kingdom</h3>
<p>The <strong>Electronic Communications Act 2000</strong> established that electronic signatures are admissible as evidence, and in 2019 the <strong>Law Commission</strong> confirmed that e-signatures are generally valid for executing documents, including many that need a witness (the witness can watch the electronic signing). Post-Brexit, the UK retained its own version of the eIDAS framework.</p>

<h3>The rest of the world</h3>
<p>Most countries have equivalent laws — Canada (PIPEDA / provincial acts), Australia (Electronic Transactions Act), India (Information Technology Act), Nigeria (Evidence Act 2011), and many more. The principle is near-universal: if the parties intended to sign and can be identified, an electronic signature counts. We cover one country in depth here: <a href="/blog/is-electronic-signature-legal-in-nigeria">Is an electronic signature legal in Nigeria?</a></p>

<h2>What actually makes a signature hold up</h2>
<p>"Legally binding" isn't a magic property of the signature image — it comes from being able to prove three things if anyone ever disputes it:</p>
<ol>
<li><strong>Intent to sign.</strong> The signer meant to sign, and wasn't tricked into it.</li>
<li><strong>Consent to sign electronically.</strong> Everyone agreed to do it this way (in practice, using an e-signing tool is that consent).</li>
<li><strong>Attribution and integrity.</strong> You can show <em>who</em> signed, <em>when</em>, and that the document <em>hasn't changed</em> since.</li>
</ol>
<p>That third point is why a proper signing tool matters. A signature typed into a Word file or pasted as an image proves almost nothing — there's no record of who added it or whether the text was edited afterwards. A real e-signature tool captures a timestamp, ties the signature to the person who opened the link sent to them, and locks the finished document so later edits are detectable. That record is what you'd rely on in a dispute. (More on the difference here: <a href="/blog/electronic-signature-vs-digital-signature">electronic signature vs digital signature</a>.)</p>

<h2>The documents that still need ink</h2>
<p>A minority of documents are carved out of these laws and may still require a handwritten signature, notarisation, or special formalities. The exact list varies by country, but it commonly includes:</p>
<ul>
<li>Wills and testamentary trusts</li>
<li>Some property transfers and certain deeds</li>
<li>Certain family-law documents (e.g. divorce, adoption papers)</li>
<li>Some court filings and official certificates</li>
</ul>
<p>For everyday business and personal agreements, none of these apply. But if you're dealing with a will, a property deed, or anything high-value or regulated, check the specific requirement in your country or ask a qualified lawyer before relying on an e-signature.</p>

<h2>In practice</h2>
<p>For the contracts, forms and agreements most people and businesses handle, an electronic signature is binding, enforceable, and far faster than printing and scanning. The thing to get right isn't whether it's legal — it is — but whether you're using a tool that keeps the record of who signed and when, so the signature can actually be proven later.</p>
<p>That's exactly what <a href="/app">Inkline</a> does: you send the document, each person signs from a link on their phone with no account, and everyone gets the finished copy back with a record of who signed and when. <a href="/blog/how-to-send-a-document-for-signature">Here's how to send a document for signature.</a></p>

<p style="font-size:14px;color:#6b7768"><em>This article is general information, not legal advice. Laws differ by country and change over time. For high-value, regulated or specialised documents, confirm the requirement in your jurisdiction or speak to a qualified lawyer.</em></p>
`,
    faq: [
      {
        q: "Are electronic signatures legally binding?",
        a: "Yes. In the US (ESIGN Act, UETA), the EU (eIDAS), the UK (Electronic Communications Act 2000) and most other countries, an electronic signature has the same legal weight as a handwritten one for the great majority of agreements, as long as the signer intended to sign and can be identified.",
      },
      {
        q: "Can an electronic signature hold up in court?",
        a: "Yes, provided you can show who signed, when, and that the document wasn't changed afterwards. A proper e-signing tool captures that record automatically — which is why it's stronger evidence than a pasted signature image in a Word file.",
      },
      {
        q: "Which documents can't be signed electronically?",
        a: "A small list, which varies by country: typically wills, some property deeds and transfers, certain family-law documents, and some official or court filings. Everyday contracts, NDAs, offer letters and forms are fine.",
      },
      {
        q: "Do both people need the same e-signature software?",
        a: "No. The sender uses a tool to send the document; each signer just opens the link and signs in their browser. With Inkline the signer needs no account or app.",
      },
    ],
    related: [
      "what-is-an-electronic-signature",
      "electronic-signature-vs-digital-signature",
      "how-to-send-a-document-for-signature",
    ],
  },
  // ------------------------------------------------------------------
  {
    slug: "how-to-add-a-signature-to-a-word-document",
    title: "How to Add a Signature to a Word Document (3 Ways, Free)",
    description:
      "Three ways to add a signature to a Word document — insert a signature image, use Word's signature line, or sign it online for free. Plus which to use for a real contract.",
    keyword: "how to add a signature to a word document",
    date: "2026-12-13",
    readingMins: 6,
    excerpt:
      "You can drop a signature into a Word doc in a couple of minutes — but one of the three ways is the wrong choice for a real contract. Here's each method and when to use it.",
    bodyHtml: `
<p>There are three common ways to add a signature to a Word document, and which one you should use depends on whether you're signing for yourself or you need someone else to sign something that has to hold up later. Here's each, start to finish — then the honest answer on which to pick.</p>

<h2>Method 1: Insert a picture of your signature</h2>
<p>The quickest way, good for low-stakes documents you're signing yourself.</p>
<ol>
<li>Sign a blank sheet of white paper and take a clear photo of it (or scan it).</li>
<li>Crop the image tight to the signature. Saving it as a PNG with a transparent background looks cleanest.</li>
<li>In Word, place your cursor where the signature goes, then choose <strong>Insert &rarr; Pictures</strong> and select your signature image.</li>
<li>Drag the corners to size it, and set <strong>Wrap Text &rarr; In Front of Text</strong> so you can position it over a signature line.</li>
</ol>
<p>To add your printed name, job title or date under it, select the image and the text and use <strong>Insert &rarr; Quick Parts &rarr; Save Selection to Quick Part Gallery</strong> to reuse it later.</p>

<h2>Method 2: Use Word's built-in signature line</h2>
<p>This adds a formal signature line with an X, for a document someone will print and sign, or sign with a digital certificate.</p>
<ol>
<li>Put your cursor where the line should go.</li>
<li>Choose <strong>Insert &rarr; Signature Line</strong> (under the Text group).</li>
<li>Fill in the signer's name, title and email in the setup box, and click OK.</li>
<li>The recipient can double-click the line to sign — but on desktop Word this needs a digital certificate, which most people don't have set up.</li>
</ol>
<p>It looks official, but it's fiddly for the person signing and only works smoothly inside the Microsoft ecosystem.</p>

<h2>Method 3: Sign it online (best for anything that matters)</h2>
<p>Here's the catch with both methods above: a signature pasted into a Word file proves almost nothing. Anyone can move it, copy it onto another document, or edit the text around it afterwards — and there's no record of who signed or when. For a contract, an agreement, or anything you might need to rely on later, that's a real weakness.</p>
<p>The better route is to turn the document into a PDF and sign it with an e-signature tool, which locks the file and keeps a record of who signed and when:</p>
<ol>
<li>In Word, choose <strong>File &rarr; Save As</strong> (or Export) and pick <strong>PDF</strong>. This freezes the layout so it looks the same for everyone.</li>
<li>Open the PDF in an online signing tool like <a href="/app">Inkline</a>.</li>
<li>If you're signing it yourself, draw your signature and place it. If someone <em>else</em> needs to sign, add them as a signer, mark where they sign, and send — they get a link and sign from their phone, no account needed.</li>
<li>Everyone gets the finished, signed copy back, with a record of who signed and when.</li>
</ol>
<p>It takes about the same time as wrestling with an image in Word, and the result actually holds up. See <a href="/blog/how-to-sign-a-pdf-online-free">how to sign a PDF online for free</a> or <a href="/blog/how-to-sign-a-pdf-on-your-phone">how to sign a PDF on your phone</a>.</p>

<h2>Which method should you use?</h2>
<ul>
<li><strong>Signing something low-stakes for yourself</strong> (a form, an internal doc) — Method 1 is fine.</li>
<li><strong>You want a formal-looking line inside Microsoft tools</strong> — Method 2.</li>
<li><strong>It's a contract, agreement, or anything someone else signs</strong> — Method 3, every time. It's the only one that gives you a signing record, and it's the only one that's genuinely easy for the other person.</li>
</ul>
<p>One more thing: don't email a Word file around for signing. Word documents are easy to edit by accident or on purpose, and different versions of Word shift the layout. A PDF signed through a proper tool avoids both problems.</p>

<h2>The faster path</h2>
<p>If the whole reason you're adding a signature to a Word doc is to get it signed and sent, skip the Word gymnastics: export to PDF and <a href="/app">send it with Inkline</a>. Upload the file, mark where to sign, and either sign it yourself or send it to whoever needs to — free for 7 days, and the signer never pays or signs up.</p>
`,
    faq: [
      {
        q: "How do I add a signature to a Word document?",
        a: "Three ways: insert a cropped photo of your signature via Insert > Pictures; add a formal signature line via Insert > Signature Line; or, best for contracts, save the document as a PDF and sign it with an online tool that records who signed and when.",
      },
      {
        q: "Is a signature image in a Word document legally valid?",
        a: "It can count as a signature, but it's weak evidence — there's no record of who added it or whether the document was edited afterwards. For anything that matters, sign a PDF through an e-signature tool that keeps an audit record.",
      },
      {
        q: "How do I get someone else to sign a Word document?",
        a: "Save it as a PDF and send it with an e-signature tool like Inkline: add them as a signer, mark where they sign, and send. They open a link and sign from their phone with no account — far easier than emailing a Word file back and forth.",
      },
      {
        q: "Can I add a signature to Word on my phone?",
        a: "It's awkward in the Word mobile app. It's much easier to save the document as a PDF and sign it in your phone's browser with an online tool. See our guide to signing a PDF on your phone.",
      },
    ],
    related: [
      "how-to-sign-a-pdf-online-free",
      "how-to-send-a-document-for-signature",
      "how-to-sign-a-pdf-on-your-phone",
    ],
  },
  // ------------------------------------------------------------------ 0 (newest)
  {
    slug: "how-to-send-a-document-for-signature",
    title: "How to Send a Document for Signature (Free, No Account Needed)",
    description:
      "A step-by-step guide to sending any PDF for signature: add signers, mark where they sign, and get the signed copy back — free, with no account for your signer.",
    keyword: "how to send a document for signature",
    date: "2026-11-25",
    readingMins: 6,
    excerpt:
      "Most guides tell you how to sign. This one is for the other side — how to send a document and actually get it signed, in under a minute, with no account for the signer.",
    bodyHtml: `
<p>There are two sides to e-signing. Plenty of guides explain how to <em>sign</em> a document someone sent you. This one is about the harder half: you have a contract, an offer letter, or an agreement, and you need <strong>someone else to sign it</strong> — ideally without emailing a PDF back and forth, printing anything, or making them create an account.</p>
<p>Here's the whole process, start to finish, and the few things that make a signed document actually hold up.</p>

<h2>The 5 steps to send a document for signature</h2>
<p>Whatever tool you use, sending for signature follows the same shape. With <a href="/app">Inkline</a> it looks like this:</p>
<ol>
<li><strong>Upload the document.</strong> Attach the PDF you want signed. If it's a Word file, export it to PDF first — that locks the layout so it looks the same for everyone.</li>
<li><strong>Add who needs to sign.</strong> Enter each signer's name and email. You can add more than one person — a tenant and a landlord, two business partners, a whole board — and everyone signs the same document.</li>
<li><strong>Mark where they sign.</strong> Tap the spot on the page where each person's signature goes. This is the step most people skip and later regret: when the signer opens the document, their signature box is already sitting in the right place, so there's no guessing and nothing lands in the wrong spot.</li>
<li><strong>Send it.</strong> Each signer gets a link — by email, or one you can share on WhatsApp, Telegram, or anywhere. No attachment to download, no software to install.</li>
<li><strong>Get the signed copy back.</strong> The moment everyone has signed, you and your signers all receive the completed document, with a record of who signed and when.</li>
</ol>

<h2>Why "where they sign" matters</h2>
<p>The single biggest cause of a messy signing is leaving the signer to work out where to put their signature. They scroll a three-page contract, aren't sure which line is theirs, and either sign the wrong place or give up and message you asking.</p>
<p>Marking the signature spot before you send removes all of that. The signer opens the link, sees a clearly highlighted box that says "sign here," taps it, draws their signature with a finger, and they're done. On a phone the whole thing takes about 20 seconds. If you'd rather not place the box yourself, you can still just send it and let the signer choose the spot — but for anything with a specific signature line, placing it is worth the extra few seconds.</p>

<h2>Sending to more than one person</h2>
<p>Most real documents need more than one signature. A tenancy agreement needs the tenant and the landlord. A partnership deal needs every partner. When you send for signature, add each person as a separate signer, and give each one their own signature spot on the page so it's obvious who signs where.</p>
<p>A good signing tool then tracks the whole thing for you: who has signed, who hasn't, and a one-tap way to nudge the person holding things up. You're not left wondering whether your email got buried — you can see it.</p>

<h2>What makes the signed document hold up</h2>
<p>A signature on its own is just a picture. What gives a signed document weight if it's ever questioned is the <strong>record around it</strong>:</p>
<ul>
<li><strong>Who signed</strong> — tied to an email, a device, a link that was sent to that specific person.</li>
<li><strong>When</strong> — a timestamp for each signature.</li>
<li><strong>That nothing changed after</strong> — the finished file is the one everyone agreed to, not an edited version.</li>
</ul>
<p>Any serious signing tool keeps this automatically, which is why sending for signature through a proper tool is safer than emailing a PDF and asking someone to "sign and send it back." We go deeper on the legal side here: <a href="/blog/is-electronic-signature-legal-in-nigeria">Is an electronic signature legal in Nigeria?</a></p>

<h2>Send it clean — no clutter on the file</h2>
<p>One thing people quietly hate about some signing tools: they staple a noisy certificate page onto the front of your document. When you send a contract for signature, the copy that comes back should be <em>your</em> document — the same pages you sent, with the signatures added where they belong, and nothing else bolted on. The signing record is kept separately, not stamped across your agreement.</p>

<h2>What you'll need before you send</h2>
<ul>
<li>The document as a <strong>PDF</strong>.</li>
<li>Each signer's <strong>name and email</strong> (or a way to send them a link).</li>
<li>Thirty seconds to drop a signature box on each signing spot.</li>
</ul>
<p>That's it. No scanner, no printer, no app for the person signing.</p>

<h2>Send your first document</h2>
<p>If you need something signed today, <a href="/app">send it with Inkline</a>: upload the PDF, add your signers, tap where each person signs, and send. Your signer opens a link, signs from their phone with no account, and everyone gets the finished copy back. It's free for 7 days, and the signer never pays or signs up.</p>

<p style="font-size:14px;color:#6b7768"><em>This article is general information, not legal advice. For high-value or specialised documents, check the specific requirement or speak to a qualified lawyer.</em></p>
`,
    faq: [
      {
        q: "How do I send a document for someone to sign?",
        a: "Upload the PDF, add the signer's name and email, mark where they should sign, and send. They get a link, open it, sign from their phone or computer, and you both receive the signed copy. With Inkline the signer needs no account.",
      },
      {
        q: "Can I send one document to multiple signers?",
        a: "Yes. Add each person as a separate signer and give each one their own signature spot on the page. Everyone signs the same document, and you can see who has signed and remind anyone who hasn't.",
      },
      {
        q: "Does the person signing need an account or an app?",
        a: "No. With Inkline the signer just opens the link you send, taps where their signature goes, and draws it with a finger. No download, no sign-up, no payment on their side.",
      },
      {
        q: "Is a document signed this way legally valid?",
        a: "For most business documents, yes. Electronic signatures are legally recognised in Nigeria and most countries. What matters is a record of who signed and when, which a proper signing tool keeps for you automatically.",
      },
    ],
    related: [
      "how-to-sign-a-pdf-on-your-phone",
      "best-docusign-alternatives-nigeria",
      "is-electronic-signature-legal-in-nigeria",
    ],
  },
  // ------------------------------------------------------------------ 1
  {
    slug: "is-electronic-signature-legal-in-nigeria",
    title: "Is an Electronic Signature Legal in Nigeria? (2026 Guide)",
    description:
      "Yes — electronic signatures are legally recognised in Nigeria under the Evidence Act 2011 and CAMA 2020. Here's what's valid, what isn't, and how to make an e-signature that holds up.",
    keyword: "is electronic signature legal in nigeria",
    date: "2026-11-17",
    readingMins: 6,
    excerpt:
      "Electronic signatures are recognised in Nigeria under the Evidence Act 2011 and CAMA 2020 — but a few documents still need wet ink. Here's the plain-English version.",
    bodyHtml: `
<p><strong>Short answer: yes.</strong> Electronic signatures are legally recognised in Nigeria, and have been for over a decade. The main law is the <strong>Evidence Act 2011</strong>, backed up by the <strong>Companies and Allied Matters Act (CAMA) 2020</strong> and the <strong>Cybercrimes Act 2015</strong>. For the vast majority of everyday business documents — contracts, agreements, invoices, NDAs, offer letters, tenancy agreements — an electronic signature is valid and enforceable.</p>
<p>But "legal" has nuance. Below is what the law actually says, the handful of documents you still can't sign electronically, and what makes an e-signature likely to hold up if it's ever challenged.</p>

<h2>The laws that make e-signatures valid in Nigeria</h2>
<p>Nigeria doesn't yet have a single, dedicated electronic-transactions statute. Instead, validity rests on a few laws working together:</p>
<ul>
<li><strong>Evidence Act 2011, section 93(2)</strong> — where a signature is required, that requirement can be satisfied by an electronic signature. This is the core provision: it puts electronic signatures on the same footing as handwritten ones for most purposes.</li>
<li><strong>Evidence Act 2011, section 84</strong> — governs the admissibility of electronically generated evidence in court. In practice this means a signed electronic document can be used as evidence, often supported by a certificate describing how the record was produced.</li>
<li><strong>CAMA 2020</strong> — expressly allows electronic signatures and electronic filing for company documents, including filings with the Corporate Affairs Commission (CAC).</li>
<li><strong>Cybercrimes (Prohibition, Prevention, etc.) Act 2015</strong> — recognises electronic signatures in the context of electronic transactions and gives them evidential weight.</li>
</ul>
<p>Taken together, these mean that in Nigeria an electronic signature is not a second-class signature. A contract signed electronically is as binding as one signed with a pen, provided the ordinary rules of contract are met (offer, acceptance, consideration, intention to be bound).</p>

<h2>What makes an electronic signature valid</h2>
<p>Whatever tool you use, a defensible e-signature generally shows three things:</p>
<ul>
<li><strong>Intent</strong> — the signer meant to sign (they clicked, drew, or typed their signature deliberately).</li>
<li><strong>Attribution</strong> — the signature can be linked to the person who made it (an email, a phone number, a device, a timestamp).</li>
<li><strong>Integrity</strong> — there's a record showing the document wasn't altered after signing, and a trail of who signed what and when.</li>
</ul>
<p>This is why the <em>audit trail</em> matters more than the picture of the signature itself. If a signature is ever disputed, the record of how and when it was made is what carries the weight.</p>

<h2>What you (usually) can't sign electronically</h2>
<p>A small set of documents are typically excluded or still expected in wet ink. Treat these as needing a lawyer's eye rather than an app:</p>
<ul>
<li><strong>Wills and codicils</strong> (testamentary documents).</li>
<li><strong>Affidavits and other sworn declarations</strong> that must be made before a commissioner for oaths.</li>
<li><strong>Documents that must be notarised or stamped</strong>, and some court processes.</li>
<li><strong>Negotiable instruments</strong> such as bills of exchange and promissory notes.</li>
<li><strong>Certain property and land instruments</strong> (for example a registrable deed or a power of attorney over land), which may require physical execution and registration.</li>
</ul>
<p>If a document falls into one of these buckets, don't assume an e-signature is enough — check the specific requirement first.</p>

<h2>Will it hold up in court?</h2>
<p>Yes, when it's done properly. Under the Evidence Act, an electronically signed document is admissible, and courts have accepted electronic evidence. The practical tip is simple: <strong>keep the audit trail</strong>. A signed PDF on its own is weaker than a signed PDF plus a record of the signer's identity, the time, and the fact that the file wasn't changed afterward. Any serious e-signature tool keeps this for you.</p>

<h2>The practical takeaway</h2>
<p>For normal business — a tenancy agreement, a freelance contract, an NDA, a service agreement — you can sign electronically in Nigeria today, and it's legally sound. Use a tool that records who signed, when, and keeps the document intact. <a href="/app">Inkline</a> does exactly that: you send a PDF, the other person signs from their phone, and everyone gets the signed copy with the signing details recorded — no app or account needed.</p>

<p style="font-size:14px;color:#6b7768"><em>This article is general information, not legal advice. For a specific document — especially anything high-value or in the excluded categories above — speak to a qualified Nigerian lawyer.</em></p>
`,
    faq: [
      {
        q: "Are electronic signatures legal in Nigeria?",
        a: "Yes. Electronic signatures are recognised under the Evidence Act 2011 (section 93(2)), CAMA 2020, and the Cybercrimes Act 2015. For most business documents they are as binding as a handwritten signature.",
      },
      {
        q: "Which law covers electronic signatures in Nigeria?",
        a: "Primarily the Evidence Act 2011, which allows an electronic signature to satisfy a signature requirement and makes electronic documents admissible in court. CAMA 2020 adds recognition for company filings.",
      },
      {
        q: "Can I sign a contract electronically in Nigeria?",
        a: "Yes. Ordinary contracts — NDAs, tenancy agreements, service and freelance agreements — can be signed electronically and are enforceable, provided the normal rules of contract are met.",
      },
      {
        q: "What documents can't be signed electronically in Nigeria?",
        a: "Wills and codicils, sworn affidavits, negotiable instruments, and certain property or land instruments typically still require wet-ink signatures or special execution. Check the specific requirement before signing these electronically.",
      },
      {
        q: "Will an electronic signature hold up in court in Nigeria?",
        a: "Yes, when supported by a proper record. Keep the audit trail — who signed, when, and proof the document wasn't altered — and the signed document is admissible under the Evidence Act 2011.",
      },
    ],
    related: ["what-is-an-electronic-signature", "how-to-sign-a-pdf-online-free"],
  },

  // ------------------------------------------------------------------ 2
  {
    slug: "what-is-an-electronic-signature",
    title: "What Is an Electronic Signature? A Simple Guide",
    description:
      "An electronic signature is any digital mark that shows you agreed to a document. Here's what counts, how it differs from a digital signature, and whether it's legally binding.",
    keyword: "what is electronic signature",
    date: "2026-11-17",
    readingMins: 5,
    excerpt:
      "An electronic signature is any digital way of showing you agreed to a document. Here's what counts, the difference from a 'digital signature', and whether it's binding.",
    bodyHtml: `
<p>An <strong>electronic signature</strong> (or e-signature) is any electronic way of showing that a person agreed to the contents of a document. It can be a signature you draw with your finger, your typed name, a tick box you click, or an image of your signature added to a PDF. If it captures your intent to sign, it's an electronic signature.</p>
<p>That's the whole idea — but a few things trip people up, so let's clear them up.</p>

<h2>Electronic signature vs digital signature</h2>
<p>These sound the same and are often used interchangeably, but they're not quite the same thing:</p>
<ul>
<li>An <strong>electronic signature</strong> is the broad, legal concept: any electronic mark that shows agreement.</li>
<li>A <strong>digital signature</strong> is one specific technology used to secure signatures, based on cryptographic certificates (PKI). It's a way of implementing an electronic signature with strong tamper-evidence.</li>
</ul>
<p>So every digital signature is an electronic signature, but not every electronic signature is a "digital signature" in the technical sense. For everyday agreements, what you need is a legally valid electronic signature with a clear record — not necessarily the heavyweight cryptographic kind.</p>

<h2>The common types of electronic signature</h2>
<ul>
<li><strong>Drawn</strong> — you sign with your finger or a stylus on a screen.</li>
<li><strong>Typed</strong> — you type your name and it's rendered in a signature font.</li>
<li><strong>Uploaded</strong> — you add an image of your handwritten signature.</li>
<li><strong>Click-to-sign</strong> — you click a button to confirm agreement, with your identity and time recorded.</li>
</ul>

<h2>What makes an electronic signature valid</h2>
<p>A good e-signature captures three things:</p>
<ul>
<li><strong>Intent</strong> — you deliberately signed.</li>
<li><strong>Attribution</strong> — it can be tied back to you (via email, phone, device, timestamp).</li>
<li><strong>Integrity</strong> — there's a record that the document wasn't changed after signing.</li>
</ul>
<p>The signature image is the visible part; the <em>record behind it</em> is what gives it weight if it's ever questioned.</p>

<h2>Are electronic signatures legally binding?</h2>
<p>In most of the world — yes, including Nigeria, the UK, the EU, and the US. For the Nigeria-specific rules (which laws apply, and the few documents that still need wet ink), see our guide: <a href="/blog/is-electronic-signature-legal-in-nigeria">Is an electronic signature legal in Nigeria?</a></p>

<h2>When would you use one?</h2>
<p>Any time you'd otherwise print, sign, scan, and email a document back: contracts, NDAs, tenancy agreements, offer letters, consent forms, invoices that need sign-off. An e-signature turns a 20-minute chore into about 20 seconds.</p>

<h2>How to create an electronic signature</h2>
<p>You don't need special software. The simplest route is a signing tool that lets the other person sign from their phone without installing anything. See <a href="/blog/how-to-sign-a-pdf-online-free">how to sign a PDF online for free</a>, or just <a href="/app">send a document with Inkline</a> and let the signer draw their signature in the browser.</p>
`,
    related: ["is-electronic-signature-legal-in-nigeria", "how-to-sign-a-pdf-online-free"],
  },

  // ------------------------------------------------------------------ 3
  {
    slug: "how-to-sign-a-pdf-online-free",
    title: "How to Sign a PDF Online for Free (No App, No Account)",
    description:
      "Need to sign a PDF or get someone else to? Here's how to do it online for free from your phone or laptop — no app to install and no account to create.",
    keyword: "sign a pdf online free",
    date: "2026-11-17",
    readingMins: 5,
    excerpt:
      "Skip the print-sign-scan dance. Here's how to sign a PDF — or get someone else to — online and free, from any phone, with no app and no account.",
    bodyHtml: `
<p>Printing a document, signing it, scanning it, and emailing it back is one of the most annoying small tasks in work. The good news: you don't have to. You can sign a PDF — or send one for someone else to sign — entirely online, for free, from a phone or laptop, without installing anything.</p>
<p>Here's how.</p>

<h2>What you'll need</h2>
<ul>
<li>The PDF you want signed.</li>
<li>The name (and optionally email or phone) of whoever needs to sign.</li>
<li>A browser. That's it — no app, no account.</li>
</ul>

<h2>Option 1: Send a PDF for someone else to sign</h2>
<p>This is the common case — you have a contract and you need a client, tenant, or colleague to sign it.</p>
<ol>
<li>Go to <a href="/app">inklinesign.com/app</a>.</li>
<li>Enter your name and email, and upload the PDF.</li>
<li>Add the signer's name (and their email, if you have it).</li>
<li>Send. The signer gets a link — by email, or one you can share on WhatsApp or anywhere else.</li>
<li>They open the link, tap exactly where their signature should go on the page, draw it with a finger, and that's it.</li>
<li>Everyone gets the signed copy back automatically.</li>
</ol>
<p>No account is created for the signer, and they don't install anything. On a phone it takes about 20 seconds.</p>

<h2>Option 2: Sign a document on Telegram</h2>
<p>If you live in Telegram, Inkline also works as a bot. Send the PDF to <a href="https://t.me/InklineSignbot?start=web" target="_blank" rel="noreferrer">@InklineSignbot</a>, add who should sign, and the signing link goes straight to their chat. Same result, inside the app you already use.</p>

<h2>Make the signature land in the right place</h2>
<p>A common frustration with free tools is the signature covering text or landing in the wrong spot. When you sign with Inkline, you tap the exact point on the page where the signature belongs and can drag to move it or resize it before confirming — so it sits neatly on the signature line and nothing else on the document is touched. The finished file is your original PDF with just the signature added.</p>

<h2>Is signing a PDF online legally valid?</h2>
<p>For most documents, yes. Electronic signatures are legally recognised in Nigeria and most countries. The key is using a tool that records who signed and when. We cover the Nigerian rules in detail here: <a href="/blog/is-electronic-signature-legal-in-nigeria">Is an electronic signature legal in Nigeria?</a></p>

<h2>Free to start</h2>
<p>Inkline is free for 7 days with no card required, so you can send your first documents straight away. <a href="/app">Send a PDF for signing →</a></p>
`,
    related: ["is-electronic-signature-legal-in-nigeria", "what-is-an-electronic-signature"],
  },

  // ------------------------------------------------------------------ 4
  {
    slug: "electronic-signature-vs-digital-signature",
    title: "Electronic Signature vs Digital Signature: What's the Difference?",
    description:
      "They sound identical but they're not. Here's the difference between an electronic signature and a digital signature, in plain English — and which one you actually need.",
    keyword: "electronic signature vs digital signature",
    date: "2026-11-17",
    readingMins: 4,
    excerpt:
      "They sound identical but they're not the same thing. Here's the difference in plain English — and which one you actually need for a contract.",
    bodyHtml: `
<p>"Electronic signature" and "digital signature" get used as if they mean the same thing. They're related, but they're not identical — and the difference matters when you're deciding how to sign something important.</p>

<h2>The short version</h2>
<ul>
<li>An <strong>electronic signature</strong> is the broad concept: any electronic way of showing you agreed to a document — a drawn signature, a typed name, a click.</li>
<li>A <strong>digital signature</strong> is a specific technology used to secure a signature, using cryptography (public-key / PKI) to bind the signature to the document and make tampering detectable.</li>
</ul>
<p>So a digital signature is <em>one kind</em> of electronic signature — the most technically secure kind — but most electronic signatures you'll ever make aren't "digital signatures" in that strict sense. And that's fine.</p>

<h2>A side-by-side look</h2>
<ul>
<li><strong>What it is</strong> — E-signature: a legal/consent concept. Digital signature: a cryptographic method.</li>
<li><strong>How it proves identity</strong> — E-signature: email, phone, device, timestamp, audit trail. Digital signature: a certificate issued by a certificate authority.</li>
<li><strong>Tamper evidence</strong> — E-signature: via the audit trail and a sealed copy. Digital signature: built into the cryptography.</li>
<li><strong>Typical use</strong> — E-signature: everyday contracts, NDAs, tenancy agreements, forms. Digital signature: high-security or regulated settings — some government filings, certain financial documents.</li>
</ul>

<h2>Which one do you actually need?</h2>
<p>For almost all business — a freelance contract, a tenancy agreement, an NDA, a service agreement, an offer letter — a well-made electronic signature with a proper audit trail is enough, and it's legally recognised. You only need a formal digital-signature (PKI) setup when a specific law, regulator, or counterparty demands that exact standard.</p>
<p>The thing that actually protects you in a dispute isn't whether the signature was "digital" — it's whether you can show <strong>who signed, when, and that the document wasn't changed afterward</strong>. A good e-signature tool records all three.</p>

<h2>What about the law?</h2>
<p>Electronic signatures are legally recognised in Nigeria and most countries. For the Nigeria-specific detail, see <a href="/blog/is-electronic-signature-legal-in-nigeria">Is an electronic signature legal in Nigeria?</a> If you're still fuzzy on the basics, start with <a href="/blog/what-is-an-electronic-signature">What is an electronic signature?</a></p>

<p>When you're ready to sign something, <a href="/app">Inkline</a> gives you a legally recognised electronic signature with the full record kept for you — no app, no account.</p>
`,
    related: ["what-is-an-electronic-signature", "is-electronic-signature-legal-in-nigeria"],
  },

  // ------------------------------------------------------------------ 5
  {
    slug: "how-to-sign-a-tenancy-agreement-in-nigeria",
    title: "How to Sign a Tenancy Agreement in Nigeria (Online, Step by Step)",
    description:
      "A practical guide to signing a tenancy agreement in Nigeria — what the agreement must contain, whether you can sign online, stamping and registration, and the exact steps.",
    keyword: "how to sign tenancy agreement nigeria",
    date: "2026-11-17",
    readingMins: 6,
    excerpt:
      "What a Nigerian tenancy agreement must contain, whether you can sign it online (you can), stamping and registration, and the exact steps to get it signed.",
    bodyHtml: `
<p>A tenancy agreement is one of the most common documents Nigerians sign — and one of the most common to get signed badly, with missing details or no proper record. Here's how to do it right, including whether you can skip the printing and sign online (you can).</p>

<h2>What a tenancy agreement should contain</h2>
<p>Before signing anything, check the agreement clearly states:</p>
<ul>
<li><strong>The parties</strong> — full names and addresses of the landlord and tenant.</li>
<li><strong>The property</strong> — a clear description of what's being let.</li>
<li><strong>The term</strong> — start date and length (e.g. one year), and renewal terms.</li>
<li><strong>The rent</strong> — amount, how often, and how it's paid.</li>
<li><strong>Other sums</strong> — caution/security deposit, service charge, agency/legal fees.</li>
<li><strong>Obligations</strong> — repairs, use of the property, subletting, notice periods.</li>
<li><strong>Signatures and witnesses</strong> — both parties sign; a witness for each side is good practice.</li>
</ul>

<h2>Can you sign a tenancy agreement electronically in Nigeria?</h2>
<p>Yes. A tenancy agreement is an ordinary contract, and electronic signatures are recognised in Nigeria under the Evidence Act 2011 and related laws. A tenancy agreement signed electronically — with a record of who signed and when — is valid and enforceable. (We cover the legal basis in full in <a href="/blog/is-electronic-signature-legal-in-nigeria">Is an electronic signature legal in Nigeria?</a>)</p>
<p>Two practical points that are easy to miss:</p>
<ul>
<li><strong>Stamping (stamp duty).</strong> Tenancy agreements attract stamp duty. Signing electronically doesn't remove this — stamp the agreement with the relevant authority so it's properly admissible and recognised.</li>
<li><strong>Registration for longer leases.</strong> A short tenancy usually doesn't need registration, but longer leases (commonly those over three years) may need to be registered at the state land registry. Check your state's rules.</li>
</ul>

<h2>Step by step: get it signed online</h2>
<ol>
<li><strong>Finalise the wording</strong> — make sure everything in the checklist above is filled in and both sides have read it.</li>
<li><strong>Save it as a PDF.</strong></li>
<li><strong>Send it for signing.</strong> Go to <a href="/app">inklinesign.com/app</a>, upload the PDF, and add the other party (landlord or tenant) by name, and email if you have it. Add a witness as an extra signer if you want one on the document.</li>
<li><strong>They sign from their phone.</strong> The signer opens the link, taps the signature line on the page, and draws their signature. No app, no account.</li>
<li><strong>Everyone gets the signed copy</strong> back automatically, with the signing details recorded.</li>
<li><strong>Stamp it.</strong> Take the signed agreement for stamping (stamp duty), and register it if the lease length requires it.</li>
</ol>

<h2>Why keep a proper record</h2>
<p>Tenancy disputes happen — over rent, deposits, repairs, or notice. The agreement is only as useful as your proof that it was agreed. A signed PDF with a record of who signed and when is far stronger than a loose scan. That record is exactly what a signing tool keeps for you.</p>

<p style="font-size:14px;color:#6b7768"><em>This is general information, not legal advice. Tenancy rules and stamp-duty rates vary by state — confirm the specifics for your state, or ask a lawyer for a high-value lease.</em></p>
`,
    related: ["is-electronic-signature-legal-in-nigeria", "how-to-sign-a-pdf-online-free"],
  },

  // ------------------------------------------------------------------ 6
  {
    slug: "best-docusign-alternatives-nigeria",
    title: "The Best DocuSign Alternatives in Nigeria (2026)",
    description:
      "DocuSign is powerful but priced for big teams in dollars. Here are the best e-signature alternatives for Nigerian businesses and individuals in 2026 — and how to choose.",
    keyword: "docusign alternatives nigeria",
    date: "2026-11-17",
    readingMins: 6,
    excerpt:
      "DocuSign is powerful, but priced in dollars for big teams. Here are the best e-signature options for Nigerian businesses and individuals in 2026 — and how to pick.",
    bodyHtml: `
<p>DocuSign more or less invented mainstream e-signing, and it's a solid product. But for a lot of Nigerian businesses and individuals it's overkill: it's priced per user in US dollars, built for large teams and complex workflows, and it asks your signers to go through an account-style flow. If you just need to get a contract signed quickly and cheaply, there are better fits.</p>
<p>Here's an honest look at the main options, who each suits, and how to choose.</p>

<h2>The main options</h2>
<h3>DocuSign</h3>
<p>The enterprise standard. Deep features, integrations, and workflow controls. Best if you're a larger organisation that needs advanced routing, compliance tooling, and lots of integrations, and you're comfortable paying in USD per user. For a small business or a one-off agreement, it's more than you need.</p>

<h3>Flowmono</h3>
<p>A Nigerian platform that combines e-signatures with no-code workflow automation. A good fit if your main problem is automating multi-step internal processes (approvals, document routing) rather than simply getting something signed. If you want workflow automation as well as signatures, it's worth a look.</p>

<h3>Zoho Sign / Signeasy</h3>
<p>Established global tools with free or low-cost tiers and mobile apps. Reasonable middle-ground choices if you already live in a particular software ecosystem (for example, Zoho) or want a traditional app-based signing experience.</p>

<h3>Inkline</h3>
<p>Built for exactly the "just get it signed" case, with a Nigerian audience in mind:</p>
<ul>
<li><strong>Pays in naira</strong>, not dollars per user.</li>
<li><strong>No app and no account for the signer</strong> — they open a link, tap where to sign, draw their signature, done in about 20 seconds.</li>
<li><strong>Works on Telegram and the web</strong>, so you can send a document in the channel people already use.</li>
<li><strong>Clean signed file</strong> — the finished PDF is your original with just the signature added where it belongs, plus a record of who signed and when.</li>
<li><strong>Free for 7 days</strong>, no card needed.</li>
</ul>
<p>It's the lightest, fastest option if your goal is signatures rather than a whole document-automation suite.</p>

<h2>How to choose</h2>
<ul>
<li><strong>Large team, complex approvals, USD budget</strong> → DocuSign.</li>
<li><strong>Want workflow automation alongside signing</strong> → Flowmono.</li>
<li><strong>Already in a specific software ecosystem</strong> → Zoho Sign or your suite's built-in tool.</li>
<li><strong>Just need documents signed, fast, in naira, without making signers install anything</strong> → <a href="/app">Inkline</a>.</li>
</ul>

<h2>The one thing that matters either way</h2>
<p>Whatever you pick, make sure it keeps a record of who signed and when, and leaves the document intact. That's what makes an electronic signature hold up — see <a href="/blog/is-electronic-signature-legal-in-nigeria">Is an electronic signature legal in Nigeria?</a> for why the audit trail matters more than the signature image itself.</p>

<p>Want to try the fast route? <a href="/app">Send your first document with Inkline →</a> — free for 7 days, no account for your signers.</p>
`,
    related: ["is-electronic-signature-legal-in-nigeria", "how-to-sign-a-pdf-online-free"],
  },

  // ------------------------------------------------------------------ 7
  {
    slug: "how-to-sign-a-pdf-on-your-phone",
    title: "How to Sign a PDF on Your Phone (iPhone & Android), Free",
    description:
      "Sign a PDF on your phone in under a minute — no printer, no scanner. Step-by-step for iPhone and Android, plus the easy way to get someone else to sign.",
    keyword: "how to sign a pdf on your phone",
    date: "2026-11-18",
    readingMins: 6,
    excerpt:
      "No printer, no scanner. Here's how to sign a PDF on iPhone and Android in under a minute — and the easier way when you need someone else to sign.",
    bodyHtml: `
<p>You don't need a printer, a scanner, or a laptop to sign a PDF. Your phone can do it in under a minute — and if you need <em>someone else</em> to sign, there's an even simpler way that works on any phone with no app at all. Here's all of it.</p>

<h2>Sign a PDF on iPhone or iPad</h2>
<p>iPhones have signing built in through the <strong>Markup</strong> tool — no app to download.</p>
<ol>
<li>Open the PDF (from Files, Mail, or Messages) and tap it to preview.</li>
<li>Tap the <strong>Markup</strong> icon — the pen tip in a circle.</li>
<li>Tap the <strong>+</strong> button, then <strong>Signature</strong>.</li>
<li>Draw your signature with your finger (or pick one you saved before), then tap Done.</li>
<li>Drag the signature to the right spot, resize it with the handles, and tap Done to save.</li>
</ol>
<p>If the document came as an email attachment, you can mark it up and sign right inside Mail, then send it back. Your signature is saved for next time, so it's a few taps after the first go.</p>

<h2>Sign a PDF on Android</h2>
<p>Android doesn't have one universal signing tool built in, so the reliable free route is the <strong>Adobe Acrobat Reader</strong> app (free from the Play Store):</p>
<ol>
<li>Open the PDF in Acrobat Reader.</li>
<li>Tap the <strong>Fill &amp; Sign</strong> tool (the fountain-pen icon).</li>
<li>Tap <strong>Create Signature</strong>, draw it with your finger, and save.</li>
<li>Tap where it should go on the page, then resize and position it.</li>
<li>Save or share the signed PDF.</li>
</ol>
<p>Some phones have their own option too — Samsung devices can annotate and sign PDFs with the S Pen, and Google Drive handles light annotation — but Adobe's Fill &amp; Sign is the most dependable free method across Android phones.</p>

<h2>The catch with phone signing</h2>
<p>All of the above do the same thing: they let <strong>you</strong> sign <strong>your own copy</strong> of a document. That's perfect when you just need to add your signature and send it back. But two common situations they don't solve:</p>
<ul>
<li><strong>Getting someone else to sign.</strong> You can't make a client, tenant, or colleague mark up a PDF on their phone — and talking them through Markup or installing Adobe is a hassle.</li>
<li><strong>Proving who signed, and when.</strong> A signature image on a PDF has no record behind it. If it's ever questioned, you have nothing showing who signed or that the file wasn't changed afterward.</li>
</ul>

<h2>The easier way: send a link, they sign on their phone</h2>
<p>When you need another person to sign — or you just want it done without installing anything — a signing tool is quicker than any of the above. With <a href="/app">Inkline</a>:</p>
<ol>
<li>Upload the PDF and add who needs to sign.</li>
<li>They get a link (by email, or one you share on WhatsApp or anywhere).</li>
<li>They open it, tap exactly where their signature goes, draw it with a finger, and that's it — <strong>no app, no account</strong>.</li>
<li>Everyone gets the signed copy back, with a record of who signed and when.</li>
</ol>
<p>On a phone the whole thing takes about 20 seconds for the signer, and you can see who's signed and nudge anyone who hasn't. It's the difference between signing a document yourself and actually <em>getting a document signed</em>.</p>

<h2>Is signing on your phone legally valid?</h2>
<p>Yes, for most documents. Electronic signatures are legally recognised in Nigeria and most countries — what matters is a record of who signed and when, which is exactly what a proper signing tool keeps. We cover the Nigerian rules here: <a href="/blog/is-electronic-signature-legal-in-nigeria">Is an electronic signature legal in Nigeria?</a></p>

<p>Need to get something signed right now? <a href="/app">Send it with Inkline →</a> — free for 7 days, no account for your signer.</p>
`,
    related: ["how-to-sign-a-pdf-online-free", "what-is-an-electronic-signature", "is-electronic-signature-legal-in-nigeria"],
  },
];

export function allPosts(): Post[] {
  return [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export { AUTHOR };
