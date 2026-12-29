<script lang="ts">
  import { AxiosError } from "axios";
  import { page } from "$app/stores";
  import { goto } from "$app/navigation";
  import type { PageData } from "./$types";
  import { ApiRequests } from "$lib/api/api.request";
  import { notifications } from "$lib/stores/notification.svelte";
  import Pagination from "$lib/components/shared/Pagination.svelte";
  import AgencySidebar from "$lib/components/shared/AgencySidebar.svelte";
  import { ListingFor } from "$lib/utils/constant";
  import {
    cleanObject,
    currencyFormatter,
    formatCompactNumber,
    formatDate,
    getErrorMessage,
    getInitials,
    translateTimePeriod,
  } from "$lib/utils";


   type PageFilter = {
    searchTerm: string;
    isBoosted: boolean | string;
  };

   let filter = $state<PageFilter>({
    searchTerm: "",
    isBoosted: "",
  });
  let { data }: { data: PageData } = $props();
  const user = $derived(data.user.data);
  const fullName = $derived(`${user.firstName} ${user.lastName}`);
  const areListingsAvailable = $derived(data.areListingsAvailable);
  let listings = $state<any[]>(data.listings?.data ?? []);
  let paginationControl = $state(data.listings?.paginationControl);
  let selectedPageSize = $state(12);

  console.log({areListingsAvailable})

   const setFilterField =  <K extends keyof PageFilter>(field: K, value: PageFilter[K]) => {
		filter[field] = value;

		// refetch data based on user filter
		setTimeout(() => fetchListings(1, selectedPageSize, cleanObject(filter, false)), 700);
    }

  const findCoverImage = (listing: any) =>
    listing.mediaItems?.find((m: any) => m.type === "PHOTO")?.upload?.url;

  const fetchListings = async (
    pageNumber = 1, 
    pageSize = 12, 
    filter = {}
  ) => {
    const userId = $page.params.userId;
    if (!userId) return;

    const result = await new ApiRequests().findListingsByPoster(userId, {
      pageSize,
      pageNumber,
      ...filter,
    });

    if (result.data.success) {
      listings = result.data.data;
      paginationControl = result.data.paginationControl;
    }
  };

  const handlePageChange = (page: number) => {
    fetchListings(page, selectedPageSize);
  };

  const handlePerPageChange = (size: number) => {
    selectedPageSize = size;
    fetchListings(1, size);
  };

  const archiveListing = async (listingId: string) => {
    try {
      const result = await new ApiRequests().archiveListing(listingId);
      if (result.data.success) {
        const message = result.data.message ?? "Listing taken down";
        notifications.success(message);
        setTimeout(() => location.reload(), 6000);
        return;
      }
    } catch (ex) {
      if (ex instanceof AxiosError) {
        const message = getErrorMessage(ex);
        notifications.error(message, {
          title: "Error",
          duration: 6000,
        });
      }
      console.error(ex);
      return;
    }
  };

  const boostListing = (listingId: string) => {};
</script>
<!-- ══ LAYOUT SHELL ══ -->
<div class="flex pt-[68px] min-h-screen">
<AgencySidebar />

<main class="flex-1 min-w-0 overflow-x-hidden">

  <!-- PAGE HEADER -->
  <div class="bg-navy-dark dark:bg-[#080F1C] px-5 sm:px-6 lg:px-10 py-7 border-b border-white/[0.06] tt">
    <div class="max-w-[1200px] mx-auto">
      <nav aria-label="Breadcrumb" class="mb-4"><ol class="flex items-center flex-wrap gap-x-2 gap-y-1 list-none text-[11px] text-white/50">
        <li><a href="/agency" class="no-underline text-white/50 hover:text-white tt">Dashboard</a></li><li aria-hidden="true">/</li>
        <li><a href="/agency/sub-agents" class="no-underline text-white/50 hover:text-white tt">Sub-Agents</a></li><li aria-hidden="true">/</li>
        <li class="text-white font-medium" aria-current="page">Listings</li>
      </ol></nav>
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div class="min-w-0">
          <h1 class="font-display font-light text-white leading-[1.05]" style="font-size:clamp(26px,3.5vw,40px)">Sub-agent <em class="italic text-blue-bright">listings.</em></h1>
          <p class="text-[13px] font-light text-white/50 mt-2">Every property your sub-agents have uploaded, boosted and regular.</p>
        </div>
        <a href="/agency/sub-agents" class="flex items-center justify-center gap-1.5 text-[13px] font-medium text-white bg-white/[.08] hover:bg-white/15 border border-white/15 px-6 py-2.5 rounded-full tt no-underline flex-shrink-0">
          <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M9 2L4 7l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Back to sub-agents
        </a>
      </div>
    </div>
  </div>

  <div class="px-5 sm:px-6 lg:px-10 py-6">
    <div class="max-w-[1200px] mx-auto">
        {#if user}
        <div id="listTop" class="scroll-mt-24 mb-3">
            <h2 class="font-display font-light text-[22px]">
                All listings <em class="italic text-blue-bright capitalize">{fullName}.</em>
            </h2>
        </div>
        {/if}
        
        {#if !areListingsAvailable}
        <!-- EMPTY STATE -->
        <div class="py-16 text-center empty-border rounded-2xl">
			<div class="w-14 h-14 rounded-2xl bg-chalk-2 dark:bg-white/[.05] flex items-center justify-center mx-auto mb-5">
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" class="text-chalk-muted dark:text-[#6A7FA0]"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path d="M9 22V12h6v10" /></svg>
			</div>
			<h3 class="font-display font-light text-navy-dark dark:text-blue-100 mb-2" style="font-size:22px">
                <span class="capitalize italic text-blue-bright">{fullName}</span> haven't added any <em class="italic">listings yet.</em>
            </h3>
			<p class="text-[13px] font-light text-chalk-muted dark:text-[#6A7FA0] max-w-[280px] mx-auto">Once they add a property, it will appear here to manage.</p>
		</div>
        {:else}
        <!-- CONTROLS -->
        <div class="space-y-3 mb-4">
            <div class="relative w-full">
                <svg class="absolute left-3.5 top-1/2 -translate-y-1/2 text-chalk-muted dark:text-[#6A7FA0] pointer-events-none" width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.4"/><path d="M11 11l3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
                <input id="Search_Term" 
                    bind:value={filter.searchTerm}
                    oninput={(e) => setFilterField('searchTerm', (e.target as HTMLInputElement).value)}
                    name="Search_Term" 
                    type="text" 
                    aria-label="Search listings" 
                    placeholder="Search title, location, price or sub-agent…" 
                    class="w-full bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.07] rounded-xl pl-9 pr-4 py-[10px] text-[13px] text-navy-dark dark:text-blue-100 placeholder-chalk-muted dark:placeholder-[#6A7FA0] outline-none focus:border-blue-bright/50 tt" 
                />
            </div>
            <div class="flex items-center gap-2 flex-wrap">
                <div class="flex gap-1.5 bg-chalk-2 dark:bg-[#1A2438] rounded-xl p-1" role="group" aria-label="Filter by listing type">
                <button type="button" 
                    data-filter="all" 
                    class:active={filter.isBoosted === ""}
                    onclick={(e) => setFilterField('isBoosted', "")}
                    class="ptab active text-[11px] font-medium px-3.5 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-chalk-muted dark:text-[#6A7FA0] tt">
                    All
                </button>
                <button type="button" 
                    class:active={filter.isBoosted === true}
                    onclick={(e) => setFilterField('isBoosted', true)}
                    data-filter="boosted" 
                    class="ptab text-[11px] font-medium px-3.5 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-chalk-muted dark:text-[#6A7FA0] tt">
                    Boosted
                </button>
                <button type="button" 
                    data-filter="regular" 
                    class:active={filter.isBoosted === false}
                    onclick={(e) => setFilterField('isBoosted', false)}
                    class="ptab text-[11px] font-medium px-3.5 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-chalk-muted dark:text-[#6A7FA0] tt">
                    Regular
                </button>
                </div>
            </div>
            <p id="resultsLabel" class="text-[13px] font-light text-chalk-muted dark:text-[#6A7FA0]">
                {paginationControl.totalCount ?? 0} listings
            </p>
        </div>
        {#if listings.length > 0}
        <div id="grid" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {#each listings as listing}
            {@const agent = listing.listingAgent}
            {@const agency = listing.agency}
            <div
                class="prop-card bg-white dark:bg-[#0D1422] border border-gold/50 dark:border-gold/30 rounded-2xl overflow-hidden tt"
            >
                <div class="h-[130px] relative sky-1">
                <img class="w-full h-full object-cover" 
                    alt={listing.title} 
                    src={findCoverImage(listing)} 
                />
                {#if listing.listingFor === ListingFor.SALE}
                <span
                    class="type-buy absolute top-2.5 left-2.5 text-[9px] font-semibold uppercase tracking-[.08em] px-2 py-[3px] rounded-full"
                >
                    Sale
                </span>
                {:else}
                <span
                    class="type-rent absolute top-2.5 left-2.5 text-[9px] font-semibold uppercase tracking-[.08em] px-2 py-[3px] rounded-full"
                >
                    Rent
                </span>
                {/if}

                {#if listing.isBoosted}
                <span
                    class="sp-boosted absolute top-2.5 right-2.5 text-[9px] font-semibold uppercase tracking-[.06em] px-2 py-[3px] rounded-full"
                >
                    Boosted
                </span>
                {:else}
                <span
                    class="sp-active absolute top-2.5 right-2.5 text-[9px] font-semibold uppercase tracking-[.06em] px-2 py-[3px] rounded-full"
                >
                    Active
                </span>
                {/if}

                {#if listing.hasVirtualTour}
                <span
                    class="type-virtual absolute top-2.5 left-2.5 text-[9px] font-semibold uppercase tracking-[.08em] px-2 py-[3px] rounded-full"
                >
                    Virtual
                </span>
                {/if}

                {#if listing.isBoosted}
                <span
                    class="absolute bottom-2 left-2.5 flex items-center gap-1 bg-gold/90 text-navy-deep text-[9px] font-semibold px-2 py-[3px] rounded-full"
                >
                    <svg width="8" height="8" viewBox="0 0 14 14" fill="none">
                    <path
                        d="M7 1l1.5 3.5 3.5.5-2.5 2.4.6 3.5L7 9.5l-3.1 1.4.6-3.5L2 5l3.5-.5z"
                        stroke="currentColor"
                        stroke-width="1.3"
                        stroke-linejoin="round"
                    ></path>
                    </svg>
                    Boosted
                </span>
                {/if}
                </div>

                <div class="p-4">
                <div
                    class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-snug mb-0.5"
                    style="font-size: 16px"
                >
                    {listing.priceCurrency} {currencyFormatter(listing.priceAmount)}/{translateTimePeriod(listing.paymentPeriod)}
                </div>

                <div
                    class="capitalize text-[12px] font-medium text-navy-dark dark:text-blue-100 truncate mb-0.5"
                >
                    {listing.title}
                </div>

                <div
                    class="capitalize text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate mb-3"
                >
                    {listing.address}
                </div>

                <div
                    class="flex items-center gap-3 text-[11px] text-chalk-muted dark:text-[#6A7FA0] pb-3 mb-3 border-b border-chalk-3 dark:border-white/[.06]"
                >
                    {#if listing.bedrooms}
                    <span>{listing.bedrooms}bd</span>
                    {/if}
                    {#if listing.toilets}
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>{listing.toilets}ba</span>
                    {/if}
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>{listing.sizeSqm}m²</span>
                </div>

                <div class="flex items-center gap-2 mb-3 min-w-0">
                    <div
                    class="w-5 h-5 rounded-full bg-navy-strong flex items-center justify-center text-[8px] font-medium text-white flex-shrink-0"
                    >
                    {getInitials(`${agent.firstName} ${agent.lastName}`)}
                    </div>

                    <span
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate"
                    >
                    By
                    {#if agent}
                    <span class="font-medium text-navy-dark dark:text-blue-100 capitalize">
                        {agent.firstName} {agent.lastName}
                    </span>
                    {:else}
                    <span class="font-medium text-navy-dark dark:text-blue-100 capitalize">
                        {agency.name}
                    </span>
                    {/if}
                    </span>
                </div>

                <div class="flex gap-4 mb-3">
                    <div class="text-center">
                    <div
                        class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-none"
                        style="font-size: 14px"
                    >
                        {formatCompactNumber(listing.viewCount)}
                    </div>
                    <div
                        class="text-[9px] text-chalk-muted dark:text-[#6A7FA0] uppercase tracking-[.08em] mt-0.5"
                    >
                        Views
                    </div>
                    </div>

                    <div class="text-center">
                    <div
                        class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-none"
                        style="font-size: 14px"
                    >
                        {formatCompactNumber(listing.enquiryCount)}
                    </div>
                    <div
                        class="text-[9px] text-chalk-muted dark:text-[#6A7FA0] uppercase tracking-[.08em] mt-0.5"
                    >
                        Enquiries
                    </div>
                    </div>

                    <div class="ml-auto text-right">
                    <div class="text-[10px] text-chalk-muted dark:text-[#6A7FA0]">
                        Updated
                    </div>
                    <div
                        class="text-[11px] font-medium text-navy-dark dark:text-blue-100"
                    >
                        {formatDate(listing.dateUpdated)}
                    </div>
                    </div>
                </div>

                <div class="flex gap-1.5">
                    <button
                    data-toast="Boost plans open here"
                    class="flex-1 py-2 text-[11px] font-medium text-gold bg-gold/10 hover:bg-gold/20 rounded-full border-none cursor-pointer tt"
                    >
                    ⭐ Boost
                    </button>

                    <button onclick={() => goto(`/agency/listings/edit/${listing.id}`)}
                        data-toast="Listing editor opens here"
                        class="flex-1 py-2 text-[11px] font-medium text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] hover:bg-chalk-3 rounded-full border-none cursor-pointer tt"
                    >
                    Edit
                    </button>

                    <button
                    onclick={() => archiveListing(listing.id)}
                    data-toast="Listing archived"
                    class="flex-1 py-2 text-[11px] font-medium text-ember bg-ember-light/40 hover:bg-ember-light rounded-full border-none cursor-pointer tt"
                    >
                    Archive
                    </button>
                </div>
                </div>
            </div>
            {/each}
        </div>

        <!-- PAGINATION -->
        {#if paginationControl}
        <Pagination
            currentPage={paginationControl.currentPage}
            pageSize={paginationControl.pageSize}
            totalCount={paginationControl.totalCount}
            totalPages={paginationControl.totalPages}
            hasNext={paginationControl.hasNext}
            hasPrevious={paginationControl.hasPrevious}
            onPageChange={handlePageChange}
            onPerPageChange={handlePerPageChange}
        />
        {/if}
        {:else}
        <!-- EMPTY STATE [AFTER SEARCH] -->
        <div id="empty" class="bg-white dark:bg-[#0D1422] border-2 border-dashed border-chalk-3 dark:border-white/[.08] rounded-2xl text-center px-6 py-14 tt">
        <div class="w-12 h-12 rounded-full bg-blue-bright/10 flex items-center justify-center mx-auto mb-4"><svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="9" cy="9" r="6" stroke="#4A90E2" stroke-width="1.4"/><path d="M14 14l4 4" stroke="#4A90E2" stroke-width="1.4" stroke-linecap="round"/></svg></div>
        <h3 id="emptyTitle" class="font-display font-light text-[22px] mb-1.5">No listings <em class="italic">found.</em></h3>
        <p id="emptyMsg" class="text-[13px] font-light text-chalk-muted dark:text-[#6A7FA0] max-w-[360px] mx-auto mb-5"></p>
        <button type="button" id="clearBtn" class="inline-flex items-center gap-2 text-[13px] font-medium text-white bg-ember hover:bg-ember-deep px-6 py-2.5 rounded-full tt cursor-pointer border-none">Clear search and filters</button>
        </div>
        {/if}
        {/if}
    </div>
  </div>

  </main>

</div>

<style>
.tt{transition:background-color .3s,color .3s,border-color .3s}
.num{font-feature-settings:"lnum" 1,"tnum" 1;font-variant-numeric:lining-nums tabular-nums}
.scrollbar-hide::-webkit-scrollbar{display:none}.scrollbar-hide{scrollbar-width:none}
@keyframes pulse-dot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}
.pulse-dot{animation:pulse-dot 2.2s infinite}
.sb-link.active{background:rgba(74,144,226,.12);color:#4A90E2;font-weight:500}
.sb-link:not(.active):hover{background:rgba(10,36,99,.05)}:global([data-theme="dark"]) .sb-link:not(.active):hover{background:rgba(255,255,255,.04)}
#sbOverlay{opacity:0;pointer-events:none;transition:opacity .3s}#sbOverlay.open{opacity:1;pointer-events:all}
#dashSb{transition:transform .3s cubic-bezier(.4,0,.2,1)}
.sp-active{background:#EFF3EE;color:#4A7848}:global([data-theme="dark"]) .sp-active{background:rgba(74,120,72,.2);color:#7DBF7A}
.sp-archived{background:#F5D5C5;color:#5C2416}:global([data-theme="dark"]) .sp-archived{background:rgba(192,96,53,.15);color:#EDBA9B}
.sp-taken{background:#E8EDF5;color:#1F3F6A}:global([data-theme="dark"]) .sp-taken{background:rgba(74,112,160,.15);color:#8DAACC}
.sp-boosted{background:#FBF6E9;color:#8A6A10}:global([data-theme="dark"]) .sp-boosted{background:rgba(212,174,58,.15);color:#D4AE3A}
.sp-draft{background:rgba(10,36,99,.06);color:#4A70A0}:global([data-theme="dark"]) .sp-draft{background:rgba(74,112,160,.1);color:#8DAACC}
.type-buy{background:rgba(192,96,53,.1);color:#C06035}:global([data-theme="dark"]) .type-buy{background:rgba(192,96,53,.15);color:#EDBA9B}
.type-rent{background:rgba(10,36,99,.07);color:#1F3F6A}:global([data-theme="dark"]) .type-rent{background:rgba(74,112,160,.15);color:#8DAACC}
.type-virtual{background:rgba(74,120,72,.1);color:#4A7848}:global([data-theme="dark"]) .type-virtual{background:rgba(74,120,72,.18);color:#7DBF7A}
.sky-1{background:linear-gradient(160deg,#0E2444 0%,#1F3F6A 55%,#4A70A0 100%)}
.sky-2{background:linear-gradient(160deg,#0A2463 0%,#0E2444 45%,#1F3F6A 100%)}
.sky-3{background:linear-gradient(155deg,#1F3F6A 0%,#4A70A0 60%,#8DAACC 100%)}
.sky-4{background:linear-gradient(160deg,#060E1C 0%,#0A2463 50%,#1F3F6A 100%)}
.sky-5{background:linear-gradient(160deg,#0E2444 0%,#1a3255 40%,#4A70A0 100%)}
.sky-6{background:linear-gradient(155deg,#0A2463 0%,#1F3F6A 55%,#4A70A0 100%)}
.prop-card{transition:transform .22s,box-shadow .22s,border-color .22s}
.prop-card:hover{transform:translateY(-2px);box-shadow:0 14px 40px rgba(10,36,99,.10)}
:global([data-theme="dark"]) .prop-card:hover{box-shadow:0 14px 40px rgba(0,0,0,.38)}
.pgbtn.active{background:#0A2463;color:white;border-color:#0A2463}
:global([data-theme="dark"]) .pgbtn.active{background:#4A90E2;border-color:#4A90E2}
.ptab.active{background:white;color:#0A2463;box-shadow:0 1px 4px rgba(10,36,99,.12)}
:global([data-theme="dark"]) .ptab.active{background:#131C2E;color:#E8EDF5}
:global([data-theme="dark"]) select option{background:#1A2438;color:#E8EDF5}
#toast{transition:opacity .3s,transform .3s}
</style>