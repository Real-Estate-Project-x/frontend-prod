import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { ApiRequests } from "$lib/api/api.request";

export const load: PageServerLoad = async ({ locals }) => {
  const { clientIp, agencyId, access_token } = locals;
  const req = new ApiRequests(clientIp, access_token);

  try {
    let kpis, schedule, allSlots;
    const [kpiRecords, scheduleRecords, timeSlotRecords] = await Promise.all([
      req.getAgencySchedulingKpis(agencyId),
      req.findAgencySchedule(agencyId, 1, 10),
      req.findTimeSlots(),
    ]);

    if (kpiRecords.data.success && scheduleRecords.data.success) {
      kpis = kpiRecords.data;
      allSlots = timeSlotRecords.data;
      schedule = scheduleRecords.data;
    }

    return { kpis, schedule, allSlots };
  } catch (ex: any) {
    console.error("LOAD FAILED", ex.response?.status, ex.response?.data);
    throw error(
      ex.response?.status ?? 500,
      ex.response?.data?.message ?? "Failed to load",
    );
  }
};
