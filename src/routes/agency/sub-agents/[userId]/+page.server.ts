import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { ApiRequests } from "$lib/api/api.request";

export const load: PageServerLoad = async ({ locals, params }) => {
  const { clientIp, agencyId, access_token } = locals;
  const req = new ApiRequests(clientIp, access_token);

  try {
    let user,
      listings,
      areListingsAvailable = false;

    const [userRecord, listingsRecord] = await Promise.all([
      req.findUserById(params.userId),
      req.findListingsByPoster(params.userId, {
        pageNumber: 1,
        pageSize: 12,
      }),
    ]);

    if (listingsRecord.data.success && userRecord.data.success) {
      user = userRecord.data;
      listings = listingsRecord.data;
      areListingsAvailable = (listings.data ?? []).length > 0;
    }

    return {
      user,
      listings,
      areListingsAvailable,
    };
  } catch (ex: any) {
    console.error("LOAD FAILED", ex.response?.status, ex.response?.data);
    throw error(
      ex.response?.status ?? 500,
      ex.response?.data?.message ?? "Failed to load",
    );
  }
};
