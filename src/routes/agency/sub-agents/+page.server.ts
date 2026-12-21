import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { ApiRequests } from "$lib/api/api.request";

export const load: PageServerLoad = async ({ locals }) => {
  const { clientIp, agencyId, access_token } = locals;
  const req = new ApiRequests(clientIp, access_token);

  try {
    let kpis, subAgents, ipCountry, countries;
    const [kpiRecords, subAgentRecords, ipCountryRecord, countryRecords] =
      await Promise.all([
        req.findSubAgentsKpi(agencyId),
        req.findSubAgents(agencyId, {
          pageNumber: 1,
          pageSize: 10,
        }),
        req.findCountryByIP(),
        req.listCountries({
          isSignupEnabled: true,
        }),
      ]);

    if (kpiRecords.data.success && subAgentRecords.data.success) {
      kpis = kpiRecords.data;
      subAgents = subAgentRecords.data;
      ipCountry = ipCountryRecord.data;
      countries = countryRecords.data;
    }

    return {
      kpis,
      subAgents,
      ipCountry,
      countries,
    };
  } catch (ex: any) {
    console.error("LOAD FAILED", ex.response?.status, ex.response?.data);
    throw error(
      ex.response?.status ?? 500,
      ex.response?.data?.message ?? "Failed to load",
    );
  }
};
