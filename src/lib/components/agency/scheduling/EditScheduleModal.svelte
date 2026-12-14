<script lang="ts">
  import { onMount } from 'svelte';
  import { getUserInfo } from "$lib/utils";
  import { createEventDispatcher } from "svelte";
  import { notifications } from "$lib/stores/notification.svelte";

  /** @type {{ schedule: any, allSlots: any[], open: boolean, onClose: () => void, result: { success: boolean; message?: string } | null }} */
  let { open, onClose, result = null, allSlots = [], schedule } = $props();

  const dispatch = createEventDispatcher<{
    schedulesubmit: {
      agencyId: string;
      schedules: { date: string; timeFrameIds: string[] };
    };
  }>();

  // Normalize an incoming date string to YYYY-MM-DD (for <input type="date"> binding).
  function toISODate(dateStr: string): string {
    if (!dateStr) return "";
    // Already YYYY-MM-DD
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
    // DD/MM/YYYY -> YYYY-MM-DD
    if (dateStr.includes("/")) {
      const [d, m, y] = dateStr.split("/");
      return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    }
    return dateStr;
  }

  // Prefill the form from the schedule payload returned by
  // ApiRequests().findAgencyScheduleItem (fetched by the parent page).
  onMount(() => {
    if (!schedule) return;

    const date = toISODate(schedule.date || schedule.selectedDate || "");
    const timeFrameIds: string[] = [];

    const timeSlots = schedule.timeSlots ?? schedule.schedules ?? [];
    for (const slot of timeSlots) {
      const tf = slot.data?.timeFrame ?? slot.timeFrame ?? slot;
      if (tf?.id) timeFrameIds.push(tf.id);
    }

    if (date) {
      schedules = { date, timeFrameIds };
    }
  })

  // ── Reactive state ──
  let agencyId = getUserInfo("agencyId") || "";
  let isLoading = $state(false);
  let error = $state<string | null>(null);
  let success = $state<string | null>(null);

  const minDate = getTomorrow();

  // Form schedule: { date: string, timeFrameIds: string[] }
  let schedules = $state<{ date: string; timeFrameIds: string[] }>({
    date: "",
    timeFrameIds: [],
  });

  // React to submit result passed from parent
  $effect(() => {
    if (result === null) return;
    isLoading = false;
    if (result.success) {
      success = result.message ?? "Schedule updated successfully";
        if (success) {
          notifications.success(success, { title: "Success", duration: 6000 });
          setTimeout(() => {
            onClose();
          }, 800);
      }
    } else {
      error = result.message ?? "Failed to update schedule";
      if (error) {
        notifications.error(error, { title: "Error", duration: 6000 });
      }
    }
  });

  function toggleTimeFrame(timeFrameId: string) {
    if (schedules.timeFrameIds.includes(timeFrameId)) {
        schedules = {
            ...schedules,
            timeFrameIds: schedules.timeFrameIds.filter((id) => id !== timeFrameId),
        };
    } else {
        schedules = {
            ...schedules,
            timeFrameIds: [...schedules.timeFrameIds, timeFrameId],
        };
    }
  }

  function isTimeFrameSelected(timeFrameId: string): boolean {
    return schedules.timeFrameIds.includes(timeFrameId);
  }

  function isFormValid(): boolean {
    return schedules.date.trim() !== "" && schedules.timeFrameIds.length > 0;
  }

   function formatDate(dateStr: string): string {
    if (!dateStr) return "";
    // Already DD/MM/YYYY -> return as-is
    if (dateStr.includes("/")) return dateStr;
    // Expect YYYY-MM-DD -> convert to DD/MM/YYYY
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
      schedules: {
        date: formatDate(schedules.date),
        timeFrameIds: schedules.timeFrameIds,
      },
    };

    dispatch("schedulesubmit", payload);
  }

  function close() {
    onClose();
    error = null;
    success = null;
    schedules = { date: "", timeFrameIds: [] };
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
  <div class="fixed flex inset-0 z-[500] bg-navy-deep/65 items-end sm:items-center justify-center p-0 sm:p-4"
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
          <p class="text-[10px] font-medium tracking-[.14em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-0.5">Availability</p>
          <h2 class="font-display font-light text-navy-dark dark:text-blue-100" style="font-size:22px">Update Viewing Schedule</h2>
        </div>
        <button aria-label="Close" onclick={close} class="w-8 h-8 rounded-xl border border-chalk-3 dark:border-white/[.1] flex items-center justify-center text-chalk-muted hover:text-navy-dark dark:hover:text-white tt cursor-pointer bg-transparent">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        </button>
      </div>

      {#if error}
        <div class="px-6 py-3 bg-ember-light dark:bg-ember/10 border border-ember/20 rounded-xl text-[12px] text-ember dark:text-ember-light mb-4">{error}</div>
      {/if}
      {#if success}
        <div class="px-6 py-3 bg-sage-light dark:bg-sage/10 border border-sage/20 rounded-xl text-[12px] text-sage dark:text-sage-light mb-4">{success}</div>
      {/if}

      <!-- Scrollable body -->
      <div class="flex-1 overflow-y-auto scrollbar-hide px-6 py-5 space-y-4" id="dateBlocksContainer">
        <div class="date-block bg-chalk-2 dark:bg-[#1A2438] rounded-2xl p-4 tt">
          <div class="flex items-center justify-between mb-3">
            <label for="date" class="text-[11px] font-medium tracking-[.08em] uppercase text-chalk-muted dark:text-[#6A7FA0]">Date</label>
          </div>
          <input id="date"
            type="date"
            readonly
            min={minDate}
            bind:value={schedules.date}
            class="w-full bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.08] rounded-xl px-4 py-[10px] text-[13px] text-navy-dark dark:text-blue-100 outline-none focus:border-blue-link tt mb-3"
          />
          <p class="text-[11px] font-medium tracking-[.06em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-2.5">Select available time slots</p>
          <div class="flex flex-wrap gap-2">
            {#each allSlots as slot}
              {@const timeFrame = slot.data?.timeFrame ?? slot}
              <button onclick={() => toggleTimeFrame(timeFrame.id)}
                class={`mpill text-[12px] font-medium px-3.5 py-[7px] rounded-full border cursor-pointer tt bg-transparent ${isTimeFrameSelected(timeFrame.id) ? "on text-white" : "text-chalk-muted dark:text-[#6A7FA0] border-chalk-3 dark:border-white/[.1]"}`}>
                {timeFrame.label}
              </button>
            {/each}
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="flex-shrink-0 px-6 pb-6 pt-4 border-t border-chalk-3 dark:border-white/[.08] space-y-3">
        <button onclick={handleSubmit} disabled={isLoading} class={`w-full text-[13px] font-medium text-white bg-navy-dark dark:bg-blue-bright hover:opacity-90 py-3 rounded-full cursor-pointer border-none tt ${isLoading ? "opacity-60 pointer-events-none" : ""}`}>
          {isLoading ? "Updating..." : "Update Schedule"}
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