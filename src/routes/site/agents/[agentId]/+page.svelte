<script lang="ts">
	import { goto } from '$app/navigation';
  import SearchBarFilters, { SEARCH_LIMITS, type SearchFilters } from "$lib/components/shared/SearchBarFilters.svelte";

	let count = $state<number>();

	// Turn the payload into a clean query string (skip defaults)
	function toQuery(f: SearchFilters) {
		const p = new URLSearchParams();
		if (f.q.trim()) p.set('q', f.q.trim());
		if (f.beds) p.set('beds', String(f.beds));
		if (f.toilets) p.set('toilets', String(f.toilets));

		for (const k of ['price', 'size', 'bb'] as const) {
			const [min, max] = f[k];
			if (min > 0) p.set(`${k}Min`, String(min));
			if (max < SEARCH_LIMITS[k]) p.set(`${k}Max`, String(max)); // at the limit = no upper bound
		}

		if (f.purpose) p.set('purpose', f.purpose);
		if (f.type) p.set('type', f.type);
		if (f.agency) p.set('agency', f.agency);
		if (f.vt) p.set('vt', '1');
		if (f.boosted) p.set('boosted', '1');
		f.amen.forEach((a) => p.append('amen', a));
		if (f.country) p.set('country', f.country);
		if (f.state) p.set('state', f.state);
		if (f.city) p.set('city', f.city);

		if (f.km && f.coords) {
			p.set('km', String(f.km));
			p.set('lat', String(f.coords[0]));
			p.set('lng', String(f.coords[1]));
		}
		return p.toString();
	}

	const search = (f: SearchFilters) => goto(`/listings?${toQuery(f)}`);

	// Optional: live "Show N properties" count in the drawer's apply button
	async function updateCount(draft: SearchFilters) {
		// const res = await fetch(`/api/listings/count?${toQuery(draft)}`);
		// count = (await res.json()).count;
    count = 44;
	}
</script>

<header class="ap-hero">
  <i class="ap-ring r1"></i><i class="ap-ring r2"></i>
  <div class="max-w-[1400px] mx-auto px-[5vw] relative z-[1] on-dark">
    <div class="ap-crumb" role="navigation" aria-label="Breadcrumb"><ol class="flex flex-wrap items-center gap-2 text-xs">
      <li><a href="/">Home</a></li><li aria-hidden="true">/</li><li><a href="/site/agents">Agents</a></li><li aria-hidden="true">/</li><li aria-current="page">Premier Properties PH</li></ol></div>
    <div class="ap-head">
      <div class="ap-logo" role="img" aria-label="Premier Properties PH logo"><svg width="64" height="64" viewBox="0 0 64 64" fill="none"><path d="M10 54V30L32 10l22 20v24" stroke="#fff" stroke-opacity=".35" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 54V33l14-12 14 12v21" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><rect x="27" y="40" width="10" height="14" rx="1" fill="#D4AE3A"/></svg></div>
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-2"><h1 class="ap-name">Premier Properties PH</h1><span class="ab ab-ver">✓ Verified</span><span class="ab ab-prem">★ Premium</span></div>
        <p class="ap-sub">Real estate agency · <strong>Licence NIESV/2020/PH-0042</strong> · Member since March 2020</p>
        <p class="ap-loc"><span class="addr-dot"></span>Plot 14, Tombia Street, GRA Phase 2, Port Harcourt, Rivers State</p>
        <div class="flex flex-wrap gap-2" aria-label="Specialties"><span class="ap-chip">Residential Sales</span><span class="ap-chip">Commercial</span><span class="ap-chip">Luxury Homes</span><span class="ap-chip">Rentals</span><span class="ap-chip">Virtual Tours</span><span class="ap-chip">International</span></div>
      </div>
    </div>
    <div class="ap-contact"><p class="ap-contact-t">Talk to our team directly <span>· usually replies within 2 hours</span></p><div class="flex flex-wrap gap-2.5 ap-cbtns"><a class="cbtn cbtn-wa" href="https://wa.me/2348001234567?text=Hi%20Premier%20Properties%20PH%2C%20I%20found%20you%20on%20Blupodd%20and%20I%27d%20like%20to%20ask%20about%20your%20listings." target="_blank" rel="noopener"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>WhatsApp</a><a class="cbtn cbtn-solid" href="tel:+2348001234567"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 4a1 1 0 011-1h2.5a1 1 0 011 .75l.75 3a1 1 0 01-.3.97l-1.2 1.2a10.5 10.5 0 004.27 4.27l1.2-1.2a1 1 0 01.97-.3l3 .75A1 1 0 0117 13.5V16a1 1 0 01-1 1h-1C7.16 17 3 12.84 3 8V5a1 1 0 010-1z"/></svg>Call now</a><a class="cbtn cbtn-line" href="sms:+2348001234567?&body=Hi%20Premier%20Properties%20PH%2C%20I%20found%20you%20on%20Blupodd%20and%20I%27d%20like%20to%20ask%20about%20your%20listings."><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h14a1 1 0 011 1v8a1 1 0 01-1 1H8l-4 3v-3H3a1 1 0 01-1-1V5a1 1 0 011-1z"/></svg>Send SMS</a><a class="cbtn cbtn-line" href="mailto:hello@premierph.com?subject=Enquiry%20from%20Blupodd&body=Hi%20Premier%20Properties%20PH%2C"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><rect x="2" y="4" width="16" height="12" rx="2"/><path d="m2 7 8 5 8-5"/></svg>Email</a></div></div>
  </div>
</header>

<div class="ap-stats"><div class="max-w-[1400px] mx-auto px-[5vw]"><ul>
  <li><b id="statListings">42</b><span>Active listings</span></li><li><b id="statRating">4.9</b><span>Rating</span></li><li><b>187</b><span>Successful sales</span></li><li><b>6 yrs</b><span>On Blupodd</span></li><li><b id="statReviews">214</b><span>Reviews</span></li></ul></div>
</div>

<main class="max-w-[1400px] mx-auto px-[5vw] pt-10 pb-14"><div class="ap-grid">
  <div class="min-w-0 grid gap-6">
    <section class="p-card" aria-labelledby="about-h">
      <div class="p-card-head"><h2 class="p-card-title" id="about-h"><i></i>About Premier Properties PH</h2></div>
      <div class="p-card-body">
        <div class="about-text">
          <p>Premier Properties PH is one of Port Harcourt’s most established real estate agencies, with over a decade of presence in the Rivers State market. The team specialises in luxury residential sales across GRA Phases 1, 2 and 3, alongside commercial and mixed-use property in Trans-Amadi and the city centre.</p>
          <p>With 187 completed sales and a 4.9 average from 214 client reviews, the agency is known for accurate local pricing, quick matching of buyers and tenants to the right property, and transparent paperwork. Virtual tours are offered on most listings, so diaspora buyers and out-of-state investors can view without travelling.</p>
        </div>
        <h3 class="sub-h">Specialties</h3>
        <div class="spec-grid">
          <div class="spec"><b>Residential Sales</b><span>Houses, duplexes and apartments for owner-occupiers.</span></div>
          <div class="spec"><b>Luxury Homes</b><span>Executive homes in GRA and gated estates.</span></div>
          <div class="spec"><b>Commercial</b><span>Offices, shops and warehouses for lease or sale.</span></div>
          <div class="spec"><b>Rentals</b><span>Monthly and yearly lets with full tenancy support.</span></div>
          <div class="spec"><b>Virtual Tours</b><span>Live and recorded video viewings, any time zone.</span></div>
          <div class="spec"><b>International</b><span>Guidance for diaspora and overseas investors.</span></div>
        </div>
        <h3 class="sub-h">Target areas</h3>
        <div class="area-row"><span class="area">GRA Phase 1–3</span><span class="area">Old GRA</span><span class="area">Trans-Amadi</span><span class="area">Rumuola</span><span class="area">Ada George</span><span class="area">Woji</span><span class="area">Peter Odili Road</span><span class="area">Lekki, Lagos</span><span class="area">Maitama, Abuja</span></div>
      </div>
    </section>
    
    <section class="p-card" id="reviews" aria-labelledby="rev-h">
      <div class="p-card-head"><h2 class="p-card-title" id="rev-h"><i></i>Reviews</h2><span class="p-card-meta" id="reviewsMeta">214 verified reviews</span></div>
      <div class="rev-summary"><div><div class="rev-big" id="bigRating">4.9</div></div>
        <div><div class="rev-big-stars" id="bigStars"><div class="rsf"></div><div class="rsf"></div><div class="rsf"></div><div class="rsf"></div><div class="rsf"></div></div><div class="rev-cnt" id="revCnt">Based on 214 reviews</div></div><div class="rev-bars" id="revBars"><div class="rb-row"><span class="rb-lbl">5</span><div class="rb-track"><div class="rb-fill" style="width:91.58878504672897%"></div></div><span class="rb-cnt">196</span></div><div class="rb-row"><span class="rb-lbl">4</span><div class="rb-track"><div class="rb-fill" style="width:6.5420560747663545%"></div></div><span class="rb-cnt">14</span></div><div class="rb-row"><span class="rb-lbl">3</span><div class="rb-track"><div class="rb-fill" style="width:1.4018691588785046%"></div></div><span class="rb-cnt">3</span></div><div class="rb-row"><span class="rb-lbl">2</span><div class="rb-track"><div class="rb-fill" style="width:0.46728971962616817%"></div></div><span class="rb-cnt">1</span></div><div class="rb-row"><span class="rb-lbl">1</span><div class="rb-track"><div class="rb-fill" style="width:0%"></div></div><span class="rb-cnt">0</span></div></div></div>
      <div id="revList"><article class="review-item"><div class="ri-top"><div class="ri-av" style="background:var(--ember)">FA</div>
    <div class="ri-meta"><div class="ri-name">Fatima Abubakar</div><div class="ri-sub">Rented · GRA Phase 2</div><div class="ri-stars" role="img" aria-label="5 out of 5"><div class="ri-sf"></div><div class="ri-sf"></div><div class="ri-sf"></div><div class="ri-sf"></div><div class="ri-sf"></div></div></div><time class="ri-date">March 2026</time></div><p class="ri-text">Professional from start to finish. They replied within hours, arranged a virtual tour while I was in Abuja, and had the paperwork ready the moment I confirmed. My smoothest rental in Nigeria.</p></article><article class="review-item"><div class="ri-top"><div class="ri-av" style="background:var(--sage)">BI</div>
    <div class="ri-meta"><div class="ri-name">Babatunde Ige</div><div class="ri-sub">Purchased · GRA Phase 3</div><div class="ri-stars" role="img" aria-label="5 out of 5"><div class="ri-sf"></div><div class="ri-sf"></div><div class="ri-sf"></div><div class="ri-sf"></div><div class="ri-sf"></div></div></div><time class="ri-date">January 2026</time></div><p class="ri-text">I was buying from the UK and worried about being misled. I was kept informed at every stage, and the property was exactly as described. I have already referred three friends.</p></article><article class="review-item"><div class="ri-top"><div class="ri-av" style="background:var(--navy-strong)">CO</div>
    <div class="ri-meta"><div class="ri-name">Chioma Onwukaike</div><div class="ri-sub">Rented · Trans-Amadi</div><div class="ri-stars" role="img" aria-label="4 out of 5"><div class="ri-sf"></div><div class="ri-sf"></div><div class="ri-sf"></div><div class="ri-sf"></div><div class="ri-se"></div></div></div><time class="ri-date">December 2025</time></div><p class="ri-text">Great communication and very knowledgeable about the area. A slight delay getting the tenancy agreement signed, but overall a very positive experience.</p></article></div>
      <div class="rev-more"><button class="btn-ghost" id="revMore">Show more reviews (4 more)</button></div>
    </section>
  </div>
  <aside class="ap-side" aria-label="Agency details">
    <section class="sb-card"><div class="sbc-head"><h2 class="sbc-title">Agency details</h2></div><div class="sbc-body">
      <div class="adt-row"><span class="adt-lbl">Agency</span><span class="adt-val">Premier Properties PH</span></div>
      <div class="adt-row"><span class="adt-lbl">Licence no.</span><span class="adt-val">NIESV/2020/PH-0042</span></div>
      <div class="adt-row"><span class="adt-lbl">Member since</span><span class="adt-val">March 2020</span></div>
      <div class="adt-row"><span class="adt-lbl">Based in</span><span class="adt-val">Port Harcourt, Rivers</span></div>
      <div class="adt-row"><span class="adt-lbl">Response time</span><span class="adt-val adt-green">Under 2 hours</span></div>
      <div class="adt-row"><span class="adt-lbl">Virtual tours</span><span class="adt-val adt-green">Available</span></div>
      <div class="adt-row"><span class="adt-lbl">Languages</span><span class="adt-val">English, Igbo, Pidgin</span></div></div></section>
    <section class="sb-card"><div class="sbc-head"><h2 class="sbc-title">Office</h2></div><div class="sbc-body">
      <address class="not-italic text-[13px] leading-relaxed py-2" style="color:var(--text-s)">Plot 14, Tombia Street,<br>GRA Phase 2, Port Harcourt,<br>Rivers State, Nigeria</address>
      <p class="text-xs pb-3" style="color:var(--text-s)">Mon–Fri 8:30am–5:30pm · Sat 10am–2pm</p>
      <a class="cbtn cbtn-line w-full" href="https://www.google.com/maps/search/?api=1&query=Tombia+Street+GRA+Phase+2+Port+Harcourt" target="_blank" rel="noopener">Get directions</a></div></section>
  </aside>
</div>
</main>


<section class="connect-cta" aria-labelledby="cc-t">
  <h2 id="cc-t">Have a question about a property? Talk to Premier Properties PH.</h2>
  <p>Message the team on WhatsApp, call, text or email. Tell them what you’re looking for and they’ll reply within a couple of hours.</p>
  <div class="cta-actions"><a class="cbtn cbtn-wa" href="https://wa.me/2348001234567?text=Hi%20Premier%20Properties%20PH%2C%20I%20found%20you%20on%20Blupodd%20and%20I%27d%20like%20to%20ask%20about%20your%20listings." target="_blank" rel="noopener"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>WhatsApp</a><a class="cbtn cbtn-solid" href="tel:+2348001234567"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 4a1 1 0 011-1h2.5a1 1 0 011 .75l.75 3a1 1 0 01-.3.97l-1.2 1.2a10.5 10.5 0 004.27 4.27l1.2-1.2a1 1 0 01.97-.3l3 .75A1 1 0 0117 13.5V16a1 1 0 01-1 1h-1C7.16 17 3 12.84 3 8V5a1 1 0 010-1z"/></svg>Call now</a><a class="cbtn cbtn-line" href="sms:+2348001234567?&body=Hi%20Premier%20Properties%20PH%2C%20I%20found%20you%20on%20Blupodd%20and%20I%27d%20like%20to%20ask%20about%20your%20listings."><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h14a1 1 0 011 1v8a1 1 0 01-1 1H8l-4 3v-3H3a1 1 0 01-1-1V5a1 1 0 011-1z"/></svg>Send SMS</a><a class="cbtn cbtn-line" href="mailto:hello@premierph.com?subject=Enquiry%20from%20Blupodd&body=Hi%20Premier%20Properties%20PH%2C"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><rect x="2" y="4" width="16" height="12" rx="2"/><path d="m2 7 8 5 8-5"/></svg>Email</a></div>
</section>

<main id="listings" class="max-w-[1400px] mx-auto px-[5vw] pt-14 pb-16">
  <div class="mb-5">
    <h2 class="font-display font-light leading-tight text-[clamp(28px,4vw,40px)]">Properties listed by Premier Properties PH</h2>
    <p class="text-[13px] mt-1" style="color:var(--text-s)" id="listingSummary">42 active listings · 22 for sale · 20 for rent</p>
  </div>

   <SearchBarFilters
    onsearch={search}
    resultCount={count}
    onchange={updateCount}
  />

  <div id="chips" class="flex flex-wrap items-center gap-2 mt-3 empty:hidden"></div>

  <div class="flex items-center justify-between gap-3 flex-wrap py-4">
    <p id="count" class="text-sm" style="color:var(--text-s)" aria-live="polite"></p>
    <label class="flex items-center gap-2 text-[13px]" style="color:var(--text-s)">Sort by
      <select class="ctl !h-9 !rounded-lg" id="sort">
        <option value="rec">Recommended</option><option value="new">Newest</option><option value="lo">Price: Low to High</option><option value="hi">Price: High to Low</option>
      </select>
    </label>
  </div>

  <div class="prop-grid" id="grid">
    <div class="pcard"><div class="pcard-img"><div class="prop-scene sky-5"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-sale">For Sale</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span></div>
  <div class="pcard-body"><div class="pcard-price">₦26,000,000</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Peter Odili Road, Port Harcourt</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>660 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">TB</div><span class="agent-name">Listed by Tamuno Benson</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-3"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-sale">For Sale</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span></div>
  <div class="pcard-body"><div class="pcard-price">₦56,000,000</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Wuse 2, Abuja</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>390 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">TB</div><span class="agent-name">Listed by Tamuno Benson</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-3"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-rent">For Rent</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span></div>
  <div class="pcard-body"><div class="pcard-price">₦4,200,000 <span>/ year</span></div>
  <div class="pcard-addr"><div class="addr-dot"></div>Peter Odili Road, Port Harcourt</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>3 beds</div><div class="meta-pill"><div class="mp-dot"></div>3 baths</div><div class="meta-pill"><div class="mp-dot"></div>150 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button><button class="btn-vt">Virtual tour</button></div></div>
  <div class="agent-strip"><div class="agent-av">CO</div><span class="agent-name">Listed by Chukwuemeka Okafor</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-5"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-rent">For Rent</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span></div>
  <div class="pcard-body"><div class="pcard-price">₦350,000 <span>/ month</span></div>
  <div class="pcard-addr"><div class="addr-dot"></div>Trans-Amadi, Port Harcourt</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>2 beds</div><div class="meta-pill"><div class="mp-dot"></div>2 baths</div><div class="meta-pill"><div class="mp-dot"></div>110 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">CO</div><span class="agent-name">Listed by Chukwuemeka Okafor</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-3"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-rent">For Rent</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span></div>
  <div class="pcard-body"><div class="pcard-price">₦500,000 <span>/ month</span></div>
  <div class="pcard-addr"><div class="addr-dot"></div>GRA Phase 2, Port Harcourt</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>6 beds</div><div class="meta-pill"><div class="mp-dot"></div>5 baths</div><div class="meta-pill"><div class="mp-dot"></div>440 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button><button class="btn-vt">Virtual tour</button></div></div>
  <div class="agent-strip"><div class="agent-av">TB</div><span class="agent-name">Listed by Tamuno Benson</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-6"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-sale">For Sale</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span></div>
  <div class="pcard-body"><div class="pcard-price">₦104,000,000</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Maitama, Abuja</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>4 beds</div><div class="meta-pill"><div class="mp-dot"></div>3 baths</div><div class="meta-pill"><div class="mp-dot"></div>290 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">IW</div><span class="agent-name">Listed by Ifeanyi Wokoma</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-5"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-sale">For Sale</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span></div>
  <div class="pcard-body"><div class="pcard-price">₦35,000,000</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Ikeja GRA, Lagos</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>820 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">TB</div><span class="agent-name">Listed by Tamuno Benson</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-1"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-sale">For Sale</span></div>
  <div class="pcard-body"><div class="pcard-price">₦53,000,000</div>
  <div class="pcard-addr"><div class="addr-dot"></div>GRA Phase 2, Port Harcourt</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>830 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">TB</div><span class="agent-name">Listed by Tamuno Benson</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-6"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-rent">For Rent</span></div>
  <div class="pcard-body"><div class="pcard-price">₦400,000 <span>/ month</span></div>
  <div class="pcard-addr"><div class="addr-dot"></div>Independence Layout, Enugu</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>3 beds</div><div class="meta-pill"><div class="mp-dot"></div>3 baths</div><div class="meta-pill"><div class="mp-dot"></div>210 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button><button class="btn-vt">Virtual tour</button></div></div>
  <div class="agent-strip"><div class="agent-av">NB</div><span class="agent-name">Listed by Ngozi Briggs</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-5"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-rent">For Rent</span></div>
  <div class="pcard-body"><div class="pcard-price">₦350,000 <span>/ month</span></div>
  <div class="pcard-addr"><div class="addr-dot"></div>Wuse 2, Abuja</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>2 beds</div><div class="meta-pill"><div class="mp-dot"></div>2 baths</div><div class="meta-pill"><div class="mp-dot"></div>130 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">CO</div><span class="agent-name">Listed by Chukwuemeka Okafor</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-4"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-sale">For Sale</span></div>
  <div class="pcard-body"><div class="pcard-price">₦50,000,000</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Maitama, Abuja</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>3 beds</div><div class="meta-pill"><div class="mp-dot"></div>3 baths</div><div class="meta-pill"><div class="mp-dot"></div>120 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button><button class="btn-vt">Virtual tour</button></div></div>
  <div class="agent-strip"><div class="agent-av">IW</div><span class="agent-name">Listed by Ifeanyi Wokoma</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-3"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-rent">For Rent</span></div>
  <div class="pcard-body"><div class="pcard-price">₦1,000,000 <span>/ month</span></div>
  <div class="pcard-addr"><div class="addr-dot"></div>Ikeja GRA, Lagos</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>4 beds</div><div class="meta-pill"><div class="mp-dot"></div>4 baths</div><div class="meta-pill"><div class="mp-dot"></div>420 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button><button class="btn-vt">Virtual tour</button></div></div>
  <div class="agent-strip"><div class="agent-av">TB</div><span class="agent-name">Listed by Tamuno Benson</span><span class="agent-verified">✓ Verified</span></div></div>
</div>

<!-- Pagination -->
  <div
    class="pagination"
    id="pager"
    role="navigation"
    aria-label="Pagination"
  >
    <button
      class="page-btn nav-arrow"
      data-p="0"
      aria-label="Previous page"
      disabled={false}
    >
      ← Prev
    </button>

    <button
      class="page-btn active"
      data-p="1"
      aria-label="Page 1"
      aria-current="page"
    >
      1
    </button>

    <button class="page-btn" data-p="2" aria-label="Page 2">
      2
    </button>

    <span class="page-ellipsis">…</span>

    <button class="page-btn" data-p="4" aria-label="Page 4">
      4
    </button>

    <button class="page-btn nav-arrow" data-p="2" aria-label="Next page">
      Next →
    </button>
  </div>
</main>

<section class="join-cta" aria-labelledby="jc-t">
  <div class="jc-inner">
    <p class="jc-eyebrow">Ready to view?</p>
    <h2 class="jc-title" id="jc-t">Book a viewing with Premier Properties PH</h2>
    <p class="jc-sub">Found something you like? Message the team to arrange an in-person visit or a virtual tour. Most enquiries get a reply within two hours.</p>
    <div class="jc-actions"><a class="jc-btn" href="https://wa.me/2348001234567?text=Hi%20Premier%20Properties%20PH%2C%20I%20found%20you%20on%20Blupodd%20and%20I%27d%20like%20to%20ask%20about%20your%20listings." target="_blank" rel="noopener">Chat on WhatsApp</a><a class="jc-btn-2" href="tel:+2348001234567">Call +234 800 123 4567</a></div>
  </div>
</section>

<style>
/* ── Tokens (same as properties.html) ── */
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

/* ── Listing card (copied unchanged from properties.html) ── */
.prop-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:20px;align-content:start}
.pcard{background:var(--card-bg);border:1px solid var(--border);border-radius:16px;overflow:hidden;cursor:pointer;transition:transform .25s,box-shadow .25s,border-color .2s}
.pcard:hover{transform:translateY(-4px);box-shadow:0 16px 48px var(--shadow-h);border-color:var(--blue-bright)}
.pcard-img{height:196px;position:relative;overflow:hidden}
.prop-scene{width:100%;height:100%;display:flex;align-items:flex-end;justify-content:center;padding-bottom:16px;position:relative}
.prop-building{position:absolute;bottom:0;background:rgba(255,255,255,.13);border-radius:4px 4px 0 0}
.prop-window{position:absolute;background:rgba(212,174,58,.65);border-radius:2px}
.sky-1{background:linear-gradient(160deg,#0E2444 0%,#1F3F6A 55%,#4A70A0 100%)}
.sky-2{background:linear-gradient(160deg,#1F3F6A 0%,#4A70A0 60%,#8DAACC 100%)}
.sky-3{background:linear-gradient(160deg,#0A2463 0%,#0E2444 45%,#1F3F6A 100%)}
.sky-4{background:linear-gradient(160deg,#060E1C 0%,#0A2463 50%,#1F3F6A 100%)}
.sky-5{background:linear-gradient(160deg,#1A2E50 0%,#2E5078 60%,#5E8AB0 100%)}
.sky-6{background:linear-gradient(160deg,#0E2444 0%,#163660 50%,#2E5480 100%)}
.badge-rent{background:var(--tag-rent-bg);color:var(--tag-rent-text)}
.badge-sale{background:var(--tag-sale-bg);color:var(--tag-sale-text)}
.pcard-tag{position:absolute;top:12px;left:12px;font-size:10px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;padding:4px 10px;border-radius:20px}
.pcard-boost{position:absolute;top:12px;right:12px;background:var(--gold);color:var(--navy-deep);font-size:9px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;padding:3px 9px;border-radius:20px;display:flex;align-items:center;gap:4px}
.boost-dot{width:5px;height:5px;border-radius:50%;background:var(--navy-mid);flex-shrink:0}
.pcard-body{padding:16px 18px 18px}
.pcard-price{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:600;color:var(--text-p);margin-bottom:3px}
.pcard-price span{font-size:13px;font-weight:300;color:var(--text-s)}
.pcard-addr{font-size:12px;color:var(--text-s);margin-bottom:12px;display:flex;align-items:center;gap:5px}
.addr-dot{width:5px;height:5px;border-radius:50%;background:var(--blue-bright);flex-shrink:0}
.pcard-meta{display:flex;gap:14px;padding-top:12px;border-top:1px solid var(--border);margin-bottom:12px;flex-wrap:wrap}
.meta-pill{font-size:11px;color:var(--navy-accent);display:flex;align-items:center;gap:4px}
.mp-dot{width:5px;height:5px;border-radius:50%;background:var(--blue-bright);flex-shrink:0}
.pcard-actions{display:flex;gap:8px}
.btn-book{flex:1;font-size:12px;font-weight:500;padding:9px 0;border-radius:40px;border:1px solid var(--navy-dark);color:var(--text-p);background:none;cursor:pointer;transition:all .2s;text-align:center}
.btn-book:hover{background:var(--navy-dark);color:#fff}
.btn-vt{flex:1;font-size:12px;font-weight:500;padding:9px 0;border-radius:40px;background:var(--sage-light);color:var(--sage);border:none;cursor:pointer;text-align:center}
:global([data-theme="dark"]) .btn-vt{background:rgba(74,120,72,.2);color:#7DBF7A}
:global([data-theme="dark"]) .btn-book{border-color:rgba(255,255,255,.2)}
:global([data-theme="dark"]).btn-book:hover{background:rgba(255,255,255,.08)}
.agent-strip{display:flex;align-items:center;gap:8px;padding:10px 18px;border-top:1px solid var(--border);background:var(--bg-2)}
.agent-av{width:24px;height:24px;border-radius:50%;background:var(--navy-strong);display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:500;color:#fff;flex-shrink:0}
.agent-name{font-size:11px;color:var(--text-s);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.agent-verified{margin-left:auto;font-size:9px;color:var(--sage);font-weight:500;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;flex-shrink:0}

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

/* ── Dual-handle slider (styled after slider-demo.png: gold fill + handles, value tooltips) ── */
.rgw{padding:0 14px}
.rg{position:relative;height:24px;margin-top:34px}
.rg-tr{position:absolute;left:0;right:0;top:10px;height:4px;border-radius:2px;background:var(--bg-3)}
.rg-tr i{position:absolute;top:0;bottom:0;background:var(--gold);border-radius:2px}
.rg input{position:absolute;left:0;top:0;width:100%;height:24px;margin:0;appearance:none;-webkit-appearance:none;background:none;pointer-events:none}
.rg input::-webkit-slider-thumb{-webkit-appearance:none;pointer-events:auto;width:18px;height:18px;border-radius:50%;background:var(--gold);border:2px solid var(--surface);box-shadow:0 1px 4px var(--shadow-h);cursor:grab}
.rg input::-moz-range-thumb{pointer-events:auto;width:14px;height:14px;border-radius:50%;background:var(--gold);border:2px solid var(--surface);cursor:grab}
.rg input:focus-visible::-webkit-slider-thumb{outline:2px solid var(--blue-link);outline-offset:2px}
.tip{position:absolute;top:-30px;transform:translateX(-50%);background:var(--tip-bg);color:var(--tip-fg);font-size:11px;font-weight:500;padding:3px 7px;border-radius:4px;white-space:nowrap;pointer-events:none}
.tip::after{content:'';position:absolute;left:50%;bottom:-4px;margin-left:-4px;border:4px solid transparent;border-bottom:0;border-top-color:var(--tip-bg)}
.km{width:100%;accent-color:var(--gold)}

/* ── Chips, results ── */
.chip{display:inline-flex;align-items:center;gap:6px;font-size:12px;padding:5px 6px 5px 12px;border-radius:20px;border:1px solid var(--border);background:var(--surface)}
.chip button{width:18px;height:18px;border-radius:50%;line-height:1;color:var(--text-s);cursor:pointer}
.chip button:hover{background:var(--bg-3);color:var(--text-p)}
.link{font-size:12px;color:var(--ember);text-decoration:underline;cursor:pointer}
.empty{grid-column:1/-1;text-align:center;padding:64px 16px;color:var(--text-s);font-size:14px}

/* ── Filters drawer (full-screen on mobile) ── */
dialog{border:0;padding:0;background:var(--surface);color:var(--text-p);margin:0 0 0 auto;height:100dvh;max-height:none;width:min(440px,100%);max-width:100%;border-left:1px solid var(--border)}
dialog[open]{display:flex;flex-direction:column}
dialog::backdrop{background:rgba(6,14,28,.55)}
.dlg-h,.dlg-f{display:flex;align-items:center;gap:10px;padding:14px 20px}
.dlg-h{justify-content:space-between;border-bottom:1px solid var(--border)}
.dlg-f{border-top:1px solid var(--border);padding-bottom:max(14px,env(safe-area-inset-bottom))}
.dlg-b{flex:1;overflow-y:auto;padding:0 20px}
.fs{padding:18px 0;border-bottom:1px solid var(--border);display:grid;gap:12px}
.fs:last-child{border:0}
.fs h3{font-size:14px;font-weight:500}
.lb{display:block;font-size:12px;color:var(--text-s);margin-bottom:6px}
.chk{display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;min-height:32px}
.chk input{accent-color:var(--blue-link);width:16px;height:16px;flex-shrink:0}
/* Amenities card grid (scoped so other .chk checkboxes are unchanged) */
.fs h3.amen-h{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600}
.amen{--check:var(--navy-dark);display:grid;grid-template-columns:1fr 1fr;gap:8px}
[data-theme="dark"] .amen{--check:#4A90E2}
.amen .chk{gap:10px;min-height:44px;padding:0 12px;border:1px solid var(--input-border);border-radius:10px;background:var(--input-bg);transition:border-color .2s}
.amen .chk:has(:checked){border-color:var(--navy-accent)}
.amen .chk input{accent-color:var(--check);cursor:pointer}
@media(max-width:400px){.amen{grid-template-columns:1fr}}
.seg{display:flex;gap:6px}
.seg label{position:relative;flex:1}
.seg input{position:absolute;opacity:0}
.seg span{display:block;text-align:center;padding:10px;border:1px solid var(--border);border-radius:20px;font-size:13px;cursor:pointer}
.seg input:checked+span{background:var(--sel);color:#fff;border-color:var(--sel)}
.seg input:focus-visible+span{outline:2px solid var(--blue-link);outline-offset:2px}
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

/* ── Agent profile additions (tokens, buttons, inputs reused from the listings design system) ── */
.ap-hero{position:relative;overflow:hidden;padding-top:68px;color:#fff;background:linear-gradient(135deg,#060E1C 0%,#0A2463 45%,#1F3F6A 75%,#4A70A0 100%)}
.ap-ring{position:absolute;border-radius:50%;border:1px solid rgba(255,255,255,.06);pointer-events:none}
.ap-ring.r1{width:min(320px,70vw);height:min(320px,70vw);right:-60px;bottom:-100px}.ap-ring.r2{width:200px;height:200px;right:80px;bottom:-30px;border-color:rgba(74,144,226,.12)}
.ap-crumb{padding-top:20px;color:rgba(255,255,255,.38)}.ap-crumb a{color:rgba(255,255,255,.6);text-decoration:none}.ap-crumb a:hover{color:#fff;text-decoration:underline}.ap-crumb [aria-current]{color:#fff}
.ap-head{display:flex;gap:24px;align-items:center;padding:26px 0 6px}
.ap-logo{width:104px;height:104px;border-radius:24px;flex-shrink:0;display:grid;place-items:center;background:var(--navy-strong);border:1px solid rgba(255,255,255,.18);box-shadow:0 0 0 2px var(--gold),0 0 0 6px rgba(212,174,58,.12)}
.ap-name{font-family:'Cormorant Garamond',serif;font-size:clamp(32px,4.6vw,48px);font-weight:500;line-height:1.05}
.ab{display:inline-flex;align-items:center;gap:4px;border-radius:40px;padding:4px 12px;font-size:10px;font-weight:500;letter-spacing:.08em;text-transform:uppercase}
.ab-ver{background:rgba(74,120,72,.2);border:1px solid rgba(74,120,72,.35);color:#7DBF7A}.ab-prem{background:rgba(212,174,58,.12);border:1px solid rgba(212,174,58,.28);color:var(--gold)}
.ap-sub{font-size:14px;font-weight:300;color:rgba(255,255,255,.6);margin-top:8px}.ap-sub strong{color:rgba(255,255,255,.85);font-weight:500}
.ap-loc{font-size:13px;color:rgba(255,255,255,.5);display:flex;align-items:center;gap:7px;margin:6px 0 14px}
.ap-chip{font-size:11px;font-weight:500;padding:4px 11px;border-radius:20px;background:rgba(255,255,255,.07);color:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.12)}
.ap-contact{padding:22px 0 36px}.ap-contact-t{font-size:13px;font-weight:500;margin-bottom:12px}.ap-contact-t span{font-weight:300;color:rgba(255,255,255,.5)}
.cbtn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 20px;border-radius:40px;border:1px solid transparent;font:500 13px 'DM Sans',sans-serif;text-decoration:none;white-space:nowrap;cursor:pointer;transition:background .2s,border-color .2s,color .2s}
.cbtn-wa{background:#25D366;color:#fff}.cbtn-wa:hover{background:#1DA853}
.cbtn-solid{background:var(--ember);color:#fff}.cbtn-solid:hover{background:var(--ember-deep)}
.cbtn-line{border-color:var(--input-border);color:var(--text-p)}.cbtn-line:hover{border-color:var(--blue-link)}
.on-dark .cbtn-line{border-color:rgba(255,255,255,.3);color:#fff}.on-dark .cbtn-line:hover{background:rgba(255,255,255,.1)}
.ap-stats{background:var(--navy-mid);border-top:1px solid rgba(255,255,255,.07)}
.ap-stats ul{display:flex;flex-wrap:wrap;gap:6px 40px;list-style:none;padding:16px 0}
.ap-stats b{display:block;font-family:'Cormorant Garamond',serif;font-size:26px;font-weight:600;color:#fff;line-height:1.1}.ap-stats span{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.45)}
.ap-grid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:32px;align-items:start}
.ap-side{position:sticky;top:88px;display:grid;gap:20px}
.p-card,.sb-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;overflow:hidden}
.p-card-head,.sbc-head{padding:16px 22px 13px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:10px}
.p-card-title{font-size:14px;font-weight:500;display:flex;align-items:center;gap:7px}.p-card-title i{width:6px;height:6px;border-radius:50%;background:var(--blue-bright)}
.p-card-meta{font-size:12px;color:var(--text-s)}.p-card-body{padding:18px 22px 22px}
.about-text{font-size:14px;font-weight:300;line-height:1.85;color:var(--text-s);max-width:75ch}.about-text p+p{margin-top:12px}
.sub-h{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600;margin:22px 0 10px}
.spec-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
.spec{border:1px solid var(--border);border-radius:12px;padding:12px 14px;background:var(--bg-2)}.spec b{display:flex;align-items:center;gap:7px;font-size:13px;font-weight:500}.spec b::before{content:'';width:5px;height:5px;border-radius:50%;background:var(--blue-bright)}.spec span{display:block;font-size:12px;color:var(--text-s);margin-top:3px;line-height:1.5}
.area-row{display:flex;flex-wrap:wrap;gap:6px}.area{font-size:11px;padding:4px 10px;border-radius:20px;background:var(--bg-2);color:var(--text-s);border:1px solid var(--border)}
.rev-summary{display:flex;gap:22px;align-items:center;padding:18px 22px;border-bottom:1px solid var(--border);flex-wrap:wrap}
.rev-big{font-family:'Cormorant Garamond',serif;font-size:54px;font-weight:600;line-height:1}.rev-cnt{font-size:12px;color:var(--text-s);margin-top:5px}
.rev-big-stars{display:flex;gap:4px}.rsf,.rse{width:14px;height:14px;border-radius:50%}.rsf{background:var(--gold)}.rse{background:var(--bg-3)}
.rev-bars{flex:1;min-width:170px}.rb-row{display:flex;align-items:center;gap:7px;margin-bottom:5px}.rb-lbl{font-size:11px;color:var(--text-s);width:12px;text-align:right}
.rb-track{flex:1;height:5px;border-radius:3px;background:var(--bg-3);overflow:hidden}.rb-fill{height:100%;background:var(--gold)}.rb-cnt{font-size:11px;color:var(--text-s);min-width:26px;text-align:right}
.review-item{padding:18px 22px;border-bottom:1px solid var(--border)}.ri-top{display:flex;align-items:flex-start;gap:11px;margin-bottom:9px}
.ri-av{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:500;color:#fff;flex-shrink:0}
.ri-meta{flex:1;min-width:0}.ri-name{font-size:14px;font-weight:500}.ri-sub{font-size:12px;color:var(--text-s);margin-top:1px}.ri-stars{display:flex;gap:3px;margin-top:5px}
.ri-sf,.ri-se{width:10px;height:10px;border-radius:50%}.ri-sf{background:var(--gold)}.ri-se{background:var(--bg-3)}.ri-date{font-size:11px;color:var(--text-s);flex-shrink:0}
.ri-text{font-size:13px;color:var(--text-s);line-height:1.75;font-weight:300;max-width:75ch}
.rev-more{display:flex;justify-content:center;padding:16px}
.sbc-title{font-size:13px;font-weight:500}.sbc-body{padding:6px 20px 16px}
.adt-row{display:flex;justify-content:space-between;gap:14px;align-items:baseline;padding:9px 0;border-bottom:1px solid var(--border);font-size:13px}.adt-row:last-child{border:0}
.adt-lbl{color:var(--text-s);font-weight:300;flex-shrink:0}.adt-val{font-weight:500;text-align:right;font-size:12px;min-width:0;overflow-wrap:anywhere}.adt-green{color:var(--sage)}:global([data-theme="dark"]) .adt-green{color:#7DBF7A}
.connect-cta{background:var(--bg-2);border-block:1px solid var(--border);padding:56px 5vw;text-align:center}
.connect-cta h2{font-family:'Cormorant Garamond',serif;font-weight:400;font-size:clamp(26px,3.4vw,38px);line-height:1.15}
.connect-cta p{font-size:14px;color:var(--text-s);max-width:560px;margin:10px auto 24px;line-height:1.7}
.cta-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
/* Join CTA + footer: from agents-directory-reformed.html */
.join-cta{background:var(--navy-dark);padding:64px 5vw;text-align:center;position:relative;overflow:hidden}
.join-cta::before{content:'';position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(500px,90vw);height:min(500px,90vw);border-radius:50%;border:1px solid rgba(255,255,255,.05);pointer-events:none}
.jc-inner{position:relative;z-index:2;max-width:720px;margin:0 auto}
.jc-eyebrow{font-size:10px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--blue-bright);margin-bottom:12px}
.jc-title{font-family:'Cormorant Garamond',serif;font-size:clamp(30px,4.2vw,50px);font-weight:400;color:#fff;margin-bottom:10px;line-height:1.1}
.jc-sub{font-size:14px;color:rgba(255,255,255,.55);font-weight:300;margin-bottom:30px;line-height:1.7}
.jc-btn{display:inline-block;background:var(--ember);color:#fff;font-size:14px;font-weight:500;padding:14px 36px;border-radius:40px;text-decoration:none;transition:background .2s,transform .15s}.jc-btn:hover{background:var(--ember-deep);transform:scale(1.02)}
.jc-btn-2{display:inline-block;color:#fff;font-size:14px;font-weight:500;padding:13px 30px;border-radius:40px;border:1px solid rgba(255,255,255,.3);text-decoration:none;transition:background .2s}.jc-btn-2:hover{background:rgba(255,255,255,.1)}
.jc-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
footer{background:var(--footer-bg);padding:52px 5vw 28px;border-top:1px solid rgba(255,255,255,.07)}
.footer-top{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:40px;margin:0 auto 44px;max-width:1300px}
.footer-brand p{font-size:13px;font-weight:300;line-height:1.75;color:rgba(255,255,255,.4);margin-top:14px;max-width:260px}
.footer-col h4{font-size:10px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.3);margin-bottom:16px}
.footer-col a{display:block;font-size:13px;color:rgba(255,255,255,.5);text-decoration:none;margin-bottom:9px;transition:color .2s}.footer-col a:hover{color:#fff}
.footer-bottom{border-top:1px solid rgba(255,255,255,.07);padding-top:22px;display:flex;justify-content:space-between;align-items:center;max-width:1300px;margin:0 auto;flex-wrap:wrap;gap:10px}
.footer-copy{font-size:12px;color:rgba(255,255,255,.22)}.footer-legal{display:flex;gap:18px;flex-wrap:wrap}.footer-legal a{font-size:12px;color:rgba(255,255,255,.22);text-decoration:none}.footer-legal a:hover{color:rgba(255,255,255,.55)}
#listings{scroll-margin-top:76px}
@media(max-width:1020px){.ap-grid{grid-template-columns:1fr}.ap-side{position:static;grid-template-columns:1fr 1fr;align-items:start}.footer-top{grid-template-columns:1fr 1fr;gap:28px}}
@media(max-width:640px){.ap-head{flex-direction:column;align-items:flex-start;gap:16px}.ap-logo{width:80px;height:80px;border-radius:20px}.ap-side{grid-template-columns:1fr}
  .ap-cbtns{display:grid;grid-template-columns:1fr 1fr}.cbtn{padding:0 12px}.rev-summary{flex-direction:column;align-items:flex-start;gap:14px}.rev-bars{width:100%}.ap-stats ul{gap:10px 28px}
  .footer-top{grid-template-columns:1fr}.footer-bottom{flex-direction:column;align-items:flex-start}.join-cta,.connect-cta{padding-block:48px}}
@media(max-width:400px){.ri-top{flex-wrap:wrap}.ri-date{margin-left:47px;order:3;width:100%}}
</style>