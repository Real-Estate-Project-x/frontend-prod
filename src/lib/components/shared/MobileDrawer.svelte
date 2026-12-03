<script module lang="ts">
  /**
   * Shared navigation config.
   * Navbar.svelte imports these so the desktop bar and the drawer never drift apart.
   */
  export interface NavLink {
    label: string;
    href: string;
    /** Icon key, used by the account links */
    icon?: 'saved' | 'viewings' | 'searches' | 'profile';
  }

  export interface NavGroup {
    label: string;
    links: NavLink[];
  }

  export const homeLink: NavLink = { label: 'Home', href: '/' };
  export const agentsLink: NavLink = { label: 'Agents', href: '/site/agents' };
  export const careersLink: NavLink = { label: 'Careers', href: '/site/careers' };
  export const contactLink: NavLink = { label: 'Contact', href: '/site/contacts' };
  export const loginLink: NavLink = { label: 'Log in', href: '/site/login' };
  export const signupLink: NavLink = { label: 'Sign up', href: '/site/sign-up' };

  /** "All" listings: the existing properties route with no filters */
  export const listingsAllLink: NavLink = { label: 'All listings', href: '/site/properties' };

  /** Listings dropdown, grouped so the panel scans quickly. Adjust query keys here only. */
  export const listingGroups: NavGroup[] = [
    {
      label: 'Markets',
      links: [
        { label: 'Nigeria', href: '/site/properties/country/Nigeria' },
        { label: 'Ghana', href: '/site/properties/country/Ghana' },
        { label: 'International', href: '/site/properties/international' }
      ]
    },
    {
      label: 'Collections',
      links: [
        { label: 'Luxury', href: '/site/properties/luxury' },
        { label: 'Commercial', href: '/site/properties/commercial' },   
        { label: 'Boosted', href: '/site/properties/boosted' }
      ]
    },
    {
      label: 'Browse by',
      links: [
        { label: 'Rent', href: '/site/properties/rent' },
        { label: 'Buy', href: '/site/properties/buy' }
      ]
    }
  ];

  /** Authenticated account links (same routes the drawer already used) */
  export const accountLinks: NavLink[] = [
    { label: 'Saved Properties', href: '/saved', icon: 'saved' },
    { label: 'Scheduled Viewings', href: '/viewings', icon: 'viewings' },
    { label: 'Saved Search', href: '/searches', icon: 'searches' },
    { label: 'Profile', href: '/profile', icon: 'profile' }
  ];

  /** Inner SVG markup (14x14 viewBox) for the account icons. Static, trusted strings. */
  export const accountIconPaths: Record<string, string> = {
    saved: '<path d="M2 2h10v10l-5-3-5 3V2z"/>',
    viewings:
      '<rect x="1" y="2.5" width="12" height="10" rx="1.5"/><path d="M4.5 1v3M9.5 1v3M1 6.5h12"/>',
    searches: '<circle cx="6" cy="6" r="4"/><path d="M10 10l3 3"/>',
    profile:
      '<circle cx="7" cy="4.5" r="2.5"/><path d="M1.5 13c0-2.76 2.462-5 5.5-5s5.5 2.24 5.5 5"/>'
  };

  /** Path-based active check (ignores query string). */
  export function isActivePath(pathname: string, href: string): boolean {
    const base = href.split('?')[0];
    return base === '/' ? pathname === '/' : pathname === base || pathname.startsWith(base + '/');
  }

  /** Exact check for listing filters, so "Nigeria" and "All listings" don't both light up. */
  export function isActiveListing(pathname: string, search: string, href: string): boolean {
    return pathname + search === href;
  }
</script>

<script lang="ts">
  import { tick, untrack } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { authStore } from '$lib/stores/auth.svelte';
  import { themeStore } from '$lib/stores/theme.svelte';
  // Still honoured: anything that opens the drawer through the shared store keeps working.
  import { drawerStore } from '$lib/stores/drawer.svelte';

  interface Props {
    /** Open state. Navbar binds this; rendered standalone it follows drawerStore. */
    open?: boolean;
    /** Optional dashboard shortcuts shown above the account links when logged in. */
    dashboardLinks?: NavLink[];
    /** Called after the drawer closes (Navbar uses it to return focus). */
    onclose?: () => void;
  }

  let { open = $bindable(false), dashboardLinks = [], onclose }: Props = $props();

  let drawerEl = $state<HTMLElement>();
  let closeBtn = $state<HTMLButtonElement>();
  let listingsOpen = $state(false);

  const pathname = $derived(page.url.pathname);
  const search = $derived(page.url.search);
  const listingsActive = $derived(isActivePath(pathname, listingsAllLink.href));

  const homeActive = $derived(isActivePath(pathname, homeLink.href));
  const agentsActive = $derived(isActivePath(pathname, agentsLink.href));
  const careersActive = $derived(isActivePath(pathname, careersLink.href));
  const contactActive = $derived(isActivePath(pathname, contactLink.href));
  const listingsAllActive = $derived(isActiveListing(pathname, search, listingsAllLink.href));
  const loginActive = $derived(isActivePath(pathname, loginLink.href));
  const signupActive = $derived(isActivePath(pathname, signupLink.href));

  function close() {
    open = false;
    if (drawerStore.open) drawerStore.close();
    onclose?.();
  }

  // Close after any navigation (same behaviour as before)
  afterNavigate(() => {
    if (open || drawerStore.open) close();
  });

  // Keep the shared store and the bindable prop in sync
  $effect(() => {
    if (drawerStore.open && !open) open = true;
  });

  // While open: lock page scroll, expand Listings if we're inside it, move focus in
  $effect(() => {
    if (!open) return;
    listingsOpen = untrack(() => listingsActive);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    tick().then(() => closeBtn?.focus());
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  });

  function onKeydown(e: KeyboardEvent) {
    if (!open) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }

    if (e.key !== 'Tab' || !drawerEl) return;

    // Keep Tab inside the drawer while it is open
    const items = Array.from(
      drawerEl.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    ).filter((el) => !el.closest('[inert]'));
    if (!items.length) return;

    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement as HTMLElement | null;

    if (!active || !drawerEl.contains(active)) {
      e.preventDefault();
      first.focus();
    } else if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function logout() {
    authStore.logout();
    close();
  }
</script>

<svelte:window onkeydown={onKeydown} />

<!-- Backdrop -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="md-backdrop" class:open aria-hidden="true" onclick={close}></div>

<!-- Drawer (top sheet that continues the navbar) -->
<div
  id="mobileDrawer"
  class="md-drawer"
  class:open
  role="dialog"
  aria-modal="true"
  aria-label="Menu"
  inert={!open}
  bind:this={drawerEl}
>
  <!-- Header: logo + theme toggle + menu/close (mirrors the navbar so nothing jumps) -->
  <div class="md-head">
    <a href="/" class="md-logo" aria-label="Blupodd home" onclick={close}>
      <svg width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="4" y="28" width="28" height="4" rx="2" fill="#4A90E2" />
        <path d="M8 28 Q8 18 18 14 Q28 18 28 28" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" opacity="0.25" />
        <path d="M6 28 Q6 14 18 10 Q30 14 30 28" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" opacity="0.55" />
        <path d="M4 29 Q4 11 18 6 Q32 11 32 29" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="18" cy="28" r="3.5" fill="#4A90E2" />
      </svg>
      <span class="md-wordmark">BLUPODD</span>
    </a>

    <div class="md-actions">
      <button type="button" class="md-theme" aria-label="Toggle colour scheme" onclick={themeStore.toggle}>
        <svg class="md-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
        <svg class="md-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </button>

      <button
        type="button"
        class="md-burger"
        class:open
        bind:this={closeBtn}
        aria-label="Close menu"
        aria-expanded={open}
        aria-controls="mobileDrawer"
        onclick={close}
      >
        <span class="md-bar"></span>
        <span class="md-bar"></span>
        <span class="md-bar"></span>
      </button>
    </div>
  </div>

  <!-- Scrollable body -->
  <div class="md-body">
    <nav aria-label="Mobile menu">
      <ul class="md-list">
        <!-- Home -->
        <li class="md-item" style="--i: 0">
          <a
            href={homeLink.href}
            class="md-link"
            class:active={homeActive}
            aria-current={homeActive ? 'page' : undefined}
            onclick={close}
          >
            <span>{homeLink.label}</span>
          </a>
        </li>

        <!-- Listings (expandable section) -->
        <li class="md-item" style="--i: 1">
          <button
            type="button"
            class="md-link md-section"
            class:active={listingsActive}
            aria-expanded={listingsOpen}
            aria-controls="mobile-listings"
            onclick={() => (listingsOpen = !listingsOpen)}
          >
            <span>Listings</span>
            <svg class="md-chev" width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 4.5l3.5 3 3.5-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <div id="mobile-listings" class="md-sub" class:open={listingsOpen} inert={!listingsOpen}>
            <div class="md-sub-inner">
              <div class="md-sub-pad">
                {#each listingGroups as group (group.label)}
                  <p class="md-group">{group.label}</p>
                  <ul class="md-chips">
                    {#each group.links as link (link.href)}
                      {@const active = isActiveListing(pathname, search, link.href)}
                      <li>
                        <a
                          href={link.href}
                          class="md-chip"
                          class:active
                          aria-current={active ? 'page' : undefined}
                          onclick={close}
                        >
                          {link.label}
                        </a>
                      </li>
                    {/each}
                  </ul>
                {/each}
                <a
                  href={listingsAllLink.href}
                  class="md-chip md-chip-wide"
                  class:active={listingsAllActive}
                  aria-current={listingsAllActive ? 'page' : undefined}
                  onclick={close}
                >
                  {listingsAllLink.label}
                </a>
              </div>
            </div>
          </div>
        </li>

         <!-- Agents -->
        <li class="md-item" style="--i: 0">
          <a
            href={agentsLink.href}
            class="md-link"
            class:active={agentsActive}
            aria-current={agentsActive ? 'page' : undefined}
            onclick={close}
          >
            <span>{agentsLink.label}</span>
          </a>
        </li>

        <!-- Careers -->
        <li class="md-item" style="--i: 2">
          <a
            href={careersLink.href}
            class="md-link"
            class:active={careersActive}
            aria-current={careersActive ? 'page' : undefined}
            onclick={close}
          >
            <span>{careersLink.label}</span>
          </a>
        </li>

        <!-- Contact -->
        <li class="md-item" style="--i: 3">
          <a
            href={contactLink.href}
            class="md-link"
            class:active={contactActive}
            aria-current={contactActive ? 'page' : undefined}
            onclick={close}
          >
            <span>{contactLink.label}</span>
          </a>
        </li>
      </ul>
    </nav>

    <!-- Auth block: Log in + Sign up when signed out, account area when signed in -->
    {#if authStore.isLoggedIn}
      <div class="md-auth">
        <div class="md-user">
          <div class="md-avatar" aria-hidden="true">{authStore.user?.initials}</div>
          <div class="md-user-text">
            <div class="md-user-name">{authStore.user?.name}</div>
            <div class="md-user-email">{authStore.user?.email}</div>
          </div>
        </div>

        {#if dashboardLinks.length}
          <p class="md-label">Dashboards</p>
          <ul class="md-acc-list">
            {#each dashboardLinks as link (link.href)}
              {@const active = isActivePath(pathname, link.href)}
              <li>
                <a
                  href={link.href}
                  class="md-acc"
                  class:active
                  aria-current={active ? 'page' : undefined}
                  onclick={close}
                >
                  {link.label}
                </a>
              </li>
            {/each}
          </ul>
        {/if}

        <p class="md-label">Your account</p>
        <ul class="md-acc-list">
          {#each accountLinks as link (link.href)}
            {@const active = isActivePath(pathname, link.href)}
            <li>
              <a
                href={link.href}
                class="md-acc"
                class:active
                aria-current={active ? 'page' : undefined}
                onclick={close}
              >
                {#if link.icon}
                  <svg class="md-ico" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{@html accountIconPaths[link.icon]}</svg>
                {/if}
                {link.label}
              </a>
            </li>
          {/each}
          <li>
            <button type="button" class="md-acc md-logout" onclick={logout}>
              <svg class="md-ico" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 2H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2M9.5 9.5l3-3-3-3M12.5 6.5H5" />
              </svg>
              Log out
            </button>
          </li>
        </ul>
      </div>
    {:else}
      <div class="md-auth md-auth-out" style="--i: 4">
        <div class="md-btns">
          <a
            href={loginLink.href}
            class="md-btn md-btn-ghost"
            class:active={loginActive}
            aria-current={loginActive ? 'page' : undefined}
            onclick={close}
          >
            {loginLink.label}
          </a>
          <a
            href={signupLink.href}
            class="md-btn md-btn-solid"
            class:active={signupActive}
            aria-current={signupActive ? 'page' : undefined}
            onclick={close}
          >
            {signupLink.label}
          </a>
        </div>
      </div>
    {/if}
  </div>
</div>

<style>
  /* Brand: ember #C06035 · navy #0A2463 · deep #080F1C · cream #FEFCF8 · blue #4A90E2
     Fonts (from the homepage source): 'DM Sans' for UI, 'Cormorant Garamond' for display accents. */

  /* ── Backdrop ── */
  .md-backdrop {
    position: fixed;
    inset: 0;
    z-index: 110;
    background: rgba(6, 14, 28, 0.55);
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.25s ease, visibility 0.25s;
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  }
  .md-backdrop.open {
    opacity: 1;
    visibility: visible;
  }

  /* ── Drawer: a top sheet that continues the navbar ── */
  .md-drawer {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 120;
    display: flex;
    flex-direction: column;
    max-height: 100dvh;
    background: #0a2463;
    color: #fefcf8;
    font-family: 'DM Sans', sans-serif;
    border-radius: 0 0 22px 22px;
    box-shadow: 0 28px 60px rgba(6, 14, 28, 0.45);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-14px);
    transition:
      opacity 0.24s ease,
      transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
      visibility 0.34s;
    will-change: transform, opacity;
  }
  :global([data-theme='dark']) .md-drawer {
    background: #080f1c;
  }
  .md-drawer.open {
    opacity: 1;
    visibility: visible;
    transform: none;
  }

  /* ── Header ── */
  .md-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    height: 68px;
    padding: 0 5vw;
    border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  }
  .md-logo {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    color: #fff;
    text-decoration: none;
  }
  .md-logo svg {
    flex-shrink: 0;
  }
  .md-wordmark {
    font-family: 'DM Sans', sans-serif;
    font-size: 18px;
    font-weight: 500;
    letter-spacing: 0.18em;
    line-height: 1.55;
  }
  .md-actions {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-shrink: 0;
  }

  /* Theme toggle (round, beside the hamburger) */
  .md-theme {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.09);
    color: rgba(255, 255, 255, 0.85);
    cursor: pointer;
    transition: background-color 0.22s ease, transform 0.22s ease, color 0.22s ease;
  }
  .md-theme:hover {
    background: rgba(255, 255, 255, 0.16);
    color: #fff;
    transform: rotate(15deg);
  }
  .md-moon {
    display: none;
  }
  :global([data-theme='dark']) .md-sun {
    display: none;
  }
  :global([data-theme='dark']) .md-moon {
    display: block;
  }

  /* Hamburger that morphs into a close icon */
  .md-burger {
    position: relative;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    width: 40px;
    height: 40px;
    padding: 0;
    border: 0;
    border-radius: 12px;
    background: transparent;
    color: rgba(255, 255, 255, 0.85);
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease;
  }
  .md-burger:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
  }
  .md-bar {
    display: block;
    width: 22px;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
    transition:
      transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.2s ease;
  }
  .md-burger.open .md-bar:nth-child(1) {
    transform: translateY(7px) rotate(45deg);
  }
  .md-burger.open .md-bar:nth-child(2) {
    opacity: 0;
    transform: scaleX(0.4);
  }
  .md-burger.open .md-bar:nth-child(3) {
    transform: translateY(-7px) rotate(-45deg);
  }

  /* ── Body ── */
  .md-body {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 8px 5vw calc(28px + env(safe-area-inset-bottom, 0px));
  }
  .md-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  /* Entrance stagger */
  .md-item {
    opacity: 0;
    transform: translateY(-6px);
    transition: opacity 0.3s ease, transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .md-drawer.open .md-item {
    opacity: 1;
    transform: none;
    transition-delay: calc(60ms + var(--i, 0) * 45ms);
  }

  /* Top-level nav links */
  .md-link {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: 56px;
    padding: 16px 0;
    border: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.07);
    background: none;
    color: rgba(255, 255, 255, 0.68);
    font-family: 'DM Sans', sans-serif;
    font-size: 17px;
    font-weight: 400;
    letter-spacing: 0.06em;
    line-height: 1.3;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    transition: color 0.2s ease, padding-left 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .md-link:hover {
    color: #fff;
  }
  .md-link.active {
    padding-left: 16px;
    color: #fff;
    font-weight: 500;
  }
  .md-link::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    width: 3px;
    height: 0;
    border-radius: 3px;
    background: #c06035;
    box-shadow: 0 0 12px rgba(192, 96, 53, 0.55);
    transform: translateY(-50%);
    transition: height 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .md-link.active::before {
    height: 22px;
  }

  .md-chev {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    color: rgba(255, 255, 255, 0.5);
    transition: transform 0.25s ease;
  }
  .md-link[aria-expanded='true'] .md-chev {
    transform: rotate(180deg);
  }

  /* ── Expandable Listings submenu ── */
  .md-sub {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.3s ease;
  }
  .md-sub.open {
    grid-template-rows: 1fr;
  }
  .md-sub-inner {
    min-height: 0;
    overflow: hidden;
  }
  .md-sub-pad {
    padding: 16px 0 8px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  }
  .md-group {
    margin: 0 0 10px;
    color: #e8946b;
    font-family: 'Cormorant Garamond', serif;
    font-size: 16px;
    font-style: italic;
    font-weight: 400;
    letter-spacing: 0.08em;
  }
  .md-chips {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin: 0 0 16px;
    padding: 0;
    list-style: none;
  }
  .md-chip {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 10px 12px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 40px;
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.78);
    font-family: 'DM Sans', sans-serif;
    font-size: 13.5px;
    font-weight: 500;
    letter-spacing: 0.04em;
    text-decoration: none;
    transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
  }
  .md-chip:hover {
    border-color: rgba(192, 96, 53, 0.6);
    background: rgba(192, 96, 53, 0.1);
    color: #fff;
  }
  .md-chip.active {
    border-color: #c06035;
    background: rgba(192, 96, 53, 0.2);
    color: #fff;
  }
  .md-chip-wide {
    grid-column: 1 / -1;
    margin-bottom: 8px;
  }

  /* ── Auth block ── */
  .md-auth {
    margin-top: 26px;
    padding-top: 22px;
    border-top: 1px solid rgba(255, 255, 255, 0.07);
  }

  /* Signed-out: Log in + Sign up */
  .md-auth-out {
    margin-top: 12px;
    opacity: 0;
    transform: translateY(-6px);
    transition: opacity 0.3s ease, transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .md-drawer.open .md-auth-out {
    opacity: 1;
    transform: none;
    transition-delay: calc(60ms + var(--i, 4) * 45ms);
  }
  .md-btns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .md-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 50px;
    padding: 0 20px;
    border: 1px solid transparent;
    border-radius: 40px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 500;
    letter-spacing: 0.05em;
    line-height: 1;
    text-align: center;
    text-decoration: none;
    white-space: nowrap;
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease,
      color 0.2s ease,
      transform 0.15s ease,
      box-shadow 0.2s ease;
  }
  .md-btn:active {
    transform: scale(0.98);
  }
  .md-btn-ghost {
    border-color: rgba(255, 255, 255, 0.34);
    background: rgba(255, 255, 255, 0.05);
    color: #fff;
  }
  .md-btn-ghost:hover,
  .md-btn-ghost.active {
    border-color: rgba(255, 255, 255, 0.7);
    background: rgba(255, 255, 255, 0.12);
  }
  .md-btn-solid {
    border-color: #c06035;
    background: #c06035;
    color: #fff;
    box-shadow: 0 8px 22px rgba(192, 96, 53, 0.35);
  }
  .md-btn-solid:hover,
  .md-btn-solid.active {
    border-color: #a04e28;
    background: #a04e28;
  }

  /* Signed-in user card */
  .md-user {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.04);
  }
  .md-avatar {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid rgba(74, 144, 226, 0.35);
    background: rgba(74, 144, 226, 0.2);
    color: #fff;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.04em;
  }
  .md-user-text {
    min-width: 0;
    line-height: 1.25;
  }
  .md-user-name {
    overflow: hidden;
    color: #fff;
    font-size: 15px;
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .md-user-email {
    overflow: hidden;
    color: rgba(255, 255, 255, 0.45);
    font-size: 12.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .md-label {
    margin: 24px 0 8px;
    color: #e8946b;
    font-family: 'Cormorant Garamond', serif;
    font-size: 16px;
    font-style: italic;
    letter-spacing: 0.08em;
  }
  .md-acc-list {
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .md-acc {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 48px;
    padding: 12px 0;
    border: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    background: none;
    color: rgba(255, 255, 255, 0.68);
    font-family: 'DM Sans', sans-serif;
    font-size: 14.5px;
    font-weight: 400;
    letter-spacing: 0.03em;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    transition: color 0.2s ease;
  }
  .md-acc:hover,
  .md-acc.active {
    color: #fff;
  }
  .md-acc.active .md-ico {
    color: #c06035;
    opacity: 1;
  }
  .md-ico {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    opacity: 0.7;
  }
  .md-logout {
    border-bottom: 0;
    color: #f4a58f;
  }
  .md-logout:hover {
    color: #ffc4b3;
  }

  /* ── Focus visible ── */
  .md-logo:focus-visible,
  .md-theme:focus-visible,
  .md-burger:focus-visible,
  .md-link:focus-visible,
  .md-chip:focus-visible,
  .md-btn:focus-visible,
  .md-acc:focus-visible {
    outline: 2px solid #e8946b;
    outline-offset: 3px;
    border-radius: 10px;
  }
  .md-theme:focus-visible {
    border-radius: 50%;
  }
  .md-chip:focus-visible,
  .md-btn:focus-visible {
    border-radius: 40px;
  }

  /* ── Small screens ── */
  @media (max-width: 360px) {
    .md-wordmark {
      font-size: 16px;
      letter-spacing: 0.14em;
    }
    .md-actions {
      gap: 8px;
    }
    .md-link {
      font-size: 16px;
    }
    .md-btns {
      gap: 8px;
    }
    .md-btn {
      padding: 0 12px;
      font-size: 14px;
    }
  }

  /* ── Larger phones / small tablets: keep content comfortably narrow ── */
  @media (min-width: 640px) {
    .md-body {
      padding-left: max(5vw, calc((100vw - 560px) / 2));
      padding-right: max(5vw, calc((100vw - 560px) / 2));
    }
  }

  /* ── Desktop never shows the drawer ── */
  @media (min-width: 1024px) {
    .md-backdrop,
    .md-drawer {
      display: none !important;
    }
  }

  /* ── Reduced motion ── */
  @media (prefers-reduced-motion: reduce) {
    .md-backdrop,
    .md-drawer,
    .md-item,
    .md-auth-out,
    .md-sub,
    .md-chev,
    .md-bar,
    .md-link,
    .md-link::before,
    .md-btn,
    .md-theme {
      transition: none !important;
    }
    .md-item,
    .md-auth-out {
      opacity: 1;
      transform: none;
    }
  }
</style>