<script lang="ts">
  import { getUserInfo } from "$lib/utils";
  import { createEventDispatcher } from "svelte";

  /** @type {{ allSlots: any[], open: boolean, onClose: () => void, result: { success: boolean; message?: string } | null }} */
  let { open, onClose, result = null, allSlots = [] } = $props();

  const dispatch = createEventDispatcher<{
    schedulesubmit: {
      agencyId: string;
      schedules: Array<{ date: string; timeFrameIds: string[] }>;
    };
  }>();

  // ── Reactive state ──
  let agencyId = getUserInfo("agencyId") || "";
  let isLoading = $state(false);
  let error = $state<string | null>(null);
  let success = $state<string | null>(null);

  const minDate = getTomorrow();

  // Form schedules: [{ date: string, timeFrameIds: string[] }]
  let schedules = $state<Array<{ date: string; timeFrameIds: string[] }>>([
    { date: "", timeFrameIds: [] },
  ]);

  // React to submit result passed from parent
  $effect(() => {
    if (result === null) return;
    isLoading = false;
    if (result.success) {
      success = "Schedule saved successfully";
      setTimeout(() => {
        onClose();
      }, 800);
    } else {
      error = result.message || "Failed to save schedule";
    }
  });

  // ── Actions ──
  function addDateBlock() {
    schedules.push({ date: "", timeFrameIds: [] });
  }

  function removeDateBlock(index: number) {
    if (schedules.length > 1) {
      schedules.splice(index, 1);
    }
  }

  function toggleTimeFrame(scheduleIndex: number, timeFrameId: string) {
    const schedule = schedules[scheduleIndex];
    const idx = schedule.timeFrameIds.indexOf(timeFrameId);
    if (idx === -1) {
      schedule.timeFrameIds.push(timeFrameId);
    } else {
      schedule.timeFrameIds.splice(idx, 1);
    }
  }

  function isTimeFrameSelected(scheduleIndex: number, timeFrameId: string): boolean {
    return schedules[scheduleIndex].timeFrameIds.includes(timeFrameId);
  }

  function isFormValid(): boolean {
    return schedules.every((s) => s.date.trim() !== "" && s.timeFrameIds.length > 0);
  }

   function formatDate(dateStr: string): string {
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year}`;
  }

  async function handleSubmit() {
    if (!agencyId) {
      error = "Agency ID not found";
      return;
    }
    if (!isFormValid()) {
      error = "Please fill in all dates and select at least one time slot for each";
      return;
    }

    isLoading = true;
    error = null;
    success = null;

    const payload = {
      agencyId,
      schedules: schedules.map((s) => ({
        date: formatDate(s.date),
        timeFrameIds: s.timeFrameIds,
      })),
    };

    dispatch("schedulesubmit", payload);
  }

  function close() {
    onClose();
    error = null;
    success = null;
    schedules = [{ date: "", timeFrameIds: [] }];
    isLoading = false;
  }

  function getTomorrow(): string {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
</script>

{#if open}
  <div
    class="fixed flex inset-0 z-[500] bg-navy-deep/65 items-end sm:items-center justify-center p-0 sm:p-4"
    style="backdrop-filter:blur(6px)"
    onclick={close}
    role="presentation"
  >
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="relative bg-white dark:bg-[#131C2E] border border-chalk-3 dark:border-white/[.08] rounded-t-3xl sm:rounded-2xl w-full sm:max-w-[560px] max-h-[92vh] flex flex-col shadow-[0_24px_80px_rgba(10,36,99,.28)] dark:shadow-[0_24px_80px_rgba(0,0,0,.7)] overflow-hidden tt"
      onclick={(e) => e.stopPropagation()}
    >
      <div class="sm:hidden w-10 h-1 bg-chalk-3 dark:bg-white/15 rounded-full mx-auto mt-3 flex-shrink-0"></div>
      <div class="flex-shrink-0 px-6 pt-5 pb-4 border-b border-chalk-3 dark:border-white/[.08] flex items-center justify-between">
        <div>
          <p class="text-[10px] font-medium tracking-[.14em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-0.5">
            Availability
          </p>
          <h2 class="font-display font-light text-navy-dark dark:text-blue-100" style="font-size:22px">
            Add Viewing Schedule
          </h2>
        </div>
        <button
          aria-label="Close"
          onclick={close}
          class="w-8 h-8 rounded-xl border border-chalk-3 dark:border-white/[.1] flex items-center justify-center text-chalk-muted hover:text-navy-dark dark:hover:text-white tt cursor-pointer bg-transparent"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </button>
      </div>

      <!-- Error / Success messages -->
      {#if error}
        <div
          class="px-6 py-3 bg-ember-light dark:bg-ember/10 border border-ember/20 rounded-xl text-[12px] text-ember dark:text-ember-light mb-4"
        >
          {error}
        </div>
      {/if}
      {#if success}
        <div
          class="px-6 py-3 bg-sage-light dark:bg-sage/10 border border-sage/20 rounded-xl text-[12px] text-sage dark:text-sage-light mb-4"
        >
          {success}
        </div>
      {/if}

      <!-- Scrollable body -->
      <div class="flex-1 overflow-y-auto scrollbar-hide px-6 py-5 space-y-4" id="dateBlocksContainer">
        {#each schedules as schedule, index}
          <div class="date-block bg-chalk-2 dark:bg-[#1A2438] rounded-2xl p-4 tt">
            <div class="flex items-center justify-between mb-3">
              <label for={`date-${index}`} class="text-[11px] font-medium tracking-[.08em] uppercase text-chalk-muted dark:text-[#6A7FA0]">
                Date
              </label>
              {#if schedules.length > 1}
                <button
                  onclick={() => removeDateBlock(index)}
                  class="text-[11px] text-chalk-muted hover:text-ember dark:hover:text-ember tt bg-transparent border-none cursor-pointer font-sans p-0"
                >
                  Remove
                </button>
              {/if}
            </div>
            <input
              id={`date-${index}`}
              type="date"
              min={minDate}
              bind:value={schedule.date}
              class="w-full bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.08] rounded-xl px-4 py-[10px] text-[13px] text-navy-dark dark:text-blue-100 outline-none focus:border-blue-link tt mb-3"
            />
            <p class="text-[11px] font-medium tracking-[.06em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-2.5">
              Select available time slots
            </p>
            <div class="flex flex-wrap gap-2">
              {#each allSlots as slot}
                {@const timeFrame = slot.data?.timeFrame ?? slot}
                <button
                  onclick={() => toggleTimeFrame(index, timeFrame.id)}
                  class={`mpill text-[12px] font-medium px-3.5 py-[7px] rounded-full border cursor-pointer tt bg-transparent ${isTimeFrameSelected(index, timeFrame.id) ? "on text-white" : "text-chalk-muted dark:text-[#6A7FA0] border-chalk-3 dark:border-white/[.1]"}`}
                >
                  {timeFrame.label}
                </button>
              {/each}
            </div>
          </div>
        {/each}
      </div>

      <!-- Footer -->
      <div class="flex-shrink-0 px-6 pb-6 pt-4 border-t border-chalk-3 dark:border-white/[.08] space-y-3">
        <button
          onclick={addDateBlock}
          class="w-full text-[13px] font-medium text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] border border-chalk-3 dark:border-white/[.08] py-3 rounded-full cursor-pointer hover:bg-chalk-3 dark:hover:bg-white/10 tt flex items-center justify-center gap-2"
        >
          <svg
            width="11"
            height="11"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path d="M7 1v12M1 7h12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
          Add Another Date
        </button>
        <button
          onclick={handleSubmit}
          disabled={isLoading}
          class={`w-full text-[13px] font-medium text-white bg-navy-dark dark:bg-blue-bright hover:opacity-90 py-3 rounded-full cursor-pointer border-none tt ${isLoading ? "opacity-60 pointer-events-none" : ""}`}
        >
          {isLoading ? "Saving..." : "Save Schedule"}
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  .tt {
    transition: background-color 0.3s, color 0.3s, border-color 0.3s;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .mpill {
    cursor: pointer;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
  }
  .mpill.on {
    background: #0a2463;
    color: white;
    border-color: #0a2463;
  }
  :global([data-theme="dark"]) .mpill.on {
    background: #4a90e2;
    border-color: #4a90e2;
  }
  .mpill:hover:not(.on) {
    border-color: #4a90e2;
  }
  .date-block {
    border: 1.5px solid #ede7dc;
  }
  .dark .date-block {
    border-color: rgba(255, 255, 255, 0.09);
  }
</style>