<script lang="ts">
  import AgencySidebar from "$lib/components/shared/AgencySidebar.svelte";
  import type { PageData } from "./$types";

    let { data }: { data: PageData } = $props();
    let listings = $derived(data.listings.data);
	let paginationControl = $derived(data.listings.paginationControl);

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

        <div id="listTop" class="scroll-mt-24 mb-3">
            <h2 class="font-display font-light text-[22px]">All <em class="italic text-blue-bright">listings.</em></h2>
        </div>

        <!-- CONTROLS -->
        <div class="space-y-3 mb-4">
            <div class="relative w-full">
                <svg class="absolute left-3.5 top-1/2 -translate-y-1/2 text-chalk-muted dark:text-[#6A7FA0] pointer-events-none" width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.4"/><path d="M11 11l3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
                <input id="Search_Term" name="Search_Term" type="text" aria-label="Search listings" placeholder="Search title, location, price or sub-agent…" class="w-full bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.07] rounded-xl pl-9 pr-4 py-[10px] text-[13px] text-navy-dark dark:text-blue-100 placeholder-chalk-muted dark:placeholder-[#6A7FA0] outline-none focus:border-blue-bright/50 tt">
            </div>
            <div class="flex items-center gap-2 flex-wrap">
                <div class="flex gap-1.5 bg-chalk-2 dark:bg-[#1A2438] rounded-xl p-1" role="group" aria-label="Filter by listing type">
                <button type="button" data-filter="all" class="ptab active text-[11px] font-medium px-3.5 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-chalk-muted dark:text-[#6A7FA0] tt">All</button>
                <button type="button" data-filter="boosted" class="ptab text-[11px] font-medium px-3.5 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-chalk-muted dark:text-[#6A7FA0] tt">Boosted</button>
                <button type="button" data-filter="regular" class="ptab text-[11px] font-medium px-3.5 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-chalk-muted dark:text-[#6A7FA0] tt">Regular</button>
                </div>
            </div>
            <p id="resultsLabel" class="text-[13px] font-light text-chalk-muted dark:text-[#6A7FA0]">
                18 listings
            </p>
        </div>

        
        <div id="grid" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            <!-- Property 1: Boosted Sale -->
            <div
                class="prop-card bg-white dark:bg-[#0D1422] border border-gold/50 dark:border-gold/30 rounded-2xl overflow-hidden tt"
            >
                <div class="h-[130px] relative sky-1">
                <span
                    class="type-buy absolute top-2.5 left-2.5 text-[9px] font-semibold uppercase tracking-[.08em] px-2 py-[3px] rounded-full"
                >
                    Sale
                </span>

                <span
                    class="sp-boosted absolute top-2.5 right-2.5 text-[9px] font-semibold uppercase tracking-[.06em] px-2 py-[3px] rounded-full"
                >
                    Boosted
                </span>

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
                </div>

                <div class="p-4">
                <div
                    class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-snug mb-0.5"
                    style="font-size: 16px"
                >
                    ₦95M
                </div>

                <div
                    class="text-[12px] font-medium text-navy-dark dark:text-blue-100 truncate mb-0.5"
                >
                    3-Bed Duplex GRA Phase 2
                </div>

                <div
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate mb-3"
                >
                    GRA Phase 2, Port Harcourt
                </div>

                <div
                    class="flex items-center gap-3 text-[11px] text-chalk-muted dark:text-[#6A7FA0] pb-3 mb-3 border-b border-chalk-3 dark:border-white/[.06]"
                >
                    <span>3bd</span>
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>3ba</span>
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>185m²</span>
                </div>

                <div class="flex items-center gap-2 mb-3 min-w-0">
                    <div
                    class="w-5 h-5 rounded-full bg-navy-strong flex items-center justify-center text-[8px] font-medium text-white flex-shrink-0"
                    >
                    AM
                    </div>

                    <span
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate"
                    >
                    By
                    <span class="font-medium text-navy-dark dark:text-blue-100">
                        Adaeze Mba
                    </span>
                    </span>
                </div>

                <div class="flex gap-4 mb-3">
                    <div class="text-center">
                    <div
                        class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-none"
                        style="font-size: 14px"
                    >
                        1.2k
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
                        18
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
                        8 Dec 2026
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

                    <button
                    data-toast="Listing editor opens here"
                    class="flex-1 py-2 text-[11px] font-medium text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] hover:bg-chalk-3 rounded-full border-none cursor-pointer tt"
                    >
                    Edit
                    </button>

                    <button
                    data-toast="Listing archived"
                    class="flex-1 py-2 text-[11px] font-medium text-ember bg-ember-light/40 hover:bg-ember-light rounded-full border-none cursor-pointer tt"
                    >
                    Archive
                    </button>
                </div>
                </div>
            </div>

            <!-- Property 2: Active Rental -->
            <div
                class="prop-card bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.07] rounded-2xl overflow-hidden tt"
            >
                <div class="h-[130px] relative sky-2">
                <span
                    class="type-rent absolute top-2.5 left-2.5 text-[9px] font-semibold uppercase tracking-[.08em] px-2 py-[3px] rounded-full"
                >
                    Rent
                </span>

                <span
                    class="sp-active absolute top-2.5 right-2.5 text-[9px] font-semibold uppercase tracking-[.06em] px-2 py-[3px] rounded-full"
                >
                    Active
                </span>
                </div>

                <div class="p-4">
                <div
                    class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-snug mb-0.5"
                    style="font-size: 16px"
                >
                    ₦850k/mo
                </div>

                <div
                    class="text-[12px] font-medium text-navy-dark dark:text-blue-100 truncate mb-0.5"
                >
                    2-Bed Apartment Lekki Phase 1
                </div>

                <div
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate mb-3"
                >
                    Lekki Phase 1, Lagos
                </div>

                <div
                    class="flex items-center gap-3 text-[11px] text-chalk-muted dark:text-[#6A7FA0] pb-3 mb-3 border-b border-chalk-3 dark:border-white/[.06]"
                >
                    <span>2bd</span>
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>2ba</span>
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>90m²</span>
                </div>

                <div class="flex items-center gap-2 mb-3 min-w-0">
                    <div
                    class="w-5 h-5 rounded-full bg-navy-strong flex items-center justify-center text-[8px] font-medium text-white flex-shrink-0"
                    >
                    EU
                    </div>

                    <span
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate"
                    >
                    By
                    <span class="font-medium text-navy-dark dark:text-blue-100">
                        Emeka Uzor
                    </span>
                    </span>
                </div>

                <div class="flex gap-4 mb-3">
                    <div class="text-center">
                    <div
                        class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-none"
                        style="font-size: 14px"
                    >
                        880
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
                        12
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
                        2 Dec 2026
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

                    <button
                    data-toast="Listing editor opens here"
                    class="flex-1 py-2 text-[11px] font-medium text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] hover:bg-chalk-3 rounded-full border-none cursor-pointer tt"
                    >
                    Edit
                    </button>

                    <button
                    data-toast="Listing archived"
                    class="flex-1 py-2 text-[11px] font-medium text-ember bg-ember-light/40 hover:bg-ember-light rounded-full border-none cursor-pointer tt"
                    >
                    Archive
                    </button>
                </div>
                </div>
            </div>

            <!-- Property 3: Boosted Sale -->
            <div
                class="prop-card bg-white dark:bg-[#0D1422] border border-gold/50 dark:border-gold/30 rounded-2xl overflow-hidden tt"
            >
                <div class="h-[130px] relative sky-3">
                <span
                    class="type-buy absolute top-2.5 left-2.5 text-[9px] font-semibold uppercase tracking-[.08em] px-2 py-[3px] rounded-full"
                >
                    Sale
                </span>

                <span
                    class="sp-boosted absolute top-2.5 right-2.5 text-[9px] font-semibold uppercase tracking-[.06em] px-2 py-[3px] rounded-full"
                >
                    Boosted
                </span>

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
                </div>

                <div class="p-4">
                <div
                    class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-snug mb-0.5"
                    style="font-size: 16px"
                >
                    ₦220M
                </div>

                <div
                    class="text-[12px] font-medium text-navy-dark dark:text-blue-100 truncate mb-0.5"
                >
                    4-Bed Terrace Maitama
                </div>

                <div
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate mb-3"
                >
                    Maitama, Abuja
                </div>

                <div
                    class="flex items-center gap-3 text-[11px] text-chalk-muted dark:text-[#6A7FA0] pb-3 mb-3 border-b border-chalk-3 dark:border-white/[.06]"
                >
                    <span>4bd</span>
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>4ba</span>
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>260m²</span>
                </div>

                <div class="flex items-center gap-2 mb-3 min-w-0">
                    <div
                    class="w-5 h-5 rounded-full bg-navy-strong flex items-center justify-center text-[8px] font-medium text-white flex-shrink-0"
                    >
                    FA
                    </div>

                    <span
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate"
                    >
                    By
                    <span class="font-medium text-navy-dark dark:text-blue-100">
                        Fatima Aliyu
                    </span>
                    </span>
                </div>

                <div class="flex gap-4 mb-3">
                    <div class="text-center">
                    <div
                        class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-none"
                        style="font-size: 14px"
                    >
                        2.1k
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
                        32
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
                        10 Dec 2026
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

                    <button
                    data-toast="Listing editor opens here"
                    class="flex-1 py-2 text-[11px] font-medium text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] hover:bg-chalk-3 rounded-full border-none cursor-pointer tt"
                    >
                    Edit
                    </button>

                    <button
                    data-toast="Listing archived"
                    class="flex-1 py-2 text-[11px] font-medium text-ember bg-ember-light/40 hover:bg-ember-light rounded-full border-none cursor-pointer tt"
                    >
                    Archive
                    </button>
                </div>
                </div>
            </div>

            <!-- Property 4: Active Virtual Rental -->
            <div
                class="prop-card bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.07] rounded-2xl overflow-hidden tt"
            >
                <div class="h-[130px] relative sky-4">
                <span
                    class="type-virtual absolute top-2.5 left-2.5 text-[9px] font-semibold uppercase tracking-[.08em] px-2 py-[3px] rounded-full"
                >
                    Virtual
                </span>

                <span
                    class="sp-active absolute top-2.5 right-2.5 text-[9px] font-semibold uppercase tracking-[.06em] px-2 py-[3px] rounded-full"
                >
                    Active
                </span>
                </div>

                <div class="p-4">
                <div
                    class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-snug mb-0.5"
                    style="font-size: 16px"
                >
                    ₦500k/mo
                </div>

                <div
                    class="text-[12px] font-medium text-navy-dark dark:text-blue-100 truncate mb-0.5"
                >
                    1-Bed Studio Victoria Island
                </div>

                <div
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate mb-3"
                >
                    Victoria Island, Lagos
                </div>

                <div
                    class="flex items-center gap-3 text-[11px] text-chalk-muted dark:text-[#6A7FA0] pb-3 mb-3 border-b border-chalk-3 dark:border-white/[.06]"
                >
                    <span>1bd</span>
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>1ba</span>
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>48m²</span>
                </div>

                <div class="flex items-center gap-2 mb-3 min-w-0">
                    <div
                    class="w-5 h-5 rounded-full bg-navy-strong flex items-center justify-center text-[8px] font-medium text-white flex-shrink-0"
                    >
                    TB
                    </div>

                    <span
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate"
                    >
                    By
                    <span class="font-medium text-navy-dark dark:text-blue-100">
                        Taiwo Babatunde
                    </span>
                    </span>
                </div>

                <div class="flex gap-4 mb-3">
                    <div class="text-center">
                    <div
                        class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-none"
                        style="font-size: 14px"
                    >
                        460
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
                        7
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
                        26 Nov 2026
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

                    <button
                    data-toast="Listing editor opens here"
                    class="flex-1 py-2 text-[11px] font-medium text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] hover:bg-chalk-3 rounded-full border-none cursor-pointer tt"
                    >
                    Edit
                    </button>

                    <button
                    data-toast="Listing archived"
                    class="flex-1 py-2 text-[11px] font-medium text-ember bg-ember-light/40 hover:bg-ember-light rounded-full border-none cursor-pointer tt"
                    >
                    Archive
                    </button>
                </div>
                </div>
            </div>

            <!-- Property 5: Active Sale -->
            <div
                class="prop-card bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.07] rounded-2xl overflow-hidden tt"
            >
                <div class="h-[130px] relative sky-5">
                <span
                    class="type-buy absolute top-2.5 left-2.5 text-[9px] font-semibold uppercase tracking-[.08em] px-2 py-[3px] rounded-full"
                >
                    Sale
                </span>

                <span
                    class="sp-active absolute top-2.5 right-2.5 text-[9px] font-semibold uppercase tracking-[.06em] px-2 py-[3px] rounded-full"
                >
                    Active
                </span>
                </div>

                <div class="p-4">
                <div
                    class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-snug mb-0.5"
                    style="font-size: 16px"
                >
                    ₦80M
                </div>

                <div
                    class="text-[12px] font-medium text-navy-dark dark:text-blue-100 truncate mb-0.5"
                >
                    3-Bed Semi-Detached Wuse 2
                </div>

                <div
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate mb-3"
                >
                    Wuse 2, Abuja
                </div>

                <div
                    class="flex items-center gap-3 text-[11px] text-chalk-muted dark:text-[#6A7FA0] pb-3 mb-3 border-b border-chalk-3 dark:border-white/[.06]"
                >
                    <span>3bd</span>
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>3ba</span>
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>170m²</span>
                </div>

                <div class="flex items-center gap-2 mb-3 min-w-0">
                    <div
                    class="w-5 h-5 rounded-full bg-navy-strong flex items-center justify-center text-[8px] font-medium text-white flex-shrink-0"
                    >
                    UN
                    </div>

                    <span
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate"
                    >
                    By
                    <span class="font-medium text-navy-dark dark:text-blue-100">
                        Uchenna Nwosu
                    </span>
                    </span>
                </div>

                <div class="flex gap-4 mb-3">
                    <div class="text-center">
                    <div
                        class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-none"
                        style="font-size: 14px"
                    >
                        690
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
                        9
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
                        5 Dec 2026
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

                    <button
                    data-toast="Listing editor opens here"
                    class="flex-1 py-2 text-[11px] font-medium text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] hover:bg-chalk-3 rounded-full border-none cursor-pointer tt"
                    >
                    Edit
                    </button>

                    <button
                    data-toast="Listing archived"
                    class="flex-1 py-2 text-[11px] font-medium text-ember bg-ember-light/40 hover:bg-ember-light rounded-full border-none cursor-pointer tt"
                    >
                    Archive
                    </button>
                </div>
                </div>
            </div>

            <!-- Property 6: Boosted Rental -->
            <div
                class="prop-card bg-white dark:bg-[#0D1422] border border-gold/50 dark:border-gold/30 rounded-2xl overflow-hidden tt"
            >
                <div class="h-[130px] relative sky-6">
                <span
                    class="type-rent absolute top-2.5 left-2.5 text-[9px] font-semibold uppercase tracking-[.08em] px-2 py-[3px] rounded-full"
                >
                    Rent
                </span>

                <span
                    class="sp-boosted absolute top-2.5 right-2.5 text-[9px] font-semibold uppercase tracking-[.06em] px-2 py-[3px] rounded-full"
                >
                    Boosted
                </span>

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
                </div>

                <div class="p-4">
                <div
                    class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-snug mb-0.5"
                    style="font-size: 16px"
                >
                    ₦1.2M/mo
                </div>

                <div
                    class="text-[12px] font-medium text-navy-dark dark:text-blue-100 truncate mb-0.5"
                >
                    2-Bed Serviced Flat Ikoyi
                </div>

                <div
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate mb-3"
                >
                    Ikoyi, Lagos
                </div>

                <div
                    class="flex items-center gap-3 text-[11px] text-chalk-muted dark:text-[#6A7FA0] pb-3 mb-3 border-b border-chalk-3 dark:border-white/[.06]"
                >
                    <span>2bd</span>
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>2ba</span>
                    <span class="text-chalk-4 dark:text-white/20">·</span>
                    <span>105m²</span>
                </div>

                <div class="flex items-center gap-2 mb-3 min-w-0">
                    <div
                    class="w-5 h-5 rounded-full bg-navy-strong flex items-center justify-center text-[8px] font-medium text-white flex-shrink-0"
                    >
                    FA
                    </div>

                    <span
                    class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate"
                    >
                    By
                    <span class="font-medium text-navy-dark dark:text-blue-100">
                        Fatima Aliyu
                    </span>
                    </span>
                </div>

                <div class="flex gap-4 mb-3">
                    <div class="text-center">
                    <div
                        class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-none"
                        style="font-size: 14px"
                    >
                        1.5k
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
                        21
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
                        12 Dec 2026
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

                    <button
                    data-toast="Listing editor opens here"
                    class="flex-1 py-2 text-[11px] font-medium text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] hover:bg-chalk-3 rounded-full border-none cursor-pointer tt"
                    >
                    Edit
                    </button>

                    <button
                    data-toast="Listing archived"
                    class="flex-1 py-2 text-[11px] font-medium text-ember bg-ember-light/40 hover:bg-ember-light rounded-full border-none cursor-pointer tt"
                    >
                    Archive
                    </button>
                </div>
                </div>
            </div>
        </div>


    <!-- EMPTY STATE -->
    <div id="empty" class="bg-white dark:bg-[#0D1422] border-2 border-dashed border-chalk-3 dark:border-white/[.08] rounded-2xl text-center px-6 py-14 tt">
      <div class="w-12 h-12 rounded-full bg-blue-bright/10 flex items-center justify-center mx-auto mb-4"><svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="9" cy="9" r="6" stroke="#4A90E2" stroke-width="1.4"/><path d="M14 14l4 4" stroke="#4A90E2" stroke-width="1.4" stroke-linecap="round"/></svg></div>
      <h3 id="emptyTitle" class="font-display font-light text-[22px] mb-1.5">No listings <em class="italic">found.</em></h3>
      <p id="emptyMsg" class="text-[13px] font-light text-chalk-muted dark:text-[#6A7FA0] max-w-[360px] mx-auto mb-5"></p>
      <button type="button" id="clearBtn" class="inline-flex items-center gap-2 text-[13px] font-medium text-white bg-ember hover:bg-ember-deep px-6 py-2.5 rounded-full tt cursor-pointer border-none">Clear search and filters</button>
    </div>

    <!-- PAGINATION -->
    <div id="pagination" class="mt-6 mb-6 bg-white dark:bg-[#131C2E] border border-chalk-3 dark:border-white/[.08] rounded-2xl p-5 tt">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-2 text-[13px] text-chalk-muted dark:text-[#6A7FA0]">
          <span class="hidden sm:inline">Show</span>
          <select id="perPage" aria-label="Listings per page" class="bg-chalk dark:bg-[#1A2438] border border-chalk-3 dark:border-white/10 rounded-lg px-3 py-1.5 text-[12px] text-navy-dark dark:text-blue-100 cursor-pointer outline-none tt">
            <option value="6" selected>6 per page</option>
            <option value="12">12 per page</option>
            <option value="24">24 per page</option>
          </select>
          <span id="pgInfo" class="hidden sm:inline text-[12px]">· Showing 1–6 of 18 listings</span>
        </div>
        <div id="pgBtns" class="flex items-center justify-center flex-wrap gap-1.5"><button type="button" data-page="0" disabled class="flex items-center gap-1.5 px-3.5 h-9 rounded-xl border border-chalk-3 dark:border-white/10 text-[12px] text-chalk-muted dark:text-[#6A7FA0] hover:border-navy-dark dark:hover:border-white/30 hover:text-navy-dark dark:hover:text-white tt bg-transparent cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none"><svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M9 2L4 7l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>Prev</button><button type="button" data-page="1" aria-current="page" class="pgbtn active w-9 h-9 rounded-xl text-[13px] border border-navy-dark cursor-pointer">1</button><button type="button" data-page="2" class="pgbtn w-9 h-9 rounded-xl border border-chalk-3 dark:border-white/10 text-navy-dark dark:text-blue-100 text-[13px] hover:border-navy-dark dark:hover:border-white/40 tt bg-transparent cursor-pointer">2</button><button type="button" data-page="3" class="pgbtn w-9 h-9 rounded-xl border border-chalk-3 dark:border-white/10 text-navy-dark dark:text-blue-100 text-[13px] hover:border-navy-dark dark:hover:border-white/40 tt bg-transparent cursor-pointer">3</button><button type="button" data-page="2" class="flex items-center gap-1.5 px-3.5 h-9 rounded-xl border border-chalk-3 dark:border-white/10 text-[12px] text-chalk-muted dark:text-[#6A7FA0] hover:border-navy-dark dark:hover:border-white/30 hover:text-navy-dark dark:hover:text-white tt bg-transparent cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none">Next<svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M5 2l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></button></div>
        <div class="hidden sm:flex items-center gap-2 text-[12px] text-chalk-muted dark:text-[#6A7FA0]">
          Go to
          <input id="goTo" type="number" min="1" value="1" aria-label="Go to page" class="w-14 bg-chalk dark:bg-[#1A2438] border border-chalk-3 dark:border-white/10 rounded-lg px-2 py-1.5 text-[12px] text-navy-dark dark:text-blue-100 outline-none text-center tt focus:border-blue-link" max="3">
          <span>of <span id="goTotal">3</span></span>
        </div>
      </div>
    </div>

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