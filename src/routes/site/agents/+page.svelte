<main class="max-w-[1400px] mx-auto px-[5vw] pt-[88px] pb-12">
  <div aria-label="Breadcrumb" role="navigation">
    <ol class="flex items-center gap-2 text-xs" style="color:var(--text-s)">
      <li><a href="index.html" class="hover:underline">Home</a></li><li aria-hidden="true">/</li><li aria-current="page" style="color:var(--text-p)">Agents</li>
    </ol>
  </div>
  <div class="mt-2 mb-5">
    <h1 class="font-display font-light leading-tight text-[clamp(28px,4vw,40px)]">Find a Trusted Property Agent</h1>
    <p class="text-[13px] mt-1" style="color:var(--text-s)">Every agent and agency on Blupodd is verified. Search by name, state or specialty.</p>
  </div>

  <div class="bar flex flex-wrap md:flex-nowrap gap-2" role="search">
    <label class="ctl gap-2 basis-full md:basis-auto md:flex-1">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="shrink-0" style="color:var(--text-s)"><circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.5"></circle><path d="M11 11l3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg>
      <input type="search" id="q" name="search_term" placeholder="Search agent or agency name, area, keywords..." aria-label="Search agents">
    </label>
    <select class="ctl basis-[48%] grow md:grow-0 md:basis-[200px]" id="state" name="state_id" aria-label="State"><option value="">All States</option><option>Abia</option><option>Anambra</option><option>Ashanti</option><option>Bayelsa</option><option>Enugu</option><option>FCT</option><option>Greater Accra</option><option>Lagos</option><option>Rivers</option></select>
    <select class="ctl basis-[48%] grow md:grow-0 md:basis-[230px]" id="spec" name="specialities" aria-label="Specialty"><option value="">All specialties</option><option value="luxury">Luxury Homes</option><option value="rentals">Residential Rentals</option><option value="commercial">Commercial Properties</option><option value="land">Land</option><option value="intl">International Properties</option><option value="pm">Property Management</option></select>
    <button class="btn-primary basis-full grow md:grow-0 md:basis-auto" id="go" type="button">Search</button>
  </div>
  <div id="chips" class="flex flex-wrap items-center gap-2 mt-3 empty:hidden"></div>
  <div class="py-4">
    <p id="count" class="text-sm" style="color:var(--text-s)" aria-live="polite"><strong style="color:var(--text-p);font-weight:500">30</strong> agents · showing 1–9</p>
  </div>

  <div class="agent-grid" id="grid">
    <article class="agent-card">
  <div class="ac-band band-5"><span class="ac-feat">Featured</span><div class="ac-avatar ac-gold-ring" style="background:#8A6A10" aria-hidden="true">GR</div></div>
  <div class="ac-body">
    <div class="ac-name-row"><h2 class="ac-name"><a href="agent_profile.html?agency=goldkey-realty">Goldkey Realty</a></h2><span class="ac-ver"><span class="ac-ver-dot"></span>Verified</span></div>
    <div class="ac-agency">Agency · 9 yrs on Blupodd</div>
    <div class="ac-loc"><span class="ac-loc-dot"></span>Victoria Island, Lagos</div>
    <div class="ac-specs"><span class="ac-spec">Luxury Homes</span><span class="ac-spec">International Properties</span></div>
    <div class="ac-stats"><div class="ac-stat"><div class="ac-stat-n">54</div><div class="ac-stat-l">Listings</div></div><div class="ac-stat"><div class="ac-stat-n">298</div><div class="ac-stat-l">Deals</div></div><div class="ac-stat"><div class="ac-stat-n">5.0</div><div class="ac-stat-l">Rating</div></div></div>
    <div class="ac-rating"><div class="stars" aria-hidden="true"><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div></div><span class="ac-rat-c">312 reviews</span></div>
    <div class="ac-actions"><a class="btn-profile" href="listings.html?agency=goldkey-realty">View listings <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></a><a class="btn-contact-a" href="agent_profile.html?agency=goldkey-realty#contact" aria-label="Contact Goldkey Realty">Contact</a></div>
  </div>
</article><article class="agent-card">
  <div class="ac-band band-1"><span class="ac-feat">Featured</span><div class="ac-avatar ac-gold-ring" style="background:#1F3F6A" aria-hidden="true">BI</div></div>
  <div class="ac-body">
    <div class="ac-name-row"><h2 class="ac-name"><a href="agent_profile.html?agency=banana-island-select">Banana Island Select</a></h2><span class="ac-ver"><span class="ac-ver-dot"></span>Verified</span></div>
    <div class="ac-agency">Agency · 8 yrs on Blupodd</div>
    <div class="ac-loc"><span class="ac-loc-dot"></span>Banana Island, Lagos</div>
    <div class="ac-specs"><span class="ac-spec">Luxury Homes</span><span class="ac-spec">International Properties</span></div>
    <div class="ac-stats"><div class="ac-stat"><div class="ac-stat-n">31</div><div class="ac-stat-l">Listings</div></div><div class="ac-stat"><div class="ac-stat-n">92</div><div class="ac-stat-l">Deals</div></div><div class="ac-stat"><div class="ac-stat-n">5.0</div><div class="ac-stat-l">Rating</div></div></div>
    <div class="ac-rating"><div class="stars" aria-hidden="true"><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div></div><span class="ac-rat-c">88 reviews</span></div>
    <div class="ac-actions"><a class="btn-profile" href="listings.html?agency=banana-island-select">View listings <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></a><a class="btn-contact-a" href="agent_profile.html?agency=banana-island-select#contact" aria-label="Contact Banana Island Select">Contact</a></div>
  </div></article><article class="agent-card">
  <div class="ac-band band-1"><span class="ac-feat">Featured</span><div class="ac-avatar ac-gold-ring" style="background:#1F3F6A" aria-hidden="true">PP</div></div>
  <div class="ac-body">
    <div class="ac-name-row"><h2 class="ac-name"><a href="agent_profile.html?agency=premier-properties-ph">Premier Properties PH</a></h2><span class="ac-ver"><span class="ac-ver-dot"></span>Verified</span></div>
    <div class="ac-agency">Agency · 6 yrs on Blupodd</div>
    <div class="ac-loc"><span class="ac-loc-dot"></span>GRA Phase 2, Port Harcourt, Rivers</div>
    <div class="ac-specs"><span class="ac-spec">Luxury Homes</span><span class="ac-spec">Residential Rentals</span><span class="ac-spec">Commercial Properties</span></div>
    <div class="ac-stats"><div class="ac-stat"><div class="ac-stat-n">42</div><div class="ac-stat-l">Listings</div></div><div class="ac-stat"><div class="ac-stat-n">187</div><div class="ac-stat-l">Deals</div></div><div class="ac-stat"><div class="ac-stat-n">4.9</div><div class="ac-stat-l">Rating</div></div></div>
    <div class="ac-rating"><div class="stars" aria-hidden="true"><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div></div><span class="ac-rat-c">214 reviews</span></div>
    <div class="ac-actions"><a class="btn-profile" href="listings.html?agency=premier-properties-ph">View listings <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></a><a class="btn-contact-a" href="agent_profile.html?agency=premier-properties-ph#contact" aria-label="Contact Premier Properties PH">Contact</a></div>
  </div></article><article class="agent-card">
  <div class="ac-band band-2"><span class="ac-feat">Featured</span><div class="ac-avatar ac-gold-ring" style="background:#C06035" aria-hidden="true">IC</div></div>
  <div class="ac-body">
    <div class="ac-name-row"><h2 class="ac-name"><a href="agent_profile.html?agency=ikoyi-crest-properties">Ikoyi Crest Properties</a></h2><span class="ac-ver"><span class="ac-ver-dot"></span>Verified</span></div>
    <div class="ac-agency">Agency · 7 yrs on Blupodd</div>
    <div class="ac-loc"><span class="ac-loc-dot"></span>Ikoyi, Lagos</div>
    <div class="ac-specs"><span class="ac-spec">Luxury Homes</span><span class="ac-spec">Property Management</span><span class="ac-spec">International Properties</span></div>
    <div class="ac-stats"><div class="ac-stat"><div class="ac-stat-n">38</div><div class="ac-stat-l">Listings</div></div><div class="ac-stat"><div class="ac-stat-n">164</div><div class="ac-stat-l">Deals</div></div><div class="ac-stat"><div class="ac-stat-n">4.9</div><div class="ac-stat-l">Rating</div></div></div>
    <div class="ac-rating"><div class="stars" aria-hidden="true"><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div></div><span class="ac-rat-c">142 reviews</span></div>
    <div class="ac-actions"><a class="btn-profile" href="listings.html?agency=ikoyi-crest-properties">View listings <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></a><a class="btn-contact-a" href="agent_profile.html?agency=ikoyi-crest-properties#contact" aria-label="Contact Ikoyi Crest Properties">Contact</a></div>
  </div></article><article class="agent-card">
  <div class="ac-band band-3"><span class="ac-feat">Featured</span><div class="ac-avatar ac-gold-ring" style="background:#4A7848" aria-hidden="true">FL</div></div>
  <div class="ac-body">
    <div class="ac-name-row"><h2 class="ac-name"><a href="agent_profile.html?agency=fct-luxury-estates">FCT Luxury Estates</a></h2><span class="ac-ver"><span class="ac-ver-dot"></span>Verified</span></div>
    <div class="ac-agency">Agency · 7 yrs on Blupodd</div>
    <div class="ac-loc"><span class="ac-loc-dot"></span>Maitama, Abuja FCT</div>
    <div class="ac-specs"><span class="ac-spec">Luxury Homes</span><span class="ac-spec">Residential Rentals</span><span class="ac-spec">Property Management</span></div>
    <div class="ac-stats"><div class="ac-stat"><div class="ac-stat-n">36</div><div class="ac-stat-l">Listings</div></div><div class="ac-stat"><div class="ac-stat-n">210</div><div class="ac-stat-l">Deals</div></div><div class="ac-stat"><div class="ac-stat-n">4.8</div><div class="ac-stat-l">Rating</div></div></div>
    <div class="ac-rating"><div class="stars" aria-hidden="true"><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div></div><span class="ac-rat-c">176 reviews</span></div>
    <div class="ac-actions"><a class="btn-profile" href="listings.html?agency=fct-luxury-estates">View listings <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></a><a class="btn-contact-a" href="agent_profile.html?agency=fct-luxury-estates#contact" aria-label="Contact FCT Luxury Estates">Contact</a></div>
  </div></article><article class="agent-card">
  <div class="ac-band band-4"><span class="ac-feat">Featured</span><div class="ac-avatar ac-gold-ring" style="background:#1A6ADE" aria-hidden="true">AP</div></div>
  <div class="ac-body">
    <div class="ac-name-row"><h2 class="ac-name"><a href="agent_profile.html?agency=accra-prime-estates">Accra Prime Estates</a></h2><span class="ac-ver"><span class="ac-ver-dot"></span>Verified</span></div>
    <div class="ac-agency">Agency · 5 yrs on Blupodd</div>
    <div class="ac-loc"><span class="ac-loc-dot"></span>East Legon, Accra, Greater Accra</div>
    <div class="ac-specs"><span class="ac-spec">Luxury Homes</span><span class="ac-spec">International Properties</span><span class="ac-spec">Land</span></div>
    <div class="ac-stats"><div class="ac-stat"><div class="ac-stat-n">29</div><div class="ac-stat-l">Listings</div></div><div class="ac-stat"><div class="ac-stat-n">88</div><div class="ac-stat-l">Deals</div></div><div class="ac-stat"><div class="ac-stat-n">4.8</div><div class="ac-stat-l">Rating</div></div></div>
    <div class="ac-rating"><div class="stars" aria-hidden="true"><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div></div><span class="ac-rat-c">67 reviews</span></div>
    <div class="ac-actions"><a class="btn-profile" href="listings.html?agency=accra-prime-estates">View listings <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></a><a class="btn-contact-a" href="agent_profile.html?agency=accra-prime-estates#contact" aria-label="Contact Accra Prime Estates">Contact</a></div>
  </div></article><article class="agent-card">
  <div class="ac-band band-6"><div class="ac-avatar " style="background:#0E2444" aria-hidden="true">AS</div></div>
  <div class="ac-body">
    <div class="ac-name-row"><h2 class="ac-name"><a href="agent_profile.html?agency=asokoro-signature">Asokoro Signature Homes</a></h2><span class="ac-ver"><span class="ac-ver-dot"></span>Verified</span></div>
    <div class="ac-agency">Agency · 6 yrs on Blupodd</div>
    <div class="ac-loc"><span class="ac-loc-dot"></span>Asokoro, Abuja FCT</div>
    <div class="ac-specs"><span class="ac-spec">Luxury Homes</span><span class="ac-spec">International Properties</span></div>
    <div class="ac-stats"><div class="ac-stat"><div class="ac-stat-n">22</div><div class="ac-stat-l">Listings</div></div><div class="ac-stat"><div class="ac-stat-n">77</div><div class="ac-stat-l">Deals</div></div><div class="ac-stat"><div class="ac-stat-n">4.9</div><div class="ac-stat-l">Rating</div></div></div>
    <div class="ac-rating"><div class="stars" aria-hidden="true"><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div></div><span class="ac-rat-c">58 reviews</span></div>
    <div class="ac-actions"><a class="btn-profile" href="listings.html?agency=asokoro-signature">View listings <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></a><a class="btn-contact-a" href="agent_profile.html?agency=asokoro-signature#contact" aria-label="Contact Asokoro Signature Homes">Contact</a></div>
  </div></article><article class="agent-card">
  <div class="ac-band band-2"><div class="ac-avatar " style="background:#C06035" aria-hidden="true">NP</div></div>
  <div class="ac-body">
    <div class="ac-name-row"><h2 class="ac-name"><a href="agent_profile.html?agency=nwosu-property-mgmt">Nwosu Property Management</a></h2><span class="ac-ver"><span class="ac-ver-dot"></span>Verified</span></div>
    <div class="ac-agency">Independent Agent · 6 yrs on Blupodd</div>
    <div class="ac-loc"><span class="ac-loc-dot"></span>Maitama, Abuja FCT</div>
    <div class="ac-specs"><span class="ac-spec">Property Management</span><span class="ac-spec">Residential Rentals</span></div>
    <div class="ac-stats"><div class="ac-stat"><div class="ac-stat-n">25</div><div class="ac-stat-l">Listings</div></div><div class="ac-stat"><div class="ac-stat-n">—</div><div class="ac-stat-l">Managed</div></div><div class="ac-stat"><div class="ac-stat-n">4.8</div><div class="ac-stat-l">Rating</div></div></div>
    <div class="ac-rating"><div class="stars" aria-hidden="true"><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div></div><span class="ac-rat-c">63 reviews</span></div>
    <div class="ac-actions"><a class="btn-profile" href="listings.html?agency=nwosu-property-mgmt">View listings <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></a><a class="btn-contact-a" href="agent_profile.html?agency=nwosu-property-mgmt#contact" aria-label="Contact Nwosu Property Management">Contact</a></div>
  </div></article><article class="agent-card">
  <div class="ac-band band-3"><div class="ac-avatar " style="background:#4A7848" aria-hidden="true">CE</div></div>
  <div class="ac-body">
    <div class="ac-name-row"><h2 class="ac-name"><a href="agent_profile.html?agency=capital-estates-abuja">Capital Estates Abuja</a></h2><span class="ac-ver"><span class="ac-ver-dot"></span>Verified</span></div>
    <div class="ac-agency">Agency · 6 yrs on Blupodd</div>
    <div class="ac-loc"><span class="ac-loc-dot"></span>Wuse 2, Abuja FCT</div>
    <div class="ac-specs"><span class="ac-spec">Commercial Properties</span><span class="ac-spec">Residential Rentals</span><span class="ac-spec">Property Management</span></div>
    <div class="ac-stats"><div class="ac-stat"><div class="ac-stat-n">33</div><div class="ac-stat-l">Listings</div></div><div class="ac-stat"><div class="ac-stat-n">142</div><div class="ac-stat-l">Deals</div></div><div class="ac-stat"><div class="ac-stat-n">4.7</div><div class="ac-stat-l">Rating</div></div></div>
    <div class="ac-rating"><div class="stars" aria-hidden="true"><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div><div class="s-f"></div></div><span class="ac-rat-c">109 reviews</span></div>
    <div class="ac-actions"><a class="btn-profile" href="listings.html?agency=capital-estates-abuja">View listings <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></a><a class="btn-contact-a" href="agent_profile.html?agency=capital-estates-abuja#contact" aria-label="Contact Capital Estates Abuja">Contact</a></div>
  </div></article>
  </div>

  <div class="pagination" id="pager" role="navigation" aria-label="Pagination">
    <button class="page-btn nav-arrow" data-p="0" aria-label="Previous page" disabled=""><svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M9 2L4 7l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>Prev</button><button class="page-btn active" data-p="1" aria-label="Page 1" aria-current="page">1</button><button class="page-btn" data-p="2" aria-label="Page 2">2</button><span class="page-ellipsis">…</span><button class="page-btn" data-p="4" aria-label="Page 4">4</button><button class="page-btn nav-arrow" data-p="2" aria-label="Next page">Next<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M5 2l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>
  </div>
</main>

<!-- Connect CTA (full width) -->
<section class="connect-cta" aria-labelledby="cc-t">
  <h2 id="cc-t">Not sure which agent fits? We’ll connect you.</h2>
  <p>Tell us what you’re looking for and a verified agent in your area will reach out, usually within a day.</p>
  <a class="btn-primary" href="/site/contacts">Connect me with an agent</a>
</section>

<!-- Join CTA (from sample image) -->
<section class="join-cta" aria-labelledby="jc-t">
  <div class="jc-inner">
    <p class="jc-eyebrow">Are you an agent?</p>
    <h2 class="jc-title" id="jc-t">Join 384 verified agents on Blupodd</h2>
    <p class="jc-sub">List properties, reach serious buyers and renters, and grow your business with our weekly Boost feature — starting today.</p>
    <div class="jc-actions"><a href="/site/sign-up/?type=agency" class="jc-btn">Create agent account</a></div>
  </div>
</section>

<style>
/* ── Tokens (same as listings-reformed.html) ── */
:root{
  --navy-deep:#060E1C;--navy-dark:#0A2463;--navy-mid:#0E2444;--navy-strong:#1F3F6A;
  --navy-accent:#4A70A0;--blue-bright:#4A90E2;--blue-link:#1A6ADE;
  --chalk:#FEFCF8;--chalk-2:#F7F3EC;--chalk-3:#EDE7DC;--chalk-muted:#8C8070;
  --ember:#C06035;--ember-light:#F5D5C5;--ember-deep:#5C2416;
  --gold:#D4AE3A;--sage:#4A7848;--sage-light:#EFF3EE;
  --bg:var(--chalk);--bg-2:var(--chalk-2);--bg-3:var(--chalk-3);
  --surface:#fff;--text-p:var(--navy-dark);--text-s:var(--chalk-muted);
  --border:var(--chalk-3);--card-bg:#fff;--input-bg:#fff;--input-border:var(--chalk-3);--input-text:var(--navy-dark);
  --nav-bg:var(--navy-dark);--footer-bg:var(--navy-dark);--shadow:rgba(10,36,99,.08);--shadow-h:rgba(10,36,99,.15);
  --tag-rent-bg:#E8EDF5;--tag-rent-text:var(--navy-strong);
  --tag-sale-bg:var(--ember-light);--tag-sale-text:var(--ember-deep);
  --sel:var(--navy-dark);--tip-bg:var(--navy-dark);--tip-fg:#fff;
}
:global([data-theme="dark"]){
  --bg:#0B111E;--bg-2:#111826;--bg-3:#1A2438;--surface:#131C2E;
  --text-p:#E8EDF5;--text-s:#6A7FA0;--border:rgba(255,255,255,.08);
  --card-bg:#131C2E;--input-bg:#1A2438;--input-border:rgba(255,255,255,.1);--input-text:#E8EDF5;
  --nav-bg:#080F1C;--footer-bg:#080F1C;--shadow:rgba(0,0,0,.3);--shadow-h:rgba(0,0,0,.5);
  --tag-rent-bg:rgba(74,112,160,.18);--tag-rent-text:#8DAACC;
  --tag-sale-bg:rgba(192,96,53,.18);--tag-sale-text:#EDBA9B;
  --sel:#2E5480;--tip-bg:#E8EDF5;--tip-fg:#0A2463;
}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text-p);overflow-x:hidden;transition:background .3s,color .3s}

/* ── Nav (same as properties.html) ── */
nav{position:fixed;top:0;left:0;right:0;z-index:200;background:var(--nav-bg);display:flex;align-items:center;justify-content:space-between;padding:0 5vw;height:68px;border-bottom:1px solid rgba(255,255,255,.07)}
.nav-logo{display:flex;align-items:center;gap:10px;text-decoration:none;flex-shrink:0}
.nav-wordmark{font-size:18px;font-weight:500;letter-spacing:.18em;color:#fff}
.nav-links{display:flex;align-items:center;gap:28px;list-style:none}
.nav-links a{font-size:13px;color:rgba(255,255,255,.6);text-decoration:none;transition:color .2s;letter-spacing:.04em}
.nav-links a:hover,.nav-links a.active{color:#fff}
.nav-links a.active{border-bottom:2px solid var(--blue-bright);padding-bottom:2px}
.nav-cta{background:var(--ember)!important;color:#fff!important;padding:8px 20px!important;border-radius:40px;font-weight:500!important}
.nav-right{display:flex;align-items:center;gap:12px}
.dm-toggle{width:44px;height:24px;border-radius:12px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.15);cursor:pointer;position:relative;transition:background .3s;flex-shrink:0}
.dm-toggle::after{content:'';position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .3s}
:global([data-theme="dark"]) .dm-toggle{background:rgba(74,144,226,.3);border-color:rgba(74,144,226,.4)}
:global([data-theme="dark"]) .dm-toggle::after{transform:translateX(20px);background:var(--blue-bright)}
.hamburger{display:none;flex-direction:column;justify-content:center;gap:5px;width:36px;height:36px;padding:6px;cursor:pointer;background:none;border:none}
.hamburger span{display:block;height:1.5px;background:rgba(255,255,255,.75);border-radius:2px;transition:all .25s}
.hamburger.open span:nth-child(1){transform:translateY(6.5px) rotate(45deg)}
.hamburger.open span:nth-child(2){opacity:0}
.hamburger.open span:nth-child(3){transform:translateY(-6.5px) rotate(-45deg)}
.mobile-nav{display:none;position:fixed;top:68px;left:0;right:0;z-index:199;background:var(--nav-bg);border-top:1px solid rgba(255,255,255,.07);padding:16px 5vw 20px}
.mobile-nav.open{display:block}
.mobile-nav ul{list-style:none}
.mobile-nav ul a{display:block;font-size:14px;color:rgba(255,255,255,.7);text-decoration:none;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.06)}
.mobile-nav ul a.active{color:var(--blue-bright)}
.mobile-nav ul li:last-child a{border:0;color:#fff;background:var(--ember);padding:10px 20px;border-radius:40px;text-align:center;font-weight:500;margin-top:8px}
@media(max-width:900px){.nav-links{display:none}.hamburger{display:flex}}


/* ── Search bar & controls ── */
.bar{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:10px;box-shadow:0 4px 24px var(--shadow)}
.ctl{display:flex;align-items:center;height:44px;min-width:0;background:var(--input-bg);border:1px solid var(--input-border);border-radius:10px;padding:0 14px;font:13px 'DM Sans',sans-serif;color:var(--input-text);outline:none;cursor:pointer;transition:border-color .2s}
.ctl:focus,.ctl:focus-within,.dd[open]>summary{border-color:var(--blue-link)}
.ctl input{flex:1;min-width:0;background:none;border:0;outline:0;font:inherit;color:inherit;cursor:text}
.ctl input::placeholder{color:var(--text-s)}
select.ctl{display:block;appearance:none;padding-right:30px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' fill='none' stroke='%238C8070' stroke-width='1.5'%3E%3Cpath d='m1 1 4 4 4-4'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center}
select.ctl option{background:var(--input-bg);color:var(--input-text)}
.btn-primary{height:44px;padding:0 24px;border:0;border-radius:10px;background:var(--ember);color:#fff;font:500 13px 'DM Sans',sans-serif;cursor:pointer;white-space:nowrap;transition:background .2s}
.btn-primary:hover{background:var(--ember-deep)}
.btn-ghost{height:44px;padding:0 16px;border:1px solid var(--input-border);border-radius:10px;background:none;color:var(--text-p);font:500 13px 'DM Sans',sans-serif;cursor:pointer;white-space:nowrap}
.btn-ghost:hover{border-color:var(--blue-link)}
:focus-visible{outline:2px solid var(--blue-link);outline-offset:2px}
.dd{position:relative}
.dd>summary{list-style:none;justify-content:space-between;gap:8px;white-space:nowrap;overflow:hidden}
.dd>summary::-webkit-details-marker{display:none}
.dd-p{position:absolute;z-index:30;top:50px;left:0;width:min(340px,86vw);background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:12px 18px 14px;box-shadow:0 16px 48px var(--shadow-h)}
.badge{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;margin-left:8px;padding:0 5px;border-radius:9px;background:var(--ember);color:#fff;font-size:11px}
.badge:empty{display:none}

/* ── Chips, results ── */
.chip{display:inline-flex;align-items:center;gap:6px;font-size:12px;padding:5px 6px 5px 12px;border-radius:20px;border:1px solid var(--border);background:var(--surface)}
.chip button{width:18px;height:18px;border-radius:50%;line-height:1;color:var(--text-s);cursor:pointer}
.chip button:hover{background:var(--bg-3);color:var(--text-p)}
.link{font-size:12px;color:var(--ember);text-decoration:underline;cursor:pointer}
.empty{grid-column:1/-1;text-align:center;padding:64px 16px;color:var(--text-s);font-size:14px}


/* ── Agent card (from agents.html) ── */
/* AGENT CARD */
.agent-card{background:var(--card-bg);border:1px solid var(--border);border-radius:18px;overflow:hidden;text-decoration:none;display:flex;flex-direction:column;cursor:pointer;transition:transform .25s,box-shadow .25s,border-color .2s}
.agent-card:hover{transform:translateY(-5px);box-shadow:0 20px 52px var(--shadow-h);border-color:var(--blue-bright)}
/* card color band */
.ac-band{height:68px;position:relative;flex-shrink:0}
.band-1{background:linear-gradient(135deg,#0A2463 0%,#1F3F6A 60%,#4A70A0 100%)}
.band-2{background:linear-gradient(135deg,#5C2416 0%,#C06035 60%,#EDBA9B 100%)}
.band-3{background:linear-gradient(135deg,#1A3020 0%,#4A7848 60%,#A8C4A2 100%)}
.band-4{background:linear-gradient(135deg,#412402 0%,#8A6A10 60%,#D4AE3A 100%)}
.band-5{background:linear-gradient(135deg,#0E2444 0%,#0A2463 60%,#1A6ADE 100%)}
.band-6{background:linear-gradient(135deg,#060E1C 0%,#0A2463 100%)}
.ac-avatar{width:64px;height:64px;border-radius:50%;border:3px solid var(--card-bg);position:absolute;bottom:-22px;left:20px;display:flex;align-items:center;justify-content:center;font-family:'DM Sans',sans-serif;font-size:20px;font-weight:500;color:#fff;flex-shrink:0;transition:border-color .3s}
.ac-gold-ring{box-shadow:0 0 0 2px var(--gold)}
.ac-feat{position:absolute;top:10px;right:12px;background:var(--gold);color:var(--navy-deep);font-size:9px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;padding:3px 9px;border-radius:20px}
.ac-body{padding:30px 20px 20px}
.ac-name-row{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:3px;gap:8px}
.ac-name{font-size:15px;font-weight:500;color:var(--text-p);line-height:1.2}
.ac-ver{display:flex;align-items:center;gap:4px;font-size:10px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:var(--sage);flex-shrink:0;margin-top:2px}
:global([data-theme="dark"]) .ac-ver{color:#7DBF7A}
.ac-ver-dot{width:5px;height:5px;border-radius:50%;background:var(--sage)}
:global([data-theme="dark"]) .ac-ver-dot{background:#7DBF7A}
.ac-agency{font-size:12px;color:var(--text-s);margin-bottom:8px;line-height:1.4}
.ac-loc{font-size:12px;color:var(--navy-accent);display:flex;align-items:center;gap:5px;margin-bottom:12px}
:global([data-theme="dark"]) .ac-loc{color:#8DAACC}
.ac-loc-dot{width:5px;height:5px;border-radius:50%;background:var(--blue-bright);flex-shrink:0}
.ac-specs{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:14px}
.ac-spec{font-size:10px;font-weight:500;letter-spacing:.04em;padding:3px 9px;border-radius:20px;background:var(--bg-2);color:var(--text-s);border:1px solid var(--border);transition:background .3s}
.ac-stats{display:grid;grid-template-columns:1fr 1fr 1fr;padding:12px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);margin-bottom:14px}
.ac-stat{text-align:center;padding:0 6px}
.ac-stat:not(:last-child){border-right:1px solid var(--border)}
.ac-stat-n{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600;color:var(--text-p);line-height:1}
.ac-stat-l{font-size:10px;color:var(--text-s);margin-top:2px}
.ac-rating{display:flex;align-items:center;gap:6px;margin-bottom:14px}
.stars{display:flex;gap:2px}
.s-f{width:11px;height:11px;border-radius:50%;background:var(--gold)}
.s-e{width:11px;height:11px;border-radius:50%;background:var(--bg-3)}
.ac-rat{font-size:13px;font-weight:500;color:var(--text-p)}
.ac-rat-c{font-size:11px;color:var(--text-s)}
.ac-actions{display:flex;gap:8px}
.btn-profile{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;font-family:'DM Sans',sans-serif;font-size:12px;font-weight:500;padding:10px 0;border-radius:40px;background:var(--navy-dark);color:#fff;border:none;cursor:pointer;transition:background .2s}
.btn-profile:hover{background:var(--navy-mid)}
.btn-profile svg{transition:transform .2s}
.btn-profile:hover svg{transform:translateX(3px)}
.btn-contact-a{font-family:'DM Sans',sans-serif;font-size:12px;font-weight:500;padding:10px 14px;border-radius:40px;border:1px solid var(--border);color:var(--text-p);background:none;cursor:pointer;transition:all .2s;white-space:nowrap}
.btn-contact-a:hover{border-color:var(--navy-dark);background:var(--bg-2)}


/* ── Pagination (from properties.html) ── */
.pagination{display:flex;align-items:center;justify-content:center;gap:6px;padding:36px 0 8px;flex-wrap:wrap}
.page-btn{width:36px;height:36px;border-radius:8px;border:1px solid var(--border);background:none;color:var(--text-p);font-family:'DM Sans',sans-serif;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s;flex-shrink:0}
.page-btn:hover{border-color:var(--navy-dark);color:var(--navy-dark)}
:global([data-theme="dark"]) .page-btn:hover{border-color:var(--blue-bright);color:var(--blue-bright)}
.page-btn.active{background:var(--navy-dark);color:#fff;border-color:var(--navy-dark)}
.page-btn.nav-arrow{width:auto;padding:0 14px;gap:5px;font-size:12px}
.page-btn:disabled{opacity:.4;pointer-events:none}
.page-ellipsis{font-size:13px;color:var(--text-s);padding:0 4px}
[role=search]{scroll-margin-top:84px}
@media(max-width:640px){.pagination{gap:4px;padding-top:28px}.page-btn.nav-arrow{padding:0 10px}}
@media(max-width:400px){.page-btn:not(.nav-arrow):not(.active){display:none}.page-ellipsis{display:none}}

/* ── CTA + footer (from agents.html) ── */
/* JOIN CTA */
.join-cta{background:var(--navy-dark);padding:64px 5vw;text-align:center;position:relative;overflow:hidden}
.join-cta::before{content:'';position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:500px;height:500px;border-radius:50%;border:1px solid rgba(255,255,255,.05);pointer-events:none}
.jc-inner{position:relative;z-index:2;max-width:560px;margin:0 auto}
.jc-eyebrow{font-size:10px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--blue-bright);margin-bottom:12px}
.jc-title{font-family:'Cormorant Garamond',serif;font-size:clamp(28px,3.5vw,42px);font-weight:300;color:#fff;margin-bottom:10px;line-height:1.1}
.jc-sub{font-size:14px;color:rgba(255,255,255,.45);font-weight:300;margin-bottom:30px;line-height:1.7}
.jc-btn{display:inline-block;background:var(--ember);color:#fff;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;padding:14px 36px;border-radius:40px;border:none;cursor:pointer;transition:background .2s,transform .15s;text-decoration:none}
.jc-btn:hover{background:var(--ember-deep);transform:scale(1.02)}

/* FOOTER */
footer{background:var(--footer-bg);padding:52px 5vw 28px;border-top:1px solid rgba(255,255,255,.07);transition:background .3s}
.footer-top{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:40px;margin-bottom:44px;max-width:1300px;margin:0 auto 44px}
.footer-brand p{font-size:13px;font-weight:300;line-height:1.75;color:rgba(255,255,255,.4);margin-top:14px;max-width:260px}
.footer-col h4{font-size:10px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.3);margin-bottom:16px}
.footer-col a{display:block;font-size:13px;color:rgba(255,255,255,.5);text-decoration:none;margin-bottom:9px;transition:color .2s}
.footer-col a:hover{color:#fff}
.footer-bottom{border-top:1px solid rgba(255,255,255,.07);padding-top:22px;display:flex;justify-content:space-between;align-items:center;max-width:1300px;margin:0 auto;flex-wrap:wrap;gap:10px}
.footer-copy{font-size:12px;color:rgba(255,255,255,.22)}
.footer-legal{display:flex;gap:18px;flex-wrap:wrap}
.footer-legal a{font-size:12px;color:rgba(255,255,255,.22);text-decoration:none;transition:color .2s}
.footer-legal a:hover{color:rgba(255,255,255,.55)}



.jc-inner{max-width:720px}
.jc-title{font-size:clamp(30px,4.2vw,50px);font-weight:400}
.jc-sub{color:rgba(255,255,255,.55)}
.jc-btn-2{display:inline-block;margin-left:10px;color:#fff;font-size:14px;font-weight:500;padding:13px 30px;border-radius:40px;border:1px solid rgba(255,255,255,.3);text-decoration:none;transition:background .2s}
.jc-btn-2:hover{background:rgba(255,255,255,.1)}
.jc-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.jc-actions a{margin:0}
.connect-cta{background:var(--bg-2);border-block:1px solid var(--border);padding:56px 5vw;text-align:center}
.connect-cta h2{font-family:'Cormorant Garamond',serif;font-weight:400;font-size:clamp(26px,3.4vw,38px);line-height:1.15}
.connect-cta p{font-size:14px;color:var(--text-s);max-width:560px;margin:10px auto 24px;line-height:1.7}
.connect-cta .btn-primary{display:inline-flex;align-items:center;border-radius:40px;padding:0 32px;height:46px;text-decoration:none}
.btn-profile,.btn-contact-a{text-decoration:none;text-align:center}
.agent-card{cursor:default}
.ac-body{display:flex;flex-direction:column;flex:1}.ac-actions{margin-top:auto}
.ac-name a{color:inherit;text-decoration:none}.ac-name a:hover{color:var(--blue-link)}
.agent-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(285px,1fr));gap:20px;align-content:start}
@media(max-width:900px){.footer-top{grid-template-columns:1fr 1fr;gap:28px}}
@media(max-width:540px){.footer-top{grid-template-columns:1fr}.footer-bottom{flex-direction:column;align-items:flex-start}.jc-btn-2{margin:0}.join-cta,.connect-cta{padding-block:48px}}
.join-cta::before{width:min(500px,90vw);height:min(500px,90vw)}

</style>