import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { ApiRequests } from "$lib/api/api.request";

export const load: PageServerLoad = async ({ locals, params }) => {
  const { clientIp, agencyId, access_token } = locals;
  const req = new ApiRequests(clientIp, access_token);

  try {
    let listings;
    const result = await req.findListingsByPoster(params.userId, {
      pageNumber: 1,
      pageSize: 12,
    });

    if (result.data.success) {
      listings = result.data;
    }

    return { listings };
  } catch (ex: any) {
    console.error("LOAD FAILED", ex.response?.status, ex.response?.data);
    throw error(
      ex.response?.status ?? 500,
      ex.response?.data?.message ?? "Failed to load",
    );
  }
};
