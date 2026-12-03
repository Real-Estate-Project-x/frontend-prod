<script lang="ts">
  import { tick } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { themeStore } from '$lib/stores/theme.svelte';
  import { authStore } from '$lib/stores/auth.svelte';
  import MobileDrawer, {
    type NavLink,
    homeLink,
    agentsLink,
    careersLink,
    contactLink,
    loginLink,
    signupLink,
    listingGroups,
    listingsAllLink,
    accountLinks,
    accountIconPaths,
    isActivePath,
    isActiveListing
  } from './MobileDrawer.svelte';

  interface Props {
    /** Optional dashboard shortcuts for signed-in users (desktop menu + drawer). */
    dashboardLinks?: NavLink[];
  }

  let { dashboardLinks = [] }: Props = $props();

  let drawerOpen = $state(false);

  // Exported so consumers can read it (unchanged)
  export { drawerOpen };

  const toggleDrawer = () => (drawerOpen = !drawerOpen);

  // Remember what opened the drawer so focus can go back there when it closes
  let opener: HTMLElement | null = null;
  function onOpenDrawer(e: MouseEvent) {
    opener = e.currentTarget as HTMLElement;
    toggleDrawer();
  }
  function onDrawerClosed() {
    opener?.focus();
    opener = null;
  }

  // Close drawer on resize to desktop
  $effect(() => {
    function onResize() {
      if (window.innerWidth > 1024) drawerOpen = false;
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  });

  /* ── Active state ── */
  const pathname = $derived(page.url.pathname);
  const search = $derived(page.url.search);
  const listingsActive = $derived(isActivePath(pathname, listingsAllLink.href));

  /* ── Dropdown state ── */
  let listingsOpen = $state(false);
  let userOpen = $state(false);
  let listingsWrap = $state<HTMLElement>();
  let listingsBtn = $state<HTMLButtonElement>();
  let userWrap = $state<HTMLElement>();
  let userBtn = $state<HTMLButtonElement>();

  let hoverTimer: ReturnType<typeof setTimeout> | undefined;
  let hoverOpened = false;

  const closeMenus = () => {
    clearTimeout(hoverTimer);
    listingsOpen = false;
    userOpen = false;
  };

  function openListings() {
    clearTimeout(hoverTimer);
    userOpen = false;
    listingsOpen = true;
  }
  function closeListings() {
    clearTimeout(hoverTimer);
    listingsOpen = false;
  }
  function openUser() {
    listingsOpen = false;
    userOpen = true;
  }
  function closeUser() {
    userOpen = false;
  }

  // Hover opens the panel for mouse users only; touch and keyboard use the button
  function onListingsEnter(e: PointerEvent) {
    if (e.pointerType !== 'mouse') return;
    hoverOpened = !listingsOpen;
    openListings();
  }
  function onListingsLeave(e: PointerEvent) {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      listingsOpen = false;
      hoverOpened = false;
    }, 140);
  }
  function onListingsClick() {
    // A click right after hover-open keeps the panel open instead of flicking it shut
    if (hoverOpened) {
      hoverOpened = false;
      return;
    }
    listingsOpen ? closeListings() : openListings();
  }
  function onUserClick() {
    userOpen ? closeUser() : openUser();
  }

  const focusables = (wrap?: HTMLElement) =>
    Array.from(wrap?.querySelectorAll<HTMLElement>('[data-menu-item]') ?? []);

  async function onMenuKeydown(e: KeyboardEvent, menu: 'listings' | 'user') {
    const wrap = menu === 'listings' ? listingsWrap : userWrap;
    const btn = menu === 'listings' ? listingsBtn : userBtn;
    const isOpen = menu === 'listings' ? listingsOpen : userOpen;

    if (e.key === 'Escape') {
      if (!isOpen) return;
      e.preventDefault();
      menu === 'listings' ? closeListings() : closeUser();
      btn?.focus();
      return;
    }

    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;

    const items = focusables(wrap);
    if (!items.length) return;
    const current = items.indexOf(document.activeElement as HTMLElement);

    // Focus is on the trigger: ArrowDown opens and moves into the panel
    if (current === -1) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        menu === 'listings' ? openListings() : openUser();
        await tick();
        items[0]?.focus();
      }
      return;
    }

    e.preventDefault();
    let next = current;
    if (e.key === 'ArrowDown') next = (current + 1) % items.length;
    if (e.key === 'ArrowUp') next = (current - 1 + items.length) % items.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = items.length - 1;
    items[next].focus();
  }

  function onFocusOut(e: FocusEvent, menu: 'listings' | 'user') {
    const wrap = menu === 'listings' ? listingsWrap : userWrap;
    const next = e.relatedTarget as Node | null;
    if (next && !wrap?.contains(next)) {
      menu === 'listings' ? closeListings() : closeUser();
    }
  }

  function onWindowPointerDown(e: PointerEvent) {
    const target = e.target as Node;
    if (listingsOpen && !listingsWrap?.contains(target)) closeListings();
    if (userOpen && !userWrap?.contains(target)) closeUser();
  }

  afterNavigate(closeMenus);

  function logout() {
    authStore.logout();
    closeMenus();
  }
</script>

<svelte:window onpointerdown={onWindowPointerDown} />

<!-- ═══════════════════════════════════════════════
     NAVBAR
═══════════════════════════════════════════════ -->
<nav
  class="bp-nav fixed top-0 left-0 right-0 z-[100] bg-navy-dark border-b border-white/[0.07] font-sans"
  aria-label="Main"
>
  <!-- Logo -->
  <a href="/" class="bp-logo" aria-label="Blupodd home">
    <svg width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="4" y="28" width="28" height="4" rx="2" fill="#4A90E2" />
      <path d="M8 28 Q8 18 18 14 Q28 18 28 28" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" opacity="0.25" />
      <path d="M6 28 Q6 14 18 10 Q30 14 30 28" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" opacity="0.55" />
      <path d="M4 29 Q4 11 18 6 Q32 11 32 29" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" />
      <circle cx="18" cy="28" r="3.5" fill="#4A90E2" />
    </svg>
    <span class="bp-wordmark">BLUPODD</span>
  </a>

  <!-- Primary links (desktop ≥1024px) -->
  <ul class="bp-links">
    <li>
      <a
        href={homeLink.href}
        class="bp-link"
        class:is-active={isActivePath(pathname, homeLink.href)}
        aria-current={isActivePath(pathname, homeLink.href) ? 'page' : undefined}>{homeLink.label}</a
      >
    </li>

    <li>
      <!-- Listings dropdown (disclosure pattern) -->
      <div
        class="bp-dd"
        role="presentation"
        bind:this={listingsWrap}
        onpointerenter={onListingsEnter}
        onpointerleave={onListingsLeave}
        onkeydown={(e) => onMenuKeydown(e, 'listings')}
        onfocusout={(e) => onFocusOut(e, 'listings')}
      >
        <button
          type="button"
          class="bp-link bp-link-btn"
          class:is-active={listingsActive}
          bind:this={listingsBtn}
          aria-expanded={listingsOpen}
          aria-controls="listings-panel"
          onclick={onListingsClick}
        >
          Listings
          <svg class="bp-chev" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 4.5l3.5 3 3.5-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>

        <div id="listings-panel" class="bp-panel bp-panel-listings" class:open={listingsOpen} inert={!listingsOpen}>
          <div class="bp-card">
            <div class="bp-grid">
              {#each listingGroups as group (group.label)}
                <div>
                  <p class="bp-group">{group.label}</p>
                  <ul class="bp-list">
                    {#each group.links as link (link.href)}
                      {@const active = isActiveListing(pathname, search, link.href)}
                      <li>
                        <a
                          href={link.href}
                          class="bp-item"
                          class:is-active={active}
                          data-menu-item
                          aria-current={active ? 'page' : undefined}
                          onclick={closeMenus}>{link.label}</a
                        >
                      </li>
                    {/each}
                  </ul>
                </div>
              {/each}
            </div>
            <a
              href={listingsAllLink.href}
              class="bp-foot"
              class:is-active={isActiveListing(pathname, search, listingsAllLink.href)}
              data-menu-item
              aria-current={isActiveListing(pathname, search, listingsAllLink.href) ? 'page' : undefined}
              onclick={closeMenus}
            >
              <span>{listingsAllLink.label}</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 7h8M7.5 3.5L11 7l-3.5 3.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </li>

    <li>
      <a
        href={agentsLink.href}
        class="bp-link"
        class:is-active={isActivePath(pathname, agentsLink.href)}
        aria-current={isActivePath(pathname, agentsLink.href) ? 'page' : undefined}>{agentsLink.label}</a
      >
    </li>

    <li>
      <a
        href={careersLink.href}
        class="bp-link"
        class:is-active={isActivePath(pathname, careersLink.href)}
        aria-current={isActivePath(pathname, careersLink.href) ? 'page' : undefined}>{careersLink.label}</a
      >
    </li>
    <li>
      <a
        href={contactLink.href}
        class="bp-link"
        class:is-active={isActivePath(pathname, contactLink.href)}
        aria-current={isActivePath(pathname, contactLink.href) ? 'page' : undefined}>{contactLink.label}</a
      >
    </li>
  </ul>

  <!-- Right side -->
  <div class="bp-right">
    <!-- Theme toggle: sun = light, moon = dark (also available in the drawer on small phones) -->
    <button type="button" class="bp-icon-btn bp-theme" aria-label="Toggle colour scheme" onclick={themeStore.toggle}>
      <svg class="bp-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
      <svg class="bp-moon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>

    {#if authStore.isLoggedIn}
      <!-- Signed in, desktop: account menu -->
      <div
        class="bp-dd bp-user-desktop"
        role="presentation"
        bind:this={userWrap}
        onkeydown={(e) => onMenuKeydown(e, 'user')}
        onfocusout={(e) => onFocusOut(e, 'user')}
      >
        <button
          type="button"
          class="bp-user-btn"
          bind:this={userBtn}
          id="desktopUserTrigger"
          aria-expanded={userOpen}
          aria-controls="user-panel"
          aria-label="Account menu"
          onclick={onUserClick}
        >
          <span class="bp-avatar" aria-hidden="true">{authStore.user?.initials}</span>
          <span class="bp-user-name">{authStore.user?.name}</span>
          <svg class="bp-chev" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 4.5l3.5 3 3.5-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>

        <div id="user-panel" class="bp-panel bp-panel-user" class:open={userOpen} inert={!userOpen}>
          <div class="bp-card bp-card-user">
            <div class="bp-user-head">
              <div class="bp-user-head-name">{authStore.user?.name}</div>
              <div class="bp-user-head-email">{authStore.user?.email}</div>
            </div>

            {#if dashboardLinks.length}
              <p class="bp-group bp-group-pad">Dashboards</p>
              <ul class="bp-list bp-list-pad">
                {#each dashboardLinks as link (link.href)}
                  <li>
                    <a href={link.href} class="bp-item" data-menu-item onclick={closeMenus}>{link.label}</a>
                  </li>
                {/each}
              </ul>
              <div class="bp-sep" role="separator"></div>
            {/if}

            <ul class="bp-list bp-list-pad">
              {#each accountLinks as link (link.href)}
                <li>
                  <a href={link.href} class="bp-item bp-item-icon" data-menu-item onclick={closeMenus}>
                    {#if link.icon}
                      <svg class="bp-ico" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{@html accountIconPaths[link.icon]}</svg>
                    {/if}
                    {link.label}
                  </a>
                </li>
              {/each}
            </ul>

            <div class="bp-sep" role="separator"></div>

            <div class="bp-list-pad bp-list-last">
              <button type="button" class="bp-item bp-item-icon bp-item-btn" id="desktopLogoutBtn" data-menu-item onclick={logout}>
                <svg class="bp-ico" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 2H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2M9.5 9.5l3-3-3-3M12.5 6.5H5" />
                </svg>
                Log out
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Signed in, tablet/mobile: avatar opens the drawer -->
      <button type="button" class="bp-avatar bp-avatar-btn" aria-label="Open account menu" aria-expanded={drawerOpen} aria-controls="mobileDrawer" onclick={onOpenDrawer}>
        {authStore.user?.initials}
      </button>
    {:else}
      <!-- Signed out: always visible at every width -->
      <div class="hidden sm:block">
        <a href={loginLink.href} class="bp-login">{loginLink.label}</a>
        <a href={signupLink.href} class="bp-signup">{signupLink.label}</a>
      </div>
    {/if}

    <!-- Hamburger (below 1024px) -->
    <button
      type="button"
      class="bp-icon-btn bp-hamburger"
      id="hamburgerBtn"
      aria-label="Open menu"
      aria-expanded={drawerOpen}
      aria-controls="mobileDrawer"
      onclick={onOpenDrawer}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
        <line x1="3" y1="5" x2="17" y2="5" />
        <line x1="3" y1="10" x2="17" y2="10" />
        <line x1="3" y1="15" x2="17" y2="15" />
      </svg>
    </button>
  </div>
</nav>

<!-- ═══════════════════════════════════════════════
     MOBILE DRAWER (account + navigation for small screens)
═══════════════════════════════════════════════ -->
<MobileDrawer bind:open={drawerOpen} {dashboardLinks} onclose={onDrawerClosed} />

<style>
  /* Brand: primary #C06035 · navy #0A2463 · cream #FEFCF8 */

  /* ── Bar layout ── */
  .bp-nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 68px;
    padding: 0 5vw;
  }

  .bp-logo {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    border-radius: 8px;
  }
  .bp-wordmark {
    color: #fff;
    font-size: 18px;
    font-weight: 500;
    letter-spacing: 0.18em;
  }

  .bp-links {
    display: none;
    align-items: center;
    gap: 36px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .bp-right {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  /* ── Links ── */
  .bp-link {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 2px;
    color: rgba(254, 252, 248, 0.7);
    font-size: 13.5px;
    font-weight: 450;
    letter-spacing: 0.01em;
    text-decoration: none;
    transition: color 0.2s ease;
  }
  .bp-link::after {
    content: '';
    position: absolute;
    left: 2px;
    right: 2px;
    bottom: 1px;
    height: 1.5px;
    border-radius: 2px;
    background: #c06035;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.25s ease;
  }
  .bp-link:hover,
  .bp-link.is-active,
  .bp-link[aria-expanded='true'] {
    color: #fefcf8;
  }
  .bp-link.is-active::after {
    transform: scaleX(1);
  }
  .bp-link-btn {
    border: 0;
    background: none;
    font-family: inherit;
    cursor: pointer;
  }
  .bp-chev {
    transition: transform 0.2s ease;
  }
  [aria-expanded='true'] > .bp-chev {
    transform: rotate(180deg);
  }

  /* ── Dropdown plumbing ── */
  .bp-dd {
    position: relative;
  }
  .bp-panel {
    position: absolute;
    top: 100%;
    z-index: 50;
    padding-top: 14px; /* invisible bridge so hover isn't lost between trigger and card */
    opacity: 0;
    visibility: hidden;
    transform: translateY(6px);
    transition: opacity 0.18s ease, transform 0.18s ease, visibility 0.18s;
  }
  .bp-panel.open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
  .bp-panel-listings {
    left: 50%;
    translate: -50% 0;
  }
  .bp-panel-user {
    right: 0;
  }

  .bp-card {
    overflow: hidden;
    border: 1px solid rgba(10, 36, 99, 0.08);
    border-radius: 16px;
    background: #fefcf8;
    box-shadow: 0 24px 60px -20px rgba(10, 36, 99, 0.35), 0 2px 6px rgba(10, 36, 99, 0.06);
  }
  .bp-card-user {
    width: 272px;
  }

  /* Listings content */
  .bp-grid {
    display: grid;
    grid-template-columns: repeat(3, 150px);
    gap: 28px;
    padding: 24px 28px 20px;
  }
  .bp-group {
    margin: 0 0 8px;
    color: #c06035;
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: 17px;
    font-style: italic;
    /* text-decoration: underline; */
    font-weight: 500;
  }
  .bp-group-pad {
    margin: 12px 18px 4px;
  }
  .bp-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .bp-list-pad {
    padding: 6px 8px;
  }
  .bp-list-last {
    padding-bottom: 8px;
  }
  .bp-item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    margin: 0 -10px;
    padding: 8px 10px;
    border: 0;
    border-radius: 8px;
    background: none;
    color: #0a2463;
    font: inherit;
    font-size: 14px;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease;
  }
  /* In the grid the margin trick keeps text aligned with the group title */
  .bp-list-pad .bp-item {
    margin: 0;
    padding: 9px 12px;
  }
  .bp-item:hover {
    background: rgba(192, 96, 53, 0.1);
    color: #a9522c;
  }
  .bp-item.is-active {
    color: #c06035;
    font-weight: 600;
  }
  .bp-ico {
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    opacity: 0.75;
  }

  .bp-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 28px;
    border-top: 1px solid rgba(10, 36, 99, 0.08);
    background: rgba(192, 96, 53, 0.06);
    color: #0a2463;
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: 18px;
    font-weight: 600;
    text-decoration: none;
    transition: background-color 0.15s ease, color 0.15s ease;
  }
  .bp-foot:hover,
  .bp-foot.is-active {
    background: rgba(192, 96, 53, 0.12);
    color: #a9522c;
  }

  /* User panel */
  .bp-user-head {
    padding: 16px 18px 12px;
    border-bottom: 1px solid rgba(10, 36, 99, 0.08);
  }
  .bp-user-head-name {
    overflow: hidden;
    color: #0a2463;
    font-size: 15px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .bp-user-head-email {
    overflow: hidden;
    color: rgba(10, 36, 99, 0.6);
    font-size: 12.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .bp-sep {
    height: 1px;
    margin: 4px 0;
    background: rgba(10, 36, 99, 0.08);
  }

  /* ── Auth + user trigger ── */
  .bp-auth {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .bp-login {
    display: inline-flex;
    align-items: center;
    height: 40px;
    padding: 0 10px;
    color: rgba(254, 252, 248, 0.8);
    font-size: 13.5px;
    font-weight: 450;
    text-decoration: none;
    white-space: nowrap;
    transition: color 0.2s ease;
  }
  .bp-login:hover {
    color: #fff;
  }
  .bp-signup {
    display: inline-flex;
    align-items: center;
    height: 38px;
    padding: 0 20px;
    border-radius: 999px;
    background: #c06035;
    color: #fff;
    font-size: 13.5px;
    font-weight: 500;
    letter-spacing: 0.02em;
    text-decoration: none;
    white-space: nowrap;
    transition: background-color 0.2s ease;
  }
  .bp-signup:hover {
    background: #a9522c;
  }

  .bp-user-desktop {
    display: none;
  }
  .bp-user-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 4px 6px 4px 4px;
    border: 0;
    border-radius: 999px;
    background: none;
    color: rgba(254, 252, 248, 0.75);
    font: inherit;
    cursor: pointer;
    transition: color 0.2s ease, background-color 0.2s ease;
  }
  .bp-user-btn:hover,
  .bp-user-btn[aria-expanded='true'] {
    background: rgba(255, 255, 255, 0.07);
    color: #fff;
  }
  .bp-user-name {
    max-width: 130px;
    overflow: hidden;
    font-size: 13.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .bp-avatar {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #c06035;
    color: #fff;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.04em;
  }
  .bp-avatar-btn {
    display: inline-flex;
    border: 0;
    font-family: inherit;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }
  .bp-avatar-btn:hover {
    background: #a9522c;
  }

  /* ── Icon buttons ── */
  .bp-icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: rgba(254, 252, 248, 0.75);
    cursor: pointer;
    transition: color 0.2s ease, background-color 0.2s ease;
  }
  .bp-icon-btn:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
  }
  .bp-theme {
    display: inline-flex;
  }
  .bp-moon {
    display: none;
  }
  :global([data-theme='dark']) .bp-sun {
    display: none;
  }
  :global([data-theme='dark']) .bp-moon {
    display: block;
  }

  /* ── Focus ── */
  .bp-logo:focus-visible,
  .bp-link:focus-visible,
  .bp-login:focus-visible,
  .bp-signup:focus-visible,
  .bp-user-btn:focus-visible,
  .bp-avatar-btn:focus-visible,
  .bp-icon-btn:focus-visible {
    outline: 2px solid #e8946b;
    outline-offset: 3px;
  }
  .bp-item:focus-visible,
  .bp-foot:focus-visible {
    outline: 2px solid #c06035;
    outline-offset: -2px;
  }

  @media (min-width: 1024px) {
    .bp-nav {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
    }
    .bp-links {
      display: flex;
    }
    .bp-right {
      justify-self: end;
      gap: 14px;
    }
    .bp-hamburger,
    .bp-avatar-btn {
      display: none;
    }
    .bp-user-desktop {
      display: block;
    }
  }

  /* Small phones: keep logo + Log in + Sign up + menu on one row */
  @media (max-width: 389px) {
    .bp-wordmark {
      font-size: 15px;
      letter-spacing: 0.14em;
    }
    .bp-logo {
      gap: 8px;
    }
    .bp-logo svg {
      width: 30px;
      height: 30px;
    }
    .bp-right {
      gap: 4px;
    }
    .bp-login {
      padding: 0 6px;
    }
    .bp-signup {
      padding: 0 14px;
    }
  }
  @media (max-width: 339px) {
    .bp-wordmark {
      display: none;
    }
  }

  /* ── Dark mode: panels follow the navy surface ── */
  :global([data-theme='dark']) .bp-card {
    border-color: rgba(255, 255, 255, 0.1);
    background: #080F1C;
    box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.6);
  }
  :global([data-theme='dark']) .bp-item {
    color: rgba(254, 252, 248, 0.88);
  }
  :global([data-theme='dark']) .bp-item:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
  }
  :global([data-theme='dark']) .bp-item.is-active,
  :global([data-theme='dark']) .bp-group {
    color: #e8946b;
  }
  :global([data-theme='dark']) .bp-foot {
    border-top-color: rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.04);
    color: #fefcf8;
  }
  :global([data-theme='dark']) .bp-foot:hover,
  :global([data-theme='dark']) .bp-foot.is-active {
    background: rgba(255, 255, 255, 0.09);
    color: #fff;
  }
  :global([data-theme='dark']) .bp-user-head,
  :global([data-theme='dark']) .bp-sep {
    border-color: rgba(255, 255, 255, 0.1);
    background-color: transparent;
  }
  :global([data-theme='dark']) .bp-sep {
    background-color: rgba(255, 255, 255, 0.1);
  }
  :global([data-theme='dark']) .bp-user-head-name {
    color: #fff;
  }
  :global([data-theme='dark']) .bp-user-head-email {
    color: rgba(254, 252, 248, 0.6);
  }

  @media (prefers-reduced-motion: reduce) {
    .bp-panel,
    .bp-link,
    .bp-link::after,
    .bp-chev {
      transition: none;
    }
  }
</style>