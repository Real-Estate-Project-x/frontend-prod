<!--
  NigeriaSearchBar.svelte — Blupodd Nigeria listings search bar + "More filters" drawer.

  Usage:
    <script lang="ts">
      import SearchBar, { type SearchFilters } from '$lib/components/NigeriaSearchBar.svelte';
      const search = (f: SearchFilters) => goto(`/listings?${toQuery(f)}`);
    </script>
    <SearchBar onsearch={search} />

  Theming: tokens are scoped to the component; dark mode follows an ancestor
  `[data-theme="dark"]` (same switch as the Blupodd site).
-->
<script module lang="ts">
	export type NumberRange = [min: number, max: number];
	export type Coordinates = [lat: number, lng: number];
	export type Purpose = '' | 'SALE' | 'RENT';

	/** Complete search payload emitted by `onsearch`. */
	export interface SearchFilters {
		/** Free-text query. */
		q: string;
		/** Minimum bedrooms (0 = any). */
		beds: number;
		/** Minimum toilets (0 = any). */
		toilets: number;
		/** [min, max] in ₦. A max equal to SEARCH_LIMITS.price means "no upper bound". */
		price: NumberRange;
		/** [min, max] in m². A max equal to SEARCH_LIMITS.size means "no upper bound". */
		size: NumberRange;
		/** [min, max] broadband in Mbps. A max equal to SEARCH_LIMITS.bb means "no upper bound". */
		bb: NumberRange;
		purpose: Purpose;
		/** Property type key ('' = any). */
		type: string;
		/** Agency value ('' = all). */
		agency: string;
		/** Only listings with virtual tours. */
		vt: boolean;
		/** Only boosted listings. */
		boosted: boolean;
		/** Selected amenity names. */
		amen: string[];
		/** Fixed by the `country` prop (no selector in the UI). */
		country: string;
		/** '' = all states. */
		state: string;
		/** '' = all cities. */
		city: string;
		/** "Search near" radius in km (0 = any distance). */
		km: number;
		/** Text typed in "Search near", or 'My location'. */
		origin: string;
		/** Resolved [lat, lng] of `origin`, when known (geolocation or `geocode` prop). */
		coords: Coordinates | null;
	}

	export interface Agency {
		value: string;
		label: string;
	}

	/** state → cities */
	export type Locations = Record<string, string[]>;

	export const SEARCH_LIMITS = { price: 5e8, size: 1000, bb: 500 } as const;

	const DEFAULT_AMENITIES = [
		'Generator',
		'Borehole',
		'Gated Estate',
		'CCTV',
		'Secure Parking',
		'Fibre-Ready',
		'Fenced Compound',
		'Serviced Apartment',
		'Waste Disposal'
	];

	const DEFAULT_TYPES: Record<string, string> = {
		apartment: 'Apartment / Flat',
		duplex: 'Duplex',
		detached: 'Detached House',
		semi: 'Semi-Detached House',
		terrace: 'Terrace House',
		bungalow: 'Bungalow',
		land: 'Land',
		commercial: 'Commercial Property'
	};

	const DEFAULT_AGENCIES: Agency[] = [
		'Rivers Realty',
		'Lekki Gate Properties',
		'Capital Estates Abuja',
		'Enugu Heritage Realty',
		'Western Heritage Realty'
	].map((label, i) => ({ value: String(i + 1), label }));

	const DEFAULT_LOCATIONS: Locations = {
		Lagos: ['Lekki', 'Ikeja', 'Victoria Island', 'Ikoyi', 'Surulere', 'Ikorodu'],
		FCT: ['Abuja', 'Kubwa', 'Lugbe'],
		Rivers: ['Port Harcourt', 'Obio-Akpor'],
		Ogun: ['Abeokuta', 'Ota'],
		Oyo: ['Ibadan'],
		Enugu: ['Enugu', 'Nsukka'],
		Anambra: ['Awka', 'Onitsha', 'Nnewi'],
		Delta: ['Asaba', 'Warri'],
		Edo: ['Benin City'],
		'Akwa Ibom': ['Uyo'],
		Imo: ['Owerri'],
		Abia: ['Aba', 'Umuahia'],
		Kano: ['Kano'],
		Kaduna: ['Kaduna'],
		'Cross River': ['Calabar'],
		Bayelsa: ['Yenagoa']
	};

	const fmtPrice = (v: number) =>
		'₦' +
		(v >= 1e6
			? +(v / 1e6).toFixed(1) + 'M'
			: v >= 1e3
				? Math.round(v / 1e3) + 'K'
				: v);

	const RANGES = {
		price: {
			label: 'Price range (rent per year)',
			min: 0,
			max: SEARCH_LIMITS.price,
			step: 100000,
			fmt: fmtPrice
		},
		size: {
			label: 'Floor size',
			min: 0,
			max: SEARCH_LIMITS.size,
			step: 10,
			fmt: (v: number) => v + ' m²'
		},
		bb: {
			label: 'Broadband speed',
			min: 0,
			max: SEARCH_LIMITS.bb,
			step: 10,
			fmt: (v: number) => v + ' Mbps'
		}
	};

	type RangeKey = keyof typeof RANGES;

	const COUNTS = [0, 1, 2, 3, 4, 5];
	const PURPOSES: [Purpose, string][] = [
		['', 'Any'],
		['SALE', 'Sale'],
		['RENT', 'Rent']
	];

	const pos = (k: RangeKey, v: number) =>
		((v - RANGES[k].min) / (RANGES[k].max - RANGES[k].min)) * 100;

	const at = (k: RangeKey, v: number) =>
		`calc(${pos(k, v)}% + ${9 - pos(k, v) * 0.18}px)`;

	const limited = (k: RangeKey, [lo, hi]: NumberRange) =>
		lo > RANGES[k].min || hi < RANGES[k].max;
</script>

<script lang="ts">
	interface Props {
		/** Fired with the full payload when the user presses Search / "Show N properties" / Enter. */
		onsearch: (filters: SearchFilters) => void;

		/** Optional: fired whenever any control changes (use it to compute `resultCount`). */
		onchange?: (draft: SearchFilters) => void;

		/** Optional live result count shown on the drawer's apply button. */
		resultCount?: number;

		/** Optional resolver for the "Search near" text (return null if unknown). */
		geocode?: (query: string) => Coordinates | null;

		amenities?: string[];

		/** key → label */
		propertyTypes?: Record<string, string>;

		agencies?: Agency[];

		/** state → cities */
		locations?: Locations;

		/** Optional listing counts per state. */
		stateCounts?: Record<string, number>;

		/** Optional listing counts per state and city. */
		cityCounts?: Record<string, Record<string, number>>;

		/** Country sent with every search. Fixed; there is no country selector. */
		country?: string;
	}

	let {
		onsearch,
		onchange,
		resultCount,
		geocode,
		amenities = DEFAULT_AMENITIES,
		propertyTypes = DEFAULT_TYPES,
		agencies = DEFAULT_AGENCIES,
		locations = DEFAULT_LOCATIONS,
		stateCounts = {},
		cityCounts = {},
		country = 'Nigeria'
	}: Props = $props();

	const uid = $props.id();

	const blank = (): SearchFilters => ({
		q: '',
		beds: 0,
		toilets: 0,
		price: [0, SEARCH_LIMITS.price],
		size: [0, SEARCH_LIMITS.size],
		bb: [0, SEARCH_LIMITS.bb],
		purpose: '',
		type: '',
		agency: '',
		vt: false,
		boosted: false,
		amen: [],
		country,
		state: '',
		city: '',
		km: 0,
		origin: '',
		coords: null
	});

	/** `draft` is what the controls show; `applied` is the last emitted search. */
	let draft = $state<SearchFilters>(blank());
	let applied = $state.raw<SearchFilters>(blank());

	let dlg: HTMLDialogElement;
	let priceEl: HTMLDetailsElement;
	let priceOpen = $state(false);
	let locError = $state('');

	const states = $derived(Object.keys(locations));

	const cities = $derived(locations[draft.state] ?? []);

	/** States sorted by listing count, with alphabetical fallback. */
	const sortedStates = $derived(
		Object.keys(locations).sort(
			(a, b) =>
				(stateCounts[b] ?? 0) - (stateCounts[a] ?? 0) ||
				a.localeCompare(b)
		)
	);

	/** Cities for the currently applied state. */
	const currentCities = $derived(
		locations[applied.state] ?? []
	);

	/** City counts for the currently applied state. */
	const currentCityCounts = $derived(
		cityCounts[applied.state] ?? {}
	);

	const priceLabel = $derived(
		limited('price', draft.price)
			? `${RANGES.price.fmt(draft.price[0])}–${RANGES.price.fmt(draft.price[1])}${draft.price[1] >= RANGES.price.max ? '+' : ''}`
			: 'Price'
	);

	const locNote = $derived(
		locError ||
			(draft.km && !draft.coords
				? 'Use “Use my location”, or enter an area we can locate, to filter by distance.'
				: '')
	);

	/** Number of active filters living inside the drawer. */
	const moreCount = $derived(
		[
			limited('size', applied.size),
			limited('bb', applied.bb),
			applied.purpose,
			applied.type,
			applied.agency,
			applied.vt,
			applied.boosted,
			applied.state,
			applied.city,
			applied.km
		].filter(Boolean).length + applied.amen.length
	);

	$effect(() => {
		onchange?.($state.snapshot(draft) as SearchFilters);
	});

	function apply() {
		applied = $state.snapshot(draft) as SearchFilters;
		dlg.close();
		onsearch(applied);
	}

	/**
	 * Select a state/city from the location tabs.
	 * This immediately updates the applied filters and emits onsearch.
	 */
	function selectLocation(state: string, city = '') {
		draft.state = state;
		draft.city = city;

		applied = $state.snapshot(draft) as SearchFilters;

		onsearch(applied);
	}

	function slide(key: RangeKey, i: 0 | 1, e: Event) {
		const input = e.currentTarget as HTMLInputElement;
		const r = draft[key];

		r[i] = i === 0 ? Math.min(+input.value, r[1]) : Math.max(+input.value, r[0]);

		input.value = String(r[i]);
	}

	function setOrigin(e: Event) {
		draft.origin = (e.currentTarget as HTMLInputElement).value;
		locError = '';
		draft.coords = geocode?.(draft.origin) ?? null;

		if (draft.coords && !draft.km) draft.km = 10;
	}

	function useMyLocation() {
		if (!navigator.geolocation) {
			locError = 'Location is not supported in this browser.';
			return;
		}

		navigator.geolocation.getCurrentPosition(
			(p) => {
				locError = '';
				draft.coords = [p.coords.latitude, p.coords.longitude];
				draft.origin = 'My location';
				draft.km ||= 15;
			},
			() => (locError = 'Location access was blocked. Allow it in your browser, or try again.')
		);
	}
</script>

<svelte:head>
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=DM+Sans:wght@300;400;500&display=swap"
	/>
</svelte:head>

<svelte:window
	onclick={(e) => {
		if (priceOpen && !priceEl.contains(e.target as Node)) priceOpen = false;
	}}
/>

{#snippet range(key: RangeKey)}
	{@const r = RANGES[key]}
	{@const [lo, hi] = draft[key]}

	<div>
		<span class="lb flush">{r.label}</span>

		<div class="rgw">
			<div class="rg">
				<div class="rg-tr">
					<i style:left="{pos(key, lo)}%" style:right="{100 - pos(key, hi)}%"></i>
				</div>

				<b class="tip" style:left={at(key, lo)}>{r.fmt(lo)}</b>
				<b class="tip" style:left={at(key, hi)}>{r.fmt(hi)}{hi >= r.max ? '+' : ''}</b>

				<input
					type="range"
					min={r.min}
					max={r.max}
					step={r.step}
					value={lo}
					aria-label="Minimum {r.label.toLowerCase()}"
					style:z-index={pos(key, lo) > 50 ? 2 : 1}
					oninput={(e) => slide(key, 0, e)}
				/>

				<input
					type="range"
					min={r.min}
					max={r.max}
					step={r.step}
					value={hi}
					aria-label="Maximum {r.label.toLowerCase()}"
					oninput={(e) => slide(key, 1, e)}
				/>
			</div>

			<div class="ends">
				<span>{r.fmt(r.min)}</span>
				<span>{r.fmt(r.max)}+</span>
			</div>
		</div>
	</div>
{/snippet}

<div class="sb">
	<!-- State / city navigation -->
	<div class="location-nav" aria-label="Browse properties by location">
		<div class="loc-row" role="navigation" aria-label="Browse by state">
			<button
				type="button"
				class="loc-pill"
				aria-pressed={!applied.state}
				onclick={() => selectLocation('')}
			>
				All Nigeria
			</button>

			{#each sortedStates as s}
				<button
					type="button"
					class="loc-pill"
					aria-pressed={applied.state === s && !applied.city}
					onclick={() => selectLocation(s)}
				>
					{s}

					{#if stateCounts[s] !== undefined}
						<i>{stateCounts[s]}</i>
					{/if}
				</button>
			{/each}
		</div>

		{#if applied.state}
			<div class="loc-row sub" role="navigation" aria-label="Browse by city">
				<button
					type="button"
					class="loc-pill"
					aria-pressed={!applied.city}
					onclick={() => selectLocation(applied.state)}
				>
					All {applied.state}
				</button>

				{#each currentCities as c}
					<button
						type="button"
						class="loc-pill"
						aria-pressed={applied.city === c}
						onclick={() => selectLocation(applied.state, c)}
					>
						{c}

						{#if currentCityCounts[c] !== undefined}
							<i>{currentCityCounts[c]}</i>
						{/if}
					</button>
				{/each}
			</div>
		{/if}
	</div>

	<!-- Search bar -->
	<div class="bar" role="search">
		<label class="ctl search">
			<svg
				width="16"
				height="16"
				viewBox="0 0 16 16"
				fill="none"
				class="noshrink icon-muted"
			>
				<circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.5" />
				<path d="M11 11l3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
			</svg>

			<input
				type="search"
				bind:value={draft.q}
				placeholder="Search properties, locations, neighbourhoods..."
				aria-label="Search"
				onkeydown={(e) => e.key === 'Enter' && apply()}
			/>
		</label>

		<details class="dd cell" bind:open={priceOpen} bind:this={priceEl}>
			<summary class="ctl">
				<span class="truncate">{priceLabel}</span>

				<svg
					width="10"
					height="6"
					fill="none"
					stroke="#8C8070"
					stroke-width="1.5"
					class="noshrink"
				>
					<path d="m1 1 4 4 4-4" />
				</svg>
			</summary>

			<div class="dd-p">
				{@render range('price')}
			</div>
		</details>

		<select class="ctl cell" bind:value={draft.beds} aria-label="Bedrooms">
			{#each COUNTS as n}
				<option value={n}>{n ? `${n}+ beds` : 'Any beds'}</option>
			{/each}
		</select>

		<select class="ctl cell" bind:value={draft.toilets} aria-label="Toilets">
			{#each COUNTS as n}
				<option value={n}>{n ? `${n}+ toilets` : 'Any toilets'}</option>
			{/each}
		</select>

		<button
			type="button"
			class="ctl half more"
			aria-haspopup="dialog"
			onclick={() => dlg.showModal()}
		>
			<svg
				width="15"
				height="15"
				viewBox="0 0 16 16"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="round"
				class="more-ico"
			>
				<path d="M2 4h12M2 8h12M2 12h12" />
				<circle cx="5" cy="4" r="1.6" fill="var(--input-bg)" />
				<circle cx="11" cy="8" r="1.6" fill="var(--input-bg)" />
				<circle cx="6" cy="12" r="1.6" fill="var(--input-bg)" />
			</svg>

			More filters{#if moreCount}<span class="badge">{moreCount}</span>{/if}
		</button>

		<button type="button" class="btn-primary half" onclick={apply}>Search</button>
	</div>

	<div id="chips" class="flex flex-wrap items-center gap-2 mt-3 empty:hidden">
		<span class="chip">Ogun<button data-x="state" aria-label="Remove Ogun">×</button></span><button class="link" data-x="*">Clear all</button>
	</div>

	<!-- More filters drawer -->
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
	<dialog
		bind:this={dlg}
		aria-labelledby="{uid}-title"
		onclick={(e) => {
			if (e.target === dlg) dlg.close();
		}}
	>
		<div class="dlg-h">
			<h2 id="{uid}-title">More filters</h2>

			<button
				type="button"
				class="btn-ghost close"
				aria-label="Close filters"
				onclick={() => dlg.close()}
			>
				✕
			</button>
		</div>

		<div class="dlg-b">
			<section class="fs">
				<h3 class="amen-h">Location &amp; distance</h3>

				<div class="grid2">
					<label>
						<span class="lb">State</span>

						<select
							class="ctl full"
							bind:value={draft.state}
							onchange={() => (draft.city = '')}
						>
							<option value="">All states</option>

							{#each states as s}
								<option value={s}>{s}</option>
							{/each}
						</select>
					</label>

					<label>
						<span class="lb">City</span>

						<select class="ctl full" bind:value={draft.city} disabled={!draft.state}>
							<option value="">All cities</option>

							{#each cities as c}
								<option value={c}>{c}</option>
							{/each}
						</select>
					</label>
				</div>

				<div>
					<span class="lb">Search near</span>

					<div class="row">
						<label class="ctl grow1">
							<input
								value={draft.origin}
								oninput={setOrigin}
								placeholder="e.g. Ugwuaji Road, Enugu"
								aria-label="Origin"
							/>
						</label>

						<button type="button" class="btn-ghost" onclick={useMyLocation}>
							Use my location
						</button>
					</div>
				</div>

				<div>
					<label class="lb" for="{uid}-km">
						Within <b>{draft.km ? draft.km + ' km' : 'any distance'}</b>
					</label>

					<input
						id="{uid}-km"
						type="range"
						class="km"
						min="0"
						max="100"
						step="5"
						bind:value={draft.km}
					/>
				</div>

				<p class="note">{locNote}</p>
			</section>

			<section class="fs">
				<h3 class="amen-h">Property details</h3>

				<div class="seg" role="radiogroup" aria-label="Listing purpose">
					{#each PURPOSES as [value, label]}
						<label>
							<input type="radio" name="{uid}-purpose" {value} bind:group={draft.purpose} />
							<span>{label}</span>
						</label>
					{/each}
				</div>

				<label>
					<span class="lb">Property type</span>

					<select class="ctl full" bind:value={draft.type}>
						<option value="">Any type</option>

						{#each Object.entries(propertyTypes) as [value, label]}
							<option {value}>{label}</option>
						{/each}
					</select>
				</label>

				{@render range('size')}
			</section>

			<section class="fs">
				<h3 class="amen-h">Amenities</h3>

				<div class="amen">
					{#each amenities as a}
						<label class="chk">
							<input type="checkbox" value={a} bind:group={draft.amen} />
							{a}
						</label>
					{/each}
				</div>
			</section>

			<section class="fs">
				<h3 class="amen-h">Internet &amp; virtual tour</h3>

				{@render range('bb')}

				<label class="chk">
					<input type="checkbox" bind:checked={draft.vt} />
					Only show properties with virtual tours
				</label>
			</section>

			<section class="fs">
				<h3 class="amen-h">Agency &amp; listing preferences</h3>

				<label>
					<span class="lb">Agency</span>

					<select class="ctl full" bind:value={draft.agency}>
						<option value="">All agencies</option>

						{#each agencies as a}
							<option value={a.value}>{a.label}</option>
						{/each}
					</select>
				</label>

				<label class="chk">
					<input type="checkbox" bind:checked={draft.boosted} />
					Show boosted listings only
				</label>
			</section>
		</div>

		<div class="dlg-f">
			<button type="button" class="btn-ghost" onclick={() => (draft = blank())}>
				Clear all
			</button>

			<button type="button" class="btn-primary grow1" onclick={apply}>
				{resultCount === undefined
					? 'Show results'
					: `Show ${resultCount} ${resultCount === 1 ? 'property' : 'properties'}`}
			</button>
		</div>
	</dialog>
</div>

<style>
	/* ── Tokens (light) ── */
	.sb {
		--navy-dark: #0a2463;
		--navy-accent: #4a70a0;
		--blue-bright: #4a90e2;
		--blue-link: #1a6ade;
		--ember: #c06035;
		--ember-deep: #5c2416;
		--gold: #d4ae3a;
		--bg-3: #ede7dc;
		--surface: #fff;
		--text-p: #0a2463;
		--text-s: #8c8070;
		--border: #ede7dc;
		--input-bg: #fff;
		--input-border: #ede7dc;
		--input-text: #0a2463;
		--shadow: rgba(10, 36, 99, 0.08);
		--shadow-h: rgba(10, 36, 99, 0.15);
		--sel: #0a2463;
		--tip-bg: #0a2463;
		--tip-fg: #fff;

		font-family: 'DM Sans', sans-serif;
		color: var(--text-p);
		line-height: 1.5;
	}

	/* ── Tokens (dark) ── */
	:global([data-theme='dark']) .sb {
		--bg-3: #1a2438;
		--surface: #131c2e;
		--text-p: #e8edf5;
		--text-s: #6a7fa0;
		--border: rgba(255, 255, 255, 0.08);
		--input-bg: #1a2438;
		--input-border: rgba(255, 255, 255, 0.1);
		--input-text: #e8edf5;
		--shadow: rgba(0, 0, 0, 0.3);
		--shadow-h: rgba(0, 0, 0, 0.5);
		--sel: #2e5480;
		--tip-bg: #e8edf5;
		--tip-fg: #0a2463;
	}

	/* ── Minimal reset ── */
	:global(.sb, .sb *) {
		box-sizing: border-box;
	}

	:global(:where(.sb) :where(h2, h3, p, button, input, select)) {
		margin: 0;
	}

	.sb :global(:focus-visible) {
		outline: 2px solid var(--blue-link);
		outline-offset: 2px;
	}

	/* ── State / city navigation ── */
	.location-nav {
		display: grid;
		gap: 8px;
		margin-bottom: 16px;
		min-width: 0;
	}

	/* ===== */
	.loc-row{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:2px 0}
	.loc-row[hidden]{display:none}
	.loc-row::-webkit-scrollbar{display:none}
	.loc-pill{font:400 12px 'DM Sans',sans-serif;padding:6px 14px;border-radius:40px;border:1px solid var(--border);background:none;color:var(--text-s);cursor:pointer;white-space:nowrap;flex-shrink:0;transition:all .2s}
	.loc-pill:hover{border-color:var(--navy-dark);color:var(--text-p)}
	[data-theme="dark"] .loc-pill:hover{border-color:var(--blue-bright)}
	.loc-pill[aria-pressed="true"]{background:var(--navy-dark);color:#fff;border-color:var(--navy-dark)}
	.loc-pill i{font-style:normal;opacity:.6;margin-left:6px;font-size:11px}
	.loc-row.sub .loc-pill{padding:4px 12px;font-size:11.5px}

	/* ── Chips, results ── */
	.chip{display:inline-flex;align-items:center;gap:6px;font-size:12px;padding:5px 6px 5px 12px;border-radius:20px;border:1px solid var(--border);background:var(--surface)}
	.chip button{width:18px;height:18px;border-radius:50%;line-height:1;color:var(--text-s);cursor:pointer}
	.chip button:hover{background:var(--bg-3);color:var(--text-p)}
	.link{font-size:12px;color:var(--ember);text-decoration:underline;cursor:pointer}
	.empty{grid-column:1/-1;text-align:center;padding:64px 16px;color:var(--text-s);font-size:14px}

	:global([data-theme='dark']) .loc-pill:hover {
		border-color: var(--blue-bright);
	}

	:global([data-theme='dark']) .loc-pill[aria-pressed='true'] {
		background: var(--sel);
		border-color: var(--sel);
		color: #fff;
	}

	/* ── Search bar ── */
	.bar {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 16px;
		padding: 10px;
		box-shadow: 0 4px 24px var(--shadow);
	}

	.search {
		gap: 8px;
		flex: 0 1 100%;
	}

	.cell {
		flex: 1 1 30%;
	}

	.half {
		flex: 1 1 45%;
	}

	@media (min-width: 768px) {
		.bar {
			flex-wrap: nowrap;
		}

		.search {
			flex: 1 1 auto;
		}

		.cell,
		.half {
			flex: 0 1 auto;
		}
	}

	.ctl {
		display: flex;
		align-items: center;
		height: 44px;
		min-width: 0;
		background: var(--input-bg);
		border: 1px solid var(--input-border);
		border-radius: 10px;
		padding: 0 14px;
		font: 13px 'DM Sans', sans-serif;
		color: var(--input-text);
		outline: none;
		cursor: pointer;
		transition: border-color 0.2s;
	}

	.ctl:focus,
	.ctl:focus-within,
	.dd[open] > summary {
		border-color: var(--blue-link);
	}

	.ctl input {
		flex: 1;
		min-width: 0;
		background: none;
		border: 0;
		outline: 0;
		font: inherit;
		color: inherit;
		cursor: text;
	}

	.ctl input::placeholder {
		color: var(--text-s);
	}

	select.ctl {
		display: block;
		appearance: none;
		padding-right: 30px;
		background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' fill='none' stroke='%238C8070' stroke-width='1.5'%3E%3Cpath d='m1 1 4 4 4-4'/%3E%3C/svg%3E");
		background-repeat: no-repeat;
		background-position: right 12px center;
	}

	select.ctl option {
		background: var(--input-bg);
		color: var(--input-text);
	}

	select.ctl:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.full {
		width: 100%;
	}

	.icon-muted {
		color: var(--text-s);
	}

	.noshrink {
		flex-shrink: 0;
	}

	.truncate {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.more {
		justify-content: center;
		font-weight: 500;
	}

	.more-ico {
		margin-right: 8px;
	}

	.badge {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 18px;
		height: 18px;
		margin-left: 8px;
		padding: 0 5px;
		border-radius: 9px;
		background: var(--ember);
		color: #fff;
		font-size: 11px;
	}

	.btn-primary {
		height: 44px;
		padding: 0 24px;
		border: 0;
		border-radius: 10px;
		background: var(--ember);
		color: #fff;
		font: 500 13px 'DM Sans', sans-serif;
		cursor: pointer;
		white-space: nowrap;
		transition: background 0.2s;
	}

	.btn-primary:hover {
		background: var(--ember-deep);
	}

	.btn-ghost {
		height: 44px;
		padding: 0 16px;
		border: 1px solid var(--input-border);
		border-radius: 10px;
		background: none;
		color: var(--text-p);
		font: 500 13px 'DM Sans', sans-serif;
		cursor: pointer;
		white-space: nowrap;
	}

	.btn-ghost:hover {
		border-color: var(--blue-link);
	}

	.btn-ghost.close {
		padding: 0 12px;
	}

	.grow1 {
		flex: 1;
	}

	/* ── Price dropdown ── */
	.dd {
		position: relative;
	}

	.dd > summary {
		list-style: none;
		justify-content: space-between;
		gap: 8px;
		white-space: nowrap;
		overflow: hidden;
	}

	.dd > summary::-webkit-details-marker {
		display: none;
	}

	.dd-p {
		position: absolute;
		z-index: 30;
		top: 50px;
		left: 0;
		width: min(340px, 86vw);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 14px;
		padding: 12px 18px 14px;
		box-shadow: 0 16px 48px var(--shadow-h);
	}

	/* ── Dual-handle slider ── */
	.rgw {
		padding: 0 14px;
	}

	.rg {
		position: relative;
		height: 24px;
		margin-top: 34px;
	}

	.rg-tr {
		position: absolute;
		left: 0;
		right: 0;
		top: 10px;
		height: 4px;
		border-radius: 2px;
		background: var(--bg-3);
	}

	.rg-tr i {
		position: absolute;
		top: 0;
		bottom: 0;
		background: var(--gold);
		border-radius: 2px;
	}

	.rg input {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 24px;
		margin: 0;
		appearance: none;
		-webkit-appearance: none;
		background: none;
		pointer-events: none;
	}

	.rg input::-webkit-slider-thumb {
		-webkit-appearance: none;
		pointer-events: auto;
		width: 18px;
		height: 18px;
		border-radius: 50%;
		background: var(--gold);
		border: 2px solid var(--surface);
		box-shadow: 0 1px 4px var(--shadow-h);
		cursor: grab;
	}

	.rg input::-moz-range-thumb {
		pointer-events: auto;
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background: var(--gold);
		border: 2px solid var(--surface);
		cursor: grab;
	}

	.rg input:focus-visible::-webkit-slider-thumb {
		outline: 2px solid var(--blue-link);
		outline-offset: 2px;
	}

	.tip {
		position: absolute;
		top: -30px;
		transform: translateX(-50%);
		background: var(--tip-bg);
		color: var(--tip-fg);
		font-size: 11px;
		font-weight: 500;
		padding: 3px 7px;
		border-radius: 4px;
		white-space: nowrap;
		pointer-events: none;
	}

	.tip::after {
		content: '';
		position: absolute;
		left: 50%;
		bottom: -4px;
		margin-left: -4px;
		border: 4px solid transparent;
		border-bottom: 0;
		border-top-color: var(--tip-bg);
	}

	.ends {
		display: flex;
		justify-content: space-between;
		margin-top: 8px;
		font-size: 12px;
		line-height: 16px;
		color: var(--text-s);
	}

	.km {
		width: 100%;
		accent-color: var(--gold);
	}

	/* ── Filters drawer ── */
	dialog {
		border: 0;
		padding: 0;
		background: var(--surface);
		color: var(--text-p);
		margin: 0 0 0 auto;
		height: 100dvh;
		max-height: none;
		width: min(440px, 100%);
		max-width: 100%;
		border-left: 1px solid var(--border);
	}

	dialog[open] {
		display: flex;
		flex-direction: column;
	}

	dialog::backdrop {
		background: rgba(6, 14, 28, 0.55);
	}

	.dlg-h,
	.dlg-f {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 14px 20px;
	}

	.dlg-h {
		justify-content: space-between;
		border-bottom: 1px solid var(--border);
	}

	.dlg-h h2 {
		font-size: 18px;
		line-height: 28px;
		font-weight: 500;
	}

	.dlg-f {
		border-top: 1px solid var(--border);
		padding-bottom: max(14px, env(safe-area-inset-bottom));
	}

	.dlg-b {
		flex: 1;
		overflow-y: auto;
		padding: 0 20px;
	}

	.fs {
		padding: 18px 0;
		border-bottom: 1px solid var(--border);
		display: grid;
		gap: 12px;
	}

	.fs:last-child {
		border: 0;
	}

	.fs h3 {
		font-size: 14px;
		font-weight: 500;
	}

	.lb {
		display: block;
		font-size: 12px;
		color: var(--text-s);
		margin-bottom: 6px;
	}

	.lb.flush {
		margin: 0;
	}

	.lb b {
		color: var(--text-p);
	}

	.grid2 {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
	}

	.row {
		display: flex;
		gap: 8px;
	}

	.note {
		font-size: 12px;
		line-height: 16px;
		color: var(--text-s);
	}

	.chk {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 13px;
		cursor: pointer;
		min-height: 32px;
	}

	.chk input {
		accent-color: var(--blue-link);
		width: 16px;
		height: 16px;
		flex-shrink: 0;
	}

	/* Amenities card grid */
	.fs h3.amen-h {
		font-family: 'Cormorant Garamond', serif;
		font-size: 20px;
		font-weight: 600;
	}

	.amen {
		--check: var(--navy-dark);
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 8px;
	}

	:global([data-theme='dark']) .amen {
		--check: #4a90e2;
	}

	.amen .chk {
		gap: 10px;
		min-height: 44px;
		padding: 0 12px;
		border: 1px solid var(--input-border);
		border-radius: 10px;
		background: var(--input-bg);
		transition: border-color 0.2s;
	}

	.amen .chk:has(input:checked) {
		border-color: var(--navy-accent);
	}

	.amen .chk input {
		accent-color: var(--check);
		cursor: pointer;
	}

	@media (max-width: 400px) {
		.amen {
			grid-template-columns: 1fr;
		}
	}

	/* ── Purpose segmented control ── */
	.seg {
		display: flex;
		gap: 6px;
	}

	.seg label {
		position: relative;
		flex: 1;
	}

	.seg input {
		position: absolute;
		opacity: 0;
	}

	.seg span {
		display: block;
		text-align: center;
		padding: 10px;
		border: 1px solid var(--border);
		border-radius: 20px;
		font-size: 13px;
		cursor: pointer;
	}

	.seg input:checked + span {
		background: var(--sel);
		color: #fff;
		border-color: var(--sel);
	}

	.seg input:focus-visible + span {
		outline: 2px solid var(--blue-link);
		outline-offset: 2px;
	}
</style>