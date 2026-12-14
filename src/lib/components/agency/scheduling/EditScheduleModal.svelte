<script lang="ts">
  import {onMount} from 'svelte';
  import { getUserInfo } from "$lib/utils";
  import { createEventDispatcher } from "svelte";

  /** @type {{ schedule: any, allSlots: any[], open: boolean, onClose: () => void, result: { success: boolean; message?: string } | null }} */
  let { open, onClose, result = null, allSlots = [], schedule } = $props();

  const dispatch = createEventDispatcher<{
    schedulesubmit: {
      agencyId: string;
      schedules: Array<{ date: string; timeFrameIds: string[] }>;
    };
  }>();

  onMount(() => {
    console.log({ schedule, allSlots })
  })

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