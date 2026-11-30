<script lang="ts">
  export interface ListingCardProp {
    id: number;
    purpose: 'SALE' | 'RENT';
    price: number;
    per: string;
    addr: string;
    city: string;
    beds: number;
    baths: number;
    size: number;
    boost: number;
    vt: number;
    agent: string;
  }

  let { p }: { p: ListingCardProp } = $props();

  const naira = (v: number) => '₦' + v.toLocaleString('en-NG');
  const initials = (name: string) => name.split(' ').map((w) => w[0]).join('');

  const building = (w: number, h: number, l: number) => {
    const rows = Math.floor((h - 20) / 30);
    const out: { l: number; b: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < 2; c++) {
        out.push({ l: l + 12 + c * 20, b: h - 35 - r * 28 });
      }
    }
    return out;
  };
</script>

<div class="pcard" role="listitem">
  <div class="pcard-img">
    <div class={`prop-scene sky-${((p.id % 6) + 1)}`}>
      <div class="prop-building" style="width:90px;height:120px;left:60px"></div>
      {#each building(90, 120, 60) as w}
        <div class="prop-window" style="width:13px;height:17px;left:{w.l}px;bottom:{w.b}px" aria-hidden="true"></div>
      {/each}
      <div class="prop-building" style="width:60px;height:75px;left:170px"></div>
      {#each building(60, 75, 170) as w}
        <div class="prop-window" style="width:13px;height:17px;left:{w.l}px;bottom:{w.b}px" aria-hidden="true"></div>
      {/each}
    </div>
    <span class={`pcard-tag ${p.purpose === 'RENT' ? 'badge-rent' : 'badge-sale'}`}>
      {p.purpose === 'RENT' ? 'For Rent' : 'For Sale'}
    </span>
    {#if p.boost}
      <span class="pcard-boost"><span class="boost-dot" aria-hidden="true"></span>Boosted</span>
    {/if}
  </div>
  <div class="pcard-body">
    <div class="pcard-price">{naira(p.price)}{p.per ? ` <span>/ ${p.per}</span>` : ''}</div>
    <div class="pcard-addr"><div class="addr-dot" aria-hidden="true"></div>{p.addr}, {p.city}</div>
    <div class="pcard-meta">
      {#each [p.beds && `${p.beds} beds`, p.baths && `${p.baths} baths`, `${p.size} m²`].filter(Boolean) as t}
        <div class="meta-pill"><div class="mp-dot" aria-hidden="true"></div>{t}</div>
      {/each}
    </div>
    <div class="pcard-actions">
      <button class="btn-book">Book viewing</button>
      {#if p.vt}<button class="btn-vt">Virtual tour</button>{/if}
    </div>
  </div>
  <div class="agent-strip">
    <div class="agent-av">{initials(p.agent)}</div>
    <span class="agent-name">Listed by {p.agent}</span>
    <span class="agent-verified">✓ Verified</span>
  </div>

<style>
  /* ── Listing card (ported unchanged from listings-reformed.html) ── */
  .pcard {
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.25s, box-shadow 0.25s, border-color 0.2s;
  }
  .pcard:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 48px var(--shadow-h);
    border-color: var(--blue-bright);
  }
  .pcard-img {
    height: 196px;
    position: relative;
    overflow: hidden;
  }
  .prop-scene {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding-bottom: 16px;
    position: relative;
  }
  .prop-building {
    position: absolute;
    bottom: 0;
    background: rgba(255, 255, 255, 0.13);
    border-radius: 4px 4px 0 0;
  }
  .prop-window {
    position: absolute;
    background: rgba(212, 174, 58, 0.65);
    border-radius: 2px;
  }
  .sky-1 {
    background: linear-gradient(160deg, #0E2444 0%, #1F3F6A 55%, #4A70A0 100%);
  }
  .sky-2 {
    background: linear-gradient(160deg, #1F3F6A 0%, #4A70A0 60%, #8DAACC 100%);
  }
  .sky-3 {
    background: linear-gradient(160deg, #0A2463 0%, #0E2444 45%, #1F3F6A 100%);
  }
  .sky-4 {
    background: linear-gradient(160deg, #060E1C 0%, #0A2463 50%, #1F3F6A 100%);
  }
  .sky-5 {
    background: linear-gradient(160deg, #1A2E50 0%, #2E5078 60%, #5E8AB0 100%);
  }
  .sky-6 {
    background: linear-gradient(160deg, #0E2444 0%, #163660 50%, #2E5480 100%);
  }
  .badge-rent {
    background: var(--tag-rent-bg);
    color: var(--tag-rent-text);
  }
  .badge-sale {
    background: var(--tag-sale-bg);
    color: var(--tag-sale-text);
  }
  .pcard-tag {
    position: absolute;
    top: 12px;
    left: 12px;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 4px 10px;
    border-radius: 20px;
  }
  .pcard-boost {
    position: absolute;
    top: 12px;
    right: 12px;
    background: var(--gold);
    color: var(--navy-deep);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 3px 9px;
    border-radius: 20px;
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .boost-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--navy-mid);
    flex-shrink: 0;
  }
  .pcard-body {
    padding: 16px 18px 18px;
  }
  .pcard-price {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px;
    font-weight: 600;
    color: var(--text-p);
    margin-bottom: 3px;
  }
  .pcard-price span {
    font-size: 13px;
    font-weight: 300;
    color: var(--text-s);
  }
  .pcard-addr {
    font-size: 12px;
    color: var(--text-s);
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 5px;
  }
  .addr-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--blue-bright);
    flex-shrink: 0;
  }
  .pcard-meta {
    display: flex;
    gap: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--border);
    margin-bottom: 12px;
    flex-wrap: wrap;
  }
  .meta-pill {
    font-size: 11px;
    color: var(--navy-accent);
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .mp-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--blue-bright);
    flex-shrink: 0;
  }
  .pcard-actions {
    display: flex;
    gap: 8px;
  }
  .btn-book {
    flex: 1;
    font-size: 12px;
    font-weight: 500;
    padding: 9px 0;
    border-radius: 40px;
    border: 1px solid var(--navy-dark);
    color: var(--text-p);
    background: none;
    cursor: pointer;
    transition: all 0.2s;
    text-align: center;
    font-family: 'DM Sans', sans-serif;
  }
  .btn-book:hover {
    background: var(--navy-dark);
    color: #fff;
  }
  .btn-vt {
    flex: 1;
    font-size: 12px;
    font-weight: 500;
    padding: 9px 0;
    border-radius: 40px;
    background: var(--sage-light);
    color: var(--sage);
    border: none;
    cursor: pointer;
    text-align: center;
    font-family: 'DM Sans', sans-serif;
  }
  .btn-vt:hover {
    background: #D0DECC;
  }
  [data-theme='dark'] .btn-vt {
    background: rgba(74, 120, 72, 0.2);
    color: #7DBF7A;
  }
  [data-theme='dark'] .btn-book {
    border-color: rgba(255, 255, 255, 0.2);
  }
  [data-theme='dark'] .btn-book:hover {
    background: rgba(255, 255, 255, 0.08);
  }
  .agent-strip {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 18px;
    border-top: 1px solid var(--border);
    background: var(--bg-2);
  }
  .agent-av {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--navy-strong);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 9px;
    font-weight: 500;
    color: #fff;
    flex-shrink: 0;
  }
  .agent-name {
    font-size: 11px;
    color: var(--text-s);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .agent-verified {
    margin-left: auto;
    font-size: 9px;
    color: var(--sage);
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    white-space: nowrap;
    flex-shrink: 0;
  }
</style>
</div>
