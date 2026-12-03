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

<main class="max-w-[1400px] mx-auto px-[5vw] pt-[88px] pb-16">

  <div aria-label="Breadcrumb" role="navigation">
    <ol class="flex items-center gap-2 text-xs flex-wrap" style="color:var(--text-s)" id="crumbs">
      <li>
        <a href="/" class="hover:underline">Home</a>
      </li>
      <li aria-hidden="true">/</li>
      <li>
        <a href="/site/properties" class="hover:underline">Properties</a>
      </li>
      <li aria-hidden="true">/</li>
      <li aria-current="page" style="color:var(--text-p)">International Listings</li>
    </ol>
  </div>
  <!-- Headline total is a placeholder; the results count below is live from the data set -->
  <div class="mt-2 mb-4">
     <h1 class="font-display font-light leading-tight text-[clamp(30px,4.5vw,46px)]">Explore over <span class="font-semibold">1,000</span> international property listings</h1>
    <p class="text-[13px] mt-1" style="color:var(--text-s)">Homes in the UK, US, Canada, UAE and beyond, with prices shown in the currency you choose.</p>
  </div>

  <!-- Country filter -->
  <div role="group" aria-label="Filter by country" class="mb-3"><div class="country-row" id="countries"><button class="country-pill active" data-ctry="" aria-pressed="true"><span class="cp-flag" aria-hidden="true">🌍</span> All countries</button><button class="country-pill" data-ctry="United States" aria-pressed="false"><span class="cp-flag" aria-hidden="true">🇺🇸</span> United States<i>16</i></button><button class="country-pill" data-ctry="United Kingdom" aria-pressed="false"><span class="cp-flag" aria-hidden="true">🇬🇧</span> United Kingdom<i>13</i></button><button class="country-pill" data-ctry="South Africa" aria-pressed="false"><span class="cp-flag" aria-hidden="true">🇿🇦</span> South Africa<i>12</i></button><button class="country-pill" data-ctry="UAE" aria-pressed="false"><span class="cp-flag" aria-hidden="true">🇦🇪</span> UAE<i>12</i></button><button class="country-pill" data-ctry="Canada" aria-pressed="false"><span class="cp-flag" aria-hidden="true">🇨🇦</span> Canada<i>7</i></button><button class="country-pill" data-ctry="France" aria-pressed="false"><span class="cp-flag" aria-hidden="true">🇫🇷</span> France<i>7</i></button><button class="country-pill" data-ctry="Australia" aria-pressed="false"><span class="cp-flag" aria-hidden="true">🇦🇺</span> Australia<i>6</i></button><button class="country-pill" data-ctry="Germany" aria-pressed="false"><span class="cp-flag" aria-hidden="true">🇩🇪</span> Germany<i>5</i></button></div></div>
  
  <!-- Currency converter (sample rates, not live) -->
  <div class="cur-bar" role="group" aria-label="Currency">
    <div class="cn-icon"></div>
    <span>Show prices in</span>
    <select class="cn-sel" id="curBase" aria-label="Display currency">
      <option value="">Listing currency</option>
      <option value="NGN">NGN (₦)</option>
      <option value="USD">USD ($)</option>
      <option value="GBP">GBP (£)</option>
      <option value="EUR">EUR (€)</option>
      <option value="CAD">CAD (C$)</option>
      <option value="AED">AED</option>
      <option value="ZAR">ZAR</option>
      <option value="AUD">AUD (A$)</option>
    </select>
    <span>· also show ≈</span>
    <select class="cn-sel" id="curTo" aria-label="Converted currency">
      <option value="">Off</option>
      <option value="NGN" selected>NGN (₦)</option>
      <option value="USD">USD ($)</option>
      <option value="GBP">GBP (£)</option>
      <option value="EUR">EUR (€)</option>
      <option value="CAD">CAD (C$)</option>
      <option value="AED">AED</option>
      <option value="ZAR">ZAR</option>
      <option value="AUD">AUD (A$)</option>
    </select>
    <span>· Sample exchange rates for demonstration, not live. Prices are indicative.</span>
  </div>

   <SearchBarFilters
    onsearch={search}
    resultCount={count}
    onchange={updateCount}
  />

  <!-- BoostedListingsSection: hidden when no boosted listing matches the filters -->
  <section class="bsec" id="boosted" aria-labelledby="bh">
    <div class="flex items-end justify-between gap-x-4 gap-y-2 flex-wrap">
      <div class="min-w-0">
        <p class="eyebrow">
          <i></i>
          Premium placements
        </p>

        <h2
          id="bh"
          class="font-display font-light text-[clamp(26px,3.2vw,36px)] leading-tight mt-1"
        >
          Boosted Listings
        </h2>

        <p
          class="text-[13px] mt-1"
          style="color:var(--text-s)"
        >
          Hand-picked international properties from verified agents.
        </p>
      </div>

      <div class="flex items-center gap-3 shrink-0">
        <div class="flex gap-2">
          <button
            class="arrow-btn"
            data-scroll="-1"
            aria-label="Scroll left"
          >
            ←
          </button>

          <button
            class="arrow-btn"
            data-scroll="1"
            aria-label="Scroll right"
          >
            →
          </button>
        </div>

        <a
          class="view-more"
          href="/site/properties/boosted?category=international"
        >
          View more
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>

    <div
      class="bscroll mt-4"
      id="bscroll"
      tabindex="0"
      aria-label="Boosted international listings, scroll horizontally"
    >
      <!-- Listing 1: Brampton, Canada -->
      <div class="bcard">
        <div class="pcard">
          <div class="pcard-img">
            <div class="prop-scene sky-4">
              <div
                class="prop-building"
                style="width:90px;height:120px;left:60px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:29px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:29px"
              ></div>

              <div
                class="prop-building"
                style="width:60px;height:75px;left:170px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:182px;bottom:40px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:202px;bottom:40px"
              ></div>
            </div>

            <span class="pcard-tag badge-sale">For Sale</span>

            <span class="pcard-boost">
              <span class="boost-dot"></span>
              Boosted
            </span>

            <button
              class="pcard-fav"
              type="button"
              data-id="75"
              aria-pressed="false"
              aria-label="Save to favourites"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>
              </svg>
            </button>
          </div>

          <div class="pcard-body">
            <div class="pcard-price">
              C$805,000
              <span>· Brampton, CA</span>
            </div>

            <div class="pcard-fx">
              ≈ ₦941,850,000
            </div>

            <div class="pcard-addr">
              <div class="addr-dot"></div>
              Brampton, Brampton
            </div>

            <div class="pcard-meta">
              <div class="meta-pill">
                <div class="mp-dot"></div>
                1 bed
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                1 bath
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                100 m²
              </div>
            </div>

            <div class="pcard-actions">
              <button class="btn-book">Book viewing</button>
            </div>
          </div>

          <div class="agent-strip">
            <div class="agent-av">FB</div>

            <span class="agent-name">
              Folake Bankole · Brampton Agent
            </span>

            <span class="agent-verified">✓ Verified</span>
          </div>
        </div>
      </div>

      <!-- Listing 2: Melbourne, Australia -->
      <div class="bcard">
        <div class="pcard">
          <div class="pcard-img">
            <div class="prop-scene sky-1">
              <div
                class="prop-building"
                style="width:90px;height:120px;left:60px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:29px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:29px"
              ></div>

              <div
                class="prop-building"
                style="width:60px;height:75px;left:170px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:182px;bottom:40px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:202px;bottom:40px"
              ></div>
            </div>

            <span class="pcard-tag badge-sale">For Sale</span>

            <span class="pcard-boost">
              <span class="boost-dot"></span>
              Boosted
            </span>

            <button
              class="pcard-fav"
              type="button"
              data-id="66"
              aria-pressed="false"
              aria-label="Save to favourites"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>
              </svg>
            </button>
          </div>

          <div class="pcard-body">
            <div class="pcard-price">
              A$880,000
              <span>· Melbourne, AU</span>
            </div>

            <div class="pcard-fx">
              ≈ ₦924,000,000
            </div>

            <div class="pcard-addr">
              <div class="addr-dot"></div>
              Southbank, Melbourne
            </div>

            <div class="pcard-meta">
              <div class="meta-pill">
                <div class="mp-dot"></div>
                6 beds
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                5 baths
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                340 m²
              </div>
            </div>

            <div class="pcard-actions">
              <button class="btn-book">Book viewing</button>
              <button class="btn-vt">Virtual tour</button>
            </div>
          </div>

          <div class="agent-strip">
            <div class="agent-av">NE</div>

            <span class="agent-name">
              Ngozi Eze · Melbourne Agent
            </span>

            <span class="agent-verified">✓ Verified</span>
          </div>
        </div>
      </div>

      <!-- Listing 3: Dubai, UAE -->
      <div class="bcard">
        <div class="pcard">
          <div class="pcard-img">
            <div class="prop-scene sky-5">
              <div
                class="prop-building"
                style="width:90px;height:120px;left:60px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:29px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:29px"
              ></div>

              <div
                class="prop-building"
                style="width:60px;height:75px;left:170px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:182px;bottom:40px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:202px;bottom:40px"
              ></div>
            </div>

            <span class="pcard-tag badge-sale">For Sale</span>

            <span class="pcard-boost">
              <span class="boost-dot"></span>
              Boosted
            </span>

            <button
              class="pcard-fav"
              type="button"
              data-id="64"
              aria-pressed="false"
              aria-label="Save to favourites"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>
              </svg>
            </button>
          </div>

          <div class="pcard-body">
            <div class="pcard-price">
              AED 4,305,000
              <span>· Dubai, UAE</span>
            </div>

            <div class="pcard-fx">
              ≈ ₦1,876,980,000
            </div>

            <div class="pcard-addr">
              <div class="addr-dot"></div>
              Downtown Dubai, Dubai
            </div>

            <div class="pcard-meta">
              <div class="meta-pill">
                <div class="mp-dot"></div>
                4 beds
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                4 baths
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                130 m²
              </div>
            </div>

            <div class="pcard-actions">
              <button class="btn-book">Book viewing</button>
            </div>
          </div>

          <div class="agent-strip">
            <div class="agent-av">SL</div>

            <span class="agent-name">
              Segun Lawal · Dubai Agent
            </span>

            <span class="agent-verified">✓ Verified</span>
          </div>
        </div>
      </div>

      <!-- Listing 4: Durban, South Africa -->
      <div class="bcard">
        <div class="pcard">
          <div class="pcard-img">
            <div class="prop-scene sky-4">
              <div
                class="prop-building"
                style="width:90px;height:120px;left:60px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:29px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:29px"
              ></div>

              <div
                class="prop-building"
                style="width:60px;height:75px;left:170px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:182px;bottom:40px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:202px;bottom:40px"
              ></div>
            </div>

            <span class="pcard-tag badge-rent">For Rent</span>

            <span class="pcard-boost">
              <span class="boost-dot"></span>
              Boosted
            </span>

            <button
              class="pcard-fav"
              type="button"
              data-id="63"
              aria-pressed="false"
              aria-label="Save to favourites"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>
              </svg>
            </button>
          </div>

          <div class="pcard-body">
            <div class="pcard-price">
              ZAR 30,800
              <span>/ month · Durban, ZA</span>
            </div>

            <div class="pcard-fx">
              ≈ ₦2,710,400 / month
            </div>

            <div class="pcard-addr">
              <div class="addr-dot"></div>
              Umhlanga, Durban
            </div>

            <div class="pcard-meta">
              <div class="meta-pill">
                <div class="mp-dot"></div>
                3 beds
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                3 baths
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                140 m²
              </div>
            </div>

            <div class="pcard-actions">
              <button class="btn-book">Book viewing</button>
            </div>
          </div>

          <div class="agent-strip">
            <div class="agent-av">CO</div>

            <span class="agent-name">
              Chidi Okafor · Durban Agent
            </span>

            <span class="agent-verified">✓ Verified</span>
          </div>
        </div>
      </div>

      <!-- Listing 5: Dallas, USA -->
      <div class="bcard">
        <div class="pcard">
          <div class="pcard-img">
            <div class="prop-scene sky-2">
              <div
                class="prop-building"
                style="width:90px;height:120px;left:60px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:29px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:29px"
              ></div>

              <div
                class="prop-building"
                style="width:60px;height:75px;left:170px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:182px;bottom:40px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:202px;bottom:40px"
              ></div>
            </div>

            <span class="pcard-tag badge-rent">For Rent</span>

            <span class="pcard-boost">
              <span class="boost-dot"></span>
              Boosted
            </span>

            <button
              class="pcard-fav"
              type="button"
              data-id="55"
              aria-pressed="false"
              aria-label="Save to favourites"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>
              </svg>
            </button>
          </div>

          <div class="pcard-body">
            <div class="pcard-price">
              $1,550
              <span>/ month · Dallas, US</span>
            </div>

            <div class="pcard-fx">
              ≈ ₦2,480,000 / month
            </div>

            <div class="pcard-addr">
              <div class="addr-dot"></div>
              Plano, Dallas
            </div>

            <div class="pcard-meta">
              <div class="meta-pill">
                <div class="mp-dot"></div>
                3 beds
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                3 baths
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                120 m²
              </div>
            </div>

            <div class="pcard-actions">
              <button class="btn-book">Book viewing</button>
              <button class="btn-vt">Virtual tour</button>
            </div>
          </div>

          <div class="agent-strip">
            <div class="agent-av">TN</div>

            <span class="agent-name">
              Tunde Nwachukwu · Dallas Agent
            </span>

            <span class="agent-verified">✓ Verified</span>
          </div>
        </div>
      </div>

      <!-- Listing 6: Vancouver, Canada -->
      <div class="bcard">
        <div class="pcard">
          <div class="pcard-img">
            <div class="prop-scene sky-6">
              <div
                class="prop-building"
                style="width:90px;height:120px;left:60px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:29px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:29px"
              ></div>

              <div
                class="prop-building"
                style="width:60px;height:75px;left:170px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:182px;bottom:40px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:202px;bottom:40px"
              ></div>
            </div>

            <span class="pcard-tag badge-rent">For Rent</span>

            <span class="pcard-boost">
              <span class="boost-dot"></span>
              Boosted
            </span>

            <button
              class="pcard-fav"
              type="button"
              data-id="47"
              aria-pressed="false"
              aria-label="Save to favourites"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>
              </svg>
            </button>
          </div>

          <div class="pcard-body">
            <div class="pcard-price">
              C$3,050
              <span>/ month · Vancouver, CA</span>
            </div>

            <div class="pcard-fx">
              ≈ ₦3,568,500 / month
            </div>

            <div class="pcard-addr">
              <div class="addr-dot"></div>
              Surrey, Vancouver
            </div>

            <div class="pcard-meta">
              <div class="meta-pill">
                <div class="mp-dot"></div>
                6 beds
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                6 baths
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                340 m²
              </div>
            </div>

            <div class="pcard-actions">
              <button class="btn-book">Book viewing</button>
              <button class="btn-vt">Virtual tour</button>
            </div>
          </div>

          <div class="agent-strip">
            <div class="agent-av">EN</div>

            <span class="agent-name">
              Emeka Nwosu · Vancouver Agent
            </span>

            <span class="agent-verified">✓ Verified</span>
          </div>
        </div>
      </div>

      <!-- Listing 7: Marseille, France -->
      <div class="bcard">
        <div class="pcard">
          <div class="pcard-img">
            <div class="prop-scene sky-4">
              <div
                class="prop-building"
                style="width:90px;height:120px;left:60px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:29px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:29px"
              ></div>

              <div
                class="prop-building"
                style="width:60px;height:75px;left:170px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:182px;bottom:40px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:202px;bottom:40px"
              ></div>
            </div>

            <span class="pcard-tag badge-rent">For Rent</span>

            <span class="pcard-boost">
              <span class="boost-dot"></span>
              Boosted
            </span>

            <button
              class="pcard-fav"
              type="button"
              data-id="45"
              aria-pressed="false"
              aria-label="Save to favourites"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>
              </svg>
            </button>
          </div>

          <div class="pcard-body">
            <div class="pcard-price">
              €1,450
              <span>/ month · Marseille, FR</span>
            </div>

            <div class="pcard-fx">
              ≈ ₦2,508,500 / month
            </div>

            <div class="pcard-addr">
              <div class="addr-dot"></div>
              Vieux-Port, Marseille
            </div>

            <div class="pcard-meta">
              <div class="meta-pill">
                <div class="mp-dot"></div>
                3 beds
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                2 baths
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                160 m²
              </div>
            </div>

            <div class="pcard-actions">
              <button class="btn-book">Book viewing</button>
            </div>
          </div>

          <div class="agent-strip">
            <div class="agent-av">CO</div>

            <span class="agent-name">
              Chidi Okafor · Marseille Agent
            </span>

            <span class="agent-verified">✓ Verified</span>
          </div>
        </div>
      </div>

      <!-- Listing 8: Paris, France -->
      <div class="bcard">
        <div class="pcard">
          <div class="pcard-img">
            <div class="prop-scene sky-3">
              <div
                class="prop-building"
                style="width:90px;height:120px;left:60px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:29px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:29px"
              ></div>

              <div
                class="prop-building"
                style="width:60px;height:75px;left:170px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:182px;bottom:40px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:202px;bottom:40px"
              ></div>
            </div>

            <span class="pcard-tag badge-sale">For Sale</span>

            <span class="pcard-boost">
              <span class="boost-dot"></span>
              Boosted
            </span>

            <button
              class="pcard-fav"
              type="button"
              data-id="44"
              aria-pressed="false"
              aria-label="Save to favourites"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>
              </svg>
            </button>
          </div>

          <div class="pcard-body">
            <div class="pcard-price">
              €620,000
              <span>· Paris, FR</span>
            </div>

            <div class="pcard-fx">
              ≈ ₦1,072,600,000
            </div>

            <div class="pcard-addr">
              <div class="addr-dot"></div>
              Le Marais, Paris
            </div>

            <div class="pcard-meta">
              <div class="meta-pill">
                <div class="mp-dot"></div>
                2 beds
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                1 bath
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                160 m²
              </div>
            </div>

            <div class="pcard-actions">
              <button class="btn-book">Book viewing</button>
            </div>
          </div>

          <div class="agent-strip">
            <div class="agent-av">CO</div>

            <span class="agent-name">
              Chidi Okafor · Paris Agent
            </span>

            <span class="agent-verified">✓ Verified</span>
          </div>
        </div>
      </div>

      <!-- Listing 9: Dubai Marina, UAE -->
      <div class="bcard">
        <div class="pcard">
          <div class="pcard-img">
            <div class="prop-scene sky-1">
              <div
                class="prop-building"
                style="width:90px;height:120px;left:60px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:29px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:29px"
              ></div>

              <div
                class="prop-building"
                style="width:60px;height:75px;left:170px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:182px;bottom:40px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:202px;bottom:40px"
              ></div>
            </div>

            <span class="pcard-tag badge-rent">For Rent</span>

            <span class="pcard-boost">
              <span class="boost-dot"></span>
              Boosted
            </span>

            <button
              class="pcard-fav"
              type="button"
              data-id="42"
              aria-pressed="false"
              aria-label="Save to favourites"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>
              </svg>
            </button>
          </div>

          <div class="pcard-body">
            <div class="pcard-price">
              AED 16,600
              <span>/ month · Dubai, UAE</span>
            </div>

            <div class="pcard-fx">
              ≈ ₦7,237,600 / month
            </div>

            <div class="pcard-addr">
              <div class="addr-dot"></div>
              Dubai Marina, Dubai
            </div>

            <div class="pcard-meta">
              <div class="meta-pill">
                <div class="mp-dot"></div>
                2 beds
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                1 bath
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                120 m²
              </div>
            </div>

            <div class="pcard-actions">
              <button class="btn-book">Book viewing</button>
              <button class="btn-vt">Virtual tour</button>
            </div>
          </div>

          <div class="agent-strip">
            <div class="agent-av">IO</div>

            <span class="agent-name">
              Ifeoma Okeke · Dubai Agent
            </span>

            <span class="agent-verified">✓ Verified</span>
          </div>
        </div>
      </div>

      <!-- Listing 10: Houston, USA -->
      <div class="bcard">
        <div class="pcard">
          <div class="pcard-img">
            <div class="prop-scene sky-3">
              <div
                class="prop-building"
                style="width:90px;height:120px;left:60px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:85px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:57px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:72px;bottom:29px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:92px;bottom:29px"
              ></div>

              <div
                class="prop-building"
                style="width:60px;height:75px;left:170px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:182px;bottom:40px"
              ></div>

              <div
                class="prop-window"
                style="width:13px;height:17px;left:202px;bottom:40px"
              ></div>
            </div>

            <span class="pcard-tag badge-rent">For Rent</span>

            <span class="pcard-boost">
              <span class="boost-dot"></span>
              Boosted
            </span>

            <button
              class="pcard-fav"
              type="button"
              data-id="38"
              aria-pressed="false"
              aria-label="Save to favourites"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>
              </svg>
            </button>
          </div>

          <div class="pcard-body">
            <div class="pcard-price">
              $1,850
              <span>/ month · Houston, US</span>
            </div>

            <div class="pcard-fx">
              ≈ ₦2,960,000 / month
            </div>

            <div class="pcard-addr">
              <div class="addr-dot"></div>
              Sugarland, Houston
            </div>

            <div class="pcard-meta">
              <div class="meta-pill">
                <div class="mp-dot"></div>
                1 bed
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                1 bath
              </div>

              <div class="meta-pill">
                <div class="mp-dot"></div>
                110 m²
              </div>
            </div>

            <div class="pcard-actions">
              <button class="btn-book">Book viewing</button>
            </div>
          </div>

          <div class="agent-strip">
            <div class="agent-av">TN</div>

            <span class="agent-name">
              Tunde Nwachukwu · Houston Agent
            </span>

            <span class="agent-verified">✓ Verified</span>
          </div>
        </div>
      </div>
    </div>
  </section>


  <div class="flex items-center justify-between gap-3 flex-wrap pt-8 pb-4">
    <h2 class="font-display font-light text-[clamp(24px,3vw,32px)] leading-tight w-full sm:w-auto">All listings</h2>
    <p id="count" class="text-sm" style="color:var(--text-s)" aria-live="polite"><strong style="color:var(--text-p);font-weight:500">59</strong> properties · showing 1–12</p>
    <label class="flex items-center gap-2 text-[13px]" style="color:var(--text-s)">Sort by
      <select class="ctl !h-9 !rounded-lg" id="sort">
        <option value="rec">Recommended</option><option value="new">Newest</option><option value="lo">Price: Low to High</option><option value="hi">Price: High to Low</option>
      </select>
    </label>
  </div>

  <div class="prop-grid" id="grid">
    <div class="pcard"><div class="pcard-img"><div class="prop-scene sky-4"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-sale">For Sale</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span>
  <button class="pcard-fav" type="button" data-id="75" aria-pressed="false" aria-label="Save to favourites"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg></button></div>
  <div class="pcard-body"><div class="pcard-price">C$805,000 <span>· Brampton, CA</span></div><div class="pcard-fx">≈ ₦941,850,000</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Brampton, Brampton</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>1 bed</div><div class="meta-pill"><div class="mp-dot"></div>1 bath</div><div class="meta-pill"><div class="mp-dot"></div>100 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">FB</div><span class="agent-name">Folake Bankole · Brampton Agent</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-1"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-sale">For Sale</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span>
  <button class="pcard-fav" type="button" data-id="66" aria-pressed="false" aria-label="Save to favourites"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg></button></div>
  <div class="pcard-body"><div class="pcard-price">A$880,000 <span>· Melbourne, AU</span></div><div class="pcard-fx">≈ ₦924,000,000</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Southbank, Melbourne</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>6 beds</div><div class="meta-pill"><div class="mp-dot"></div>5 baths</div><div class="meta-pill"><div class="mp-dot"></div>340 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button><button class="btn-vt">Virtual tour</button></div></div>
  <div class="agent-strip"><div class="agent-av">NE</div><span class="agent-name">Ngozi Eze · Melbourne Agent</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-5"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-sale">For Sale</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span>
  <button class="pcard-fav" type="button" data-id="64" aria-pressed="false" aria-label="Save to favourites"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg></button></div>
  <div class="pcard-body"><div class="pcard-price">AED 4,305,000 <span>· Dubai, UAE</span></div><div class="pcard-fx">≈ ₦1,876,980,000</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Downtown Dubai, Dubai</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>4 beds</div><div class="meta-pill"><div class="mp-dot"></div>4 baths</div><div class="meta-pill"><div class="mp-dot"></div>130 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">SL</div><span class="agent-name">Segun Lawal · Dubai Agent</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-4"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-rent">For Rent</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span>
  <button class="pcard-fav" type="button" data-id="63" aria-pressed="false" aria-label="Save to favourites"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg></button></div>
  <div class="pcard-body"><div class="pcard-price">ZAR 30,800 <span>/ month · Durban, ZA</span></div><div class="pcard-fx">≈ ₦2,710,400 / month</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Umhlanga, Durban</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>3 beds</div><div class="meta-pill"><div class="mp-dot"></div>3 baths</div><div class="meta-pill"><div class="mp-dot"></div>140 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">CO</div><span class="agent-name">Chidi Okafor · Durban Agent</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-2"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-rent">For Rent</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span>
  <button class="pcard-fav" type="button" data-id="55" aria-pressed="false" aria-label="Save to favourites"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg></button></div>
  <div class="pcard-body"><div class="pcard-price">$1,550 <span>/ month · Dallas, US</span></div><div class="pcard-fx">≈ ₦2,480,000 / month</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Plano, Dallas</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>3 beds</div><div class="meta-pill"><div class="mp-dot"></div>3 baths</div><div class="meta-pill"><div class="mp-dot"></div>120 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button><button class="btn-vt">Virtual tour</button></div></div>
  <div class="agent-strip"><div class="agent-av">TN</div><span class="agent-name">Tunde Nwachukwu · Dallas Agent</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-6"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-rent">For Rent</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span>
  <button class="pcard-fav" type="button" data-id="47" aria-pressed="false" aria-label="Save to favourites"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg></button></div>
  <div class="pcard-body"><div class="pcard-price">C$3,050 <span>/ month · Vancouver, CA</span></div><div class="pcard-fx">≈ ₦3,568,500 / month</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Surrey, Vancouver</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>6 beds</div><div class="meta-pill"><div class="mp-dot"></div>6 baths</div><div class="meta-pill"><div class="mp-dot"></div>340 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button><button class="btn-vt">Virtual tour</button></div></div>
  <div class="agent-strip"><div class="agent-av">EN</div><span class="agent-name">Emeka Nwosu · Vancouver Agent</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-4"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-rent">For Rent</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span>
  <button class="pcard-fav" type="button" data-id="45" aria-pressed="false" aria-label="Save to favourites"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg></button></div>
  <div class="pcard-body"><div class="pcard-price">€1,450 <span>/ month · Marseille, FR</span></div><div class="pcard-fx">≈ ₦2,508,500 / month</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Vieux-Port, Marseille</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>3 beds</div><div class="meta-pill"><div class="mp-dot"></div>2 baths</div><div class="meta-pill"><div class="mp-dot"></div>160 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">CO</div><span class="agent-name">Chidi Okafor · Marseille Agent</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-3"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-sale">For Sale</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span>
  <button class="pcard-fav" type="button" data-id="44" aria-pressed="false" aria-label="Save to favourites"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg></button></div>
  <div class="pcard-body"><div class="pcard-price">€620,000 <span>· Paris, FR</span></div><div class="pcard-fx">≈ ₦1,072,600,000</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Le Marais, Paris</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>2 beds</div><div class="meta-pill"><div class="mp-dot"></div>1 bath</div><div class="meta-pill"><div class="mp-dot"></div>160 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">CO</div><span class="agent-name">Chidi Okafor · Paris Agent</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-1"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-rent">For Rent</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span>
  <button class="pcard-fav" type="button" data-id="42" aria-pressed="false" aria-label="Save to favourites"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg></button></div>
  <div class="pcard-body"><div class="pcard-price">AED 16,600 <span>/ month · Dubai, UAE</span></div><div class="pcard-fx">≈ ₦7,237,600 / month</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Dubai Marina, Dubai</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>2 beds</div><div class="meta-pill"><div class="mp-dot"></div>1 bath</div><div class="meta-pill"><div class="mp-dot"></div>120 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button><button class="btn-vt">Virtual tour</button></div></div>
  <div class="agent-strip"><div class="agent-av">IO</div><span class="agent-name">Ifeoma Okeke · Dubai Agent</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-3"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-rent">For Rent</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span>
  <button class="pcard-fav" type="button" data-id="38" aria-pressed="false" aria-label="Save to favourites"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg></button></div>
  <div class="pcard-body"><div class="pcard-price">$1,850 <span>/ month · Houston, US</span></div><div class="pcard-fx">≈ ₦2,960,000 / month</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Sugarland, Houston</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>1 bed</div><div class="meta-pill"><div class="mp-dot"></div>1 bath</div><div class="meta-pill"><div class="mp-dot"></div>110 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">TN</div><span class="agent-name">Tunde Nwachukwu · Houston Agent</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-5"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-sale">For Sale</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span>
  <button class="pcard-fav" type="button" data-id="28" aria-pressed="false" aria-label="Save to favourites"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg></button></div>
  <div class="pcard-body"><div class="pcard-price">C$375,000 <span>· Calgary, CA</span></div><div class="pcard-fx">≈ ₦438,750,000</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Kensington, Calgary</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>800 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button></div></div>
  <div class="agent-strip"><div class="agent-av">FB</div><span class="agent-name">Folake Bankole · Calgary Agent</span><span class="agent-verified">✓ Verified</span></div></div><div class="pcard"><div class="pcard-img"><div class="prop-scene sky-1"><div class="prop-building" style="width:90px;height:120px;left:60px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:85px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:57px"></div><div class="prop-window" style="width:13px;height:17px;left:72px;bottom:29px"></div><div class="prop-window" style="width:13px;height:17px;left:92px;bottom:29px"></div><div class="prop-building" style="width:60px;height:75px;left:170px"></div><div class="prop-window" style="width:13px;height:17px;left:182px;bottom:40px"></div><div class="prop-window" style="width:13px;height:17px;left:202px;bottom:40px"></div></div>
  <span class="pcard-tag badge-sale">For Sale</span><span class="pcard-boost"><span class="boost-dot"></span>Boosted</span>
  <button class="pcard-fav" type="button" data-id="24" aria-pressed="false" aria-label="Save to favourites"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path></svg></button></div>
  <div class="pcard-body"><div class="pcard-price">ZAR 7,375,000 <span>· Cape Town, ZA</span></div><div class="pcard-fx">≈ ₦649,000,000</div>
  <div class="pcard-addr"><div class="addr-dot"></div>Camps Bay, Cape Town</div>
  <div class="pcard-meta"><div class="meta-pill"><div class="mp-dot"></div>4 beds</div><div class="meta-pill"><div class="mp-dot"></div>3 baths</div><div class="meta-pill"><div class="mp-dot"></div>80 m²</div></div>
  <div class="pcard-actions"><button class="btn-book">Book viewing</button><button class="btn-vt">Virtual tour</button></div></div>
  <div class="agent-strip"><div class="agent-av">CO</div><span class="agent-name">Chidi Okafor · Cape Town Agent</span><span class="agent-verified">✓ Verified</span></div></div>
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
  --nav-bg:var(--navy-dark);--shadow:rgba(10,36,99,.08);--shadow-h:rgba(10,36,99,.15);
  --tag-rent-bg:#E8EDF5;--tag-rent-text:var(--navy-strong);
  --tag-sale-bg:var(--ember-light);--tag-sale-text:var(--ember-deep);
  --sel:var(--navy-dark);--tip-bg:var(--navy-dark);--tip-fg:#fff;
}
:global([data-theme="dark"]){
  --bg:#0B111E;--bg-2:#111826;--bg-3:#1A2438;--surface:#131C2E;
  --text-p:#E8EDF5;--text-s:#6A7FA0;--border:rgba(255,255,255,.08);
  --card-bg:#131C2E;--input-bg:#1A2438;--input-border:rgba(255,255,255,.1);--input-text:#E8EDF5;
  --nav-bg:#080F1C;--shadow:rgba(0,0,0,.3);--shadow-h:rgba(0,0,0,.5);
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
:global([data-theme="dark"]) .btn-book:hover{background:rgba(255,255,255,.08)}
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
:global([data-theme="dark"]) .amen{--check:#4A90E2}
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
/* ── Country pills (from properties_international.html) ── */
.country-row{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:2px 0}
.country-row::-webkit-scrollbar{display:none}
.country-pill{font-size:12px;padding:5px 14px;border-radius:40px;border:1px solid var(--border);background:none;color:var(--text-s);cursor:pointer;white-space:nowrap;transition:all .2s;font-family:'DM Sans',sans-serif;flex-shrink:0;display:flex;align-items:center;gap:6px}
.country-pill:hover{border-color:var(--navy-dark);color:var(--text-p)}
:global([data-theme="dark"]) .country-pill:hover{border-color:var(--blue-bright)}
.country-pill.active{background:var(--navy-dark);color:#fff;border-color:var(--navy-dark)}
.country-pill i{font-style:normal;opacity:.6;font-size:11px}
.cp-flag{font-size:14px;line-height:1}
/* ── Currency bar (from properties_international.html) ── */
.cur-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 14px;margin-bottom:16px;border-radius:12px;background:rgba(212,174,58,.06);border:1px solid rgba(212,174,58,.15);font-size:12px;color:var(--text-s)}
.cn-icon{width:6px;height:6px;border-radius:50%;background:var(--gold);flex-shrink:0}
.cn-sel{background:none;border:none;border-bottom:1px solid var(--gold);color:var(--gold);font-size:12px;font-family:'DM Sans',sans-serif;cursor:pointer;padding:0 2px;outline:none;max-width:100%}
.cn-sel option{background:var(--input-bg);color:var(--input-text)}
.pcard-fx{font-size:12px;color:var(--text-s);margin-bottom:10px}
/* ── Favourite button ── */
.pcard-fav{position:absolute;right:12px;bottom:12px;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(6,14,28,.5);border:1px solid rgba(255,255,255,.22);color:#fff;cursor:pointer;transition:transform .15s,background .2s}
.pcard-fav:hover{transform:scale(1.08);background:rgba(6,14,28,.7)}
.pcard-fav svg{transition:fill .2s,stroke .2s}
.pcard-fav[aria-pressed="true"] svg{fill:var(--ember);stroke:var(--ember)}

/* ── Boosted listings section ── */
.bsec{background:var(--bg-2);border:1px solid var(--border);border-radius:20px;padding:24px 24px 16px;margin-top:28px;min-width:0;max-width:100%}
.eyebrow{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--navy-accent)}
[data-theme="dark"] .eyebrow{color:#8DAACC}
.eyebrow i{width:6px;height:6px;border-radius:50%;background:var(--gold)}
.view-more{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:500;color:var(--blue-link);white-space:nowrap;text-decoration:none;transition:gap .2s}
.view-more:hover{gap:10px;text-decoration:underline}
[data-theme="dark"] .view-more{color:var(--blue-bright)}
.bscroll{display:flex;gap:16px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x proximity;scroll-behavior:smooth;padding:8px 2px 18px;margin:0 -2px;scrollbar-width:thin;scrollbar-color:var(--border) transparent}
.bcard{flex:0 0 272px;scroll-snap-align:start;min-width:0}
.bcard .pcard{height:100%}
.bcard .pcard-img{height:164px}
.bcard .pcard-actions{display:none}
.bcard .pcard-meta{margin-bottom:0}
.arrow-btn{width:36px;height:36px;border-radius:50%;border:1px solid var(--border);background:var(--surface);color:var(--text-p);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:border-color .2s}
.arrow-btn:hover{border-color:var(--blue-bright)}
</style>