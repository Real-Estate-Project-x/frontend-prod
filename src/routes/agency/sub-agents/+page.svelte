<script lang="ts">
  import { AxiosError } from "axios";
  import { goto } from "$app/navigation";
  import type { PageData } from "./$types";
  import { SvelteSet } from "svelte/reactivity";
  import { ApiRequests } from "$lib/api/api.request";
  import { AppRole, ListingFor } from "$lib/utils/constant";
  import { notifications } from "$lib/stores/notification.svelte";
  import PhoneInput from "$lib/components/shared/PhoneInput.svelte";
  import Pagination from "$lib/components/shared/Pagination.svelte";
  import AgencySidebar from "$lib/components/shared/AgencySidebar.svelte";
  import { 
    capitalize, 
    cleanObject, 
    currencyFormatter, 
    formatCompactNumber, 
    formatDate, 
    getErrorMessage, 
    getInitials, 
    getUserInfo, 
    normalizeAndValidatePhone, 
    translateTimePeriod 
  } from "$lib/utils";

  let { data }: { data: PageData } = $props();

  type SubAgentFilter = {
    searchTerm: string;
    isActive: boolean | string;
    role: AppRole | string;
  };
  type CreateSubAgentForm = {
    firstName: string,
    lastName: string,
    email: string,
    phoneNumber: string,
  };
  type UpdateSubAgentForm = {
    firstName: string,
    lastName: string,
    email: string,
    phoneNumber: string,
    isActive: boolean,
  };
  let createSubAgentFormData = $state<CreateSubAgentForm>({
    email: "",
    firstName: "",
    lastName: "",
    phoneNumber: ""
  });
  let updateSubAgentFormData = $state<UpdateSubAgentForm>({
    email: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
    isActive: true,
  });
  let selectedPageSize = $state(12);
  let isCountryOpen = $state(false);
  const countries = $derived<any[]>(data.countries.data);
  const countryIp = $derived(data.ipCountry.data);
  let subAgents = $state(data.subAgents.data);
  let paginationControl = $derived(data.subAgents.paginationControl);
  let selected = $state(countryIp);
  let timeout: ReturnType<typeof setTimeout>;
  let selectedAgent = $state<any>(null);
  let filter = $state<SubAgentFilter>({
    searchTerm: "",
    role: "",
    isActive: "",
  });

  let isCreateModalOpen = $state(false);
  let isUpdateModalOpen = $state(false);

  let expandedViews = new SvelteSet<string>();

  const toggleView = (userId: string) => {
    if (expandedViews.has(userId)) {
      expandedViews.delete(userId);
    } else {
      expandedViews.add(userId);
    }
  };

  const selectCountry = (country: any) => {
    selected = country;
    isCountryOpen = false;
  };

  const handlePageChange = (page: number) => {
    // fetch new data for `page`, then update paginationData
	  navigateTo(page, selectedPageSize);
  }

	const handlePerPageChange = (size: number) => {
		selectedPageSize = size;
   	// refetch from page 1 with new page size
    navigateTo(1, size);
	}

  const setFilterField =  <K extends keyof SubAgentFilter>(field: K, value: SubAgentFilter[K]) => {
		filter[field] = value;

		// refetch data based on user filter
		setTimeout(() => navigateTo(1, selectedPageSize, cleanObject(filter, false)), 700);
	}

  const navigateTo = async (
    pageNumber = 1, 
		pageSize = 12, 
		filter = {}
  ) => {
    const agencyId = getUserInfo('agencyId');
		if (!agencyId) return;

    const result = await new ApiRequests().findSubAgents(agencyId, {
      pageNumber,
      pageSize,
      ...filter,
    });
    if (result.data.success) {
			subAgents  = result.data.data;
			paginationControl = result.data.paginationControl;
		}
  }

  const setCreateSubAgentFormField = <K extends keyof CreateSubAgentForm>(
    field: K,
    value: CreateSubAgentForm[K]
  ) => {
	  createSubAgentFormData[field] = value;
  }

  const setUpdateSubAgentFormField = <K extends keyof UpdateSubAgentForm>(
    field: K,
    value: UpdateSubAgentForm[K]
  ) => {
	  updateSubAgentFormData[field] = value;
  }

  const checkPhoneNumberAvailability = async (phoneNo: string) => {
    try {
      await new ApiRequests().verifyPhoneNumberAvailability(phoneNo);
      // no need to track the success
    } catch (ex) {
      if (ex instanceof AxiosError) {
        const message = getErrorMessage(ex);
        notifications.error(message);
      } else if (ex instanceof Error) {
        notifications.error(ex.message);
      }
      return;
    }
  }

  const handlePhoneNoInput = (event: Event) => {
    const phone = (event.target as HTMLInputElement).value;
    const formattedPhoneNo = normalizeAndValidatePhone({
      phone,
      countryCode: selected.isoCode,
      });

    clearTimeout(timeout);

    timeout = setTimeout(() => checkPhoneNumberAvailability(formattedPhoneNo), 2000); // wait 2s after user stops typing
  }

  const handleNewAgentSubmit = async (e: SubmitEvent) => {
    e.preventDefault();

    try {
      const formattedPhoneNo = normalizeAndValidatePhone({
        countryCode: selected.isoCode,
        phone: createSubAgentFormData.phoneNumber,
      });
      const agencyId = getUserInfo("agencyId");
      if (!agencyId) {
        notifications.error("Agency id not found");
        return;
      }
      const result = await new ApiRequests().createSubAgent({
        ...createSubAgentFormData,
        agencyId,
        phoneNumber: formattedPhoneNo,
      });
      if (result.data.success) {
        notifications.success(result.data.message);
        setTimeout(() => location.reload(), 3000);
      }
      return;
    } catch(ex) {
      if (ex instanceof AxiosError) {
        const message = getErrorMessage(ex);
        notifications.error(message, {
          title: 'Form validation failed',
          duration: 6000
			  });
      }
      console.error(ex);
      return;
    }
  }

  const handleUpdateAgentSubmit = async (e: SubmitEvent) => {
    e.preventDefault();

    try {
       const formattedPhoneNo = normalizeAndValidatePhone({
        countryCode: selected.isoCode,
        phone: updateSubAgentFormData.phoneNumber,
      });
      const agencyId = getUserInfo("agencyId");
      if (!agencyId) {
        notifications.error("Agency id not found");
        return;
      }

      if (!selectedAgent) {
        notifications.error("Agent was not selected");
        return;
      }

      const result = await new ApiRequests().updateSubAgent({
        ...updateSubAgentFormData,
        agencyId,
        phoneNumber: formattedPhoneNo,
        subAgentUserId: selectedAgent.id,
      });
      if (result.data.success) {
        const message = result.data.message ?? 'Agent updated';
        notifications.success(message, {
          title: 'Success',
					duration: 6000
        });
        setTimeout(() => location.reload(), 6000);
        return;
      }
    } catch(ex) {
      if (ex instanceof AxiosError) {
        const message = getErrorMessage(ex);
        notifications.error(message, {
          title: 'Form validation failed',
          duration: 6000
			  });
      }
      console.error(ex);
      return;
    }
  }

  const toggleAgentStatus = async (isActive: boolean, userId: string) => {
    const agencyId = getUserInfo("agencyId");
      if (!agencyId) {
        notifications.error("Agency id not found");
        return;
      }
      
      try {
        const result = await new ApiRequests().updateSubAgent({
        agencyId,
        isActive,
        subAgentUserId: userId,
      });
      if (result.data.success) { 
        const message = result.data.message ?? 'Agent status updated';
				notifications.success(message, {
					title: 'Success',
					duration: 6000
				});
      }
      } catch (ex) {
        if (ex instanceof AxiosError) {
          const message = getErrorMessage(ex);
          notifications.error(message, {
            title: 'Error',
            duration: 6000
          });
			  }
        return;
      }
  }

  const kpis = $derived(data.kpis.data);

  const toggleCreateModal = () => isCreateModalOpen = !isCreateModalOpen;

  const toggleUpdateModal = () => isUpdateModalOpen = !isUpdateModalOpen;

  const viewSubAgentDetail = async (userId: string) => {
    if (!userId) return; 
    const result = await new ApiRequests().findUserById(userId);
    if (result.data.success) {
      selectedAgent = result.data.data;
      prefillSelectedAgent(selectedAgent);
      toggleUpdateModal();
    }
  }

  const prefillSelectedAgent = (user: any) => {
    updateSubAgentFormData.email = user.email;
    updateSubAgentFormData.isActive = user.status;
    updateSubAgentFormData.firstName = user.firstName;
    updateSubAgentFormData.lastName = user.lastName;
    updateSubAgentFormData.phoneNumber = user.phoneNumber;
  }

  const archiveListing = async (listingId: string) => {
    try {
			const result = await new ApiRequests().archiveListing(listingId);
			if (result.data.success) {
				const message = result.data.message ?? 'Listing taken down';
				notifications.success(message);
				// Reload page_data
				setTimeout(() => location.reload(), 6000);
				return;
			}
		} catch(ex) {
			if (ex instanceof AxiosError) {
				const message = getErrorMessage(ex);
				notifications.error(message, {
					title: 'Error',
					duration: 6000
				});
			}
			console.error(ex);
			return;
    }
  }

  const boostListing = (listingId: string) => {}
</script>
<!-- ══ LAYOUT SHELL ══ -->
<div class="flex pt-[68px] min-h-screen">
<AgencySidebar />

<!-- ══ MAIN ══ -->
<main class="flex-1 min-w-0 overflow-x-hidden">
  <!-- PAGE HEADER -->
  <div class="bg-navy-dark dark:bg-[#080F1C] px-5 sm:px-6 lg:px-10 py-7 border-b border-white/[0.06] tt">
    <div class="max-w-[1200px] mx-auto">
      <nav aria-label="Breadcrumb" class="mb-4"><ol class="flex items-center flex-wrap gap-x-2 gap-y-1 list-none text-[11px] text-white/50">
        <li><a href="/agency" class="no-underline text-white/50 hover:text-white tt">Dashboard</a></li><li aria-hidden="true">/</li>
        <li><a href="#" class="no-underline text-white/50 hover:text-white tt">Agency</a></li><li aria-hidden="true">/</li>
        <li class="text-white font-medium" aria-current="page">Sub-Agents</li>
      </ol></nav>
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div class="min-w-0">
          <h1 class="font-display font-light text-white leading-[1.05]" style="font-size:clamp(26px,3.5vw,40px)">Agency <em class="italic text-blue-bright">sub-agents.</em></h1>
          <p class="text-[13px] font-light text-white/50 mt-2">Manage the representatives who upload listings and handle property enquiries.</p>
        </div>
        <button onclick={toggleCreateModal} id="addBtn" class="flex items-center justify-center gap-1.5 text-[13px] font-medium text-white bg-ember hover:bg-ember-deep px-6 py-2.5 rounded-full tt cursor-pointer border-none flex-shrink-0">
          <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M7 1v12M1 7h12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>Add Sub-Agent
        </button>
      </div>
    </div>
  </div>

  <div class="px-5 sm:px-6 lg:px-10 py-6">
    <div class="max-w-[1200px] mx-auto">
      <!-- STATS -->
      <div id="stats" class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div class="bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.07] rounded-xl px-4 py-3.5 tt">
          <div class="text-[10px] font-medium tracking-[.14em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-1.5">Total sub-agents</div>
          <div class="font-display font-semibold leading-none num " style="font-size:28px">{kpis.totalAgents}</div>
        </div>
        <div class="bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.07] rounded-xl px-4 py-3.5 tt">
          <div class="text-[10px] font-medium tracking-[.14em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-1.5">Activated sub-agents</div>
          <div class="font-display font-semibold leading-none num " style="font-size:28px">{kpis.totalActivatedAgents}<span class="text-[12px] font-sans font-normal text-chalk-muted dark:text-[#6A7FA0]"> of {kpis.totalAgents}</span></div>
        </div>
        <div class="bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.07] rounded-xl px-4 py-3.5 tt">
          <div class="text-[10px] font-medium tracking-[.14em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-1.5">Total listings</div>
          <div class="font-display font-semibold leading-none num " style="font-size:28px">{kpis.totalListings}</div>
        </div>
        <div class="bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.07] rounded-xl px-4 py-3.5 tt">
          <div class="text-[10px] font-medium tracking-[.14em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-1.5">Boosted listings</div>
          <div class="font-display font-semibold leading-none num text-gold" style="font-size:28px">{kpis.boostedListings}</div>
        </div>
      </div>

      <!-- LIST -->
      <div id="listWrap">
        <div id="listTop" class="scroll-mt-24 mb-3">
          <h2 class="font-display font-light text-[22px]">Sub-agent <em class="italic text-blue-bright">list.</em></h2>
        </div>

        <!-- CONTROLS -->
        <div class="space-y-3 mb-4">
          <div class="relative w-full">
            <svg class="absolute left-3.5 top-1/2 -translate-y-1/2 text-chalk-muted dark:text-[#6A7FA0] pointer-events-none" width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.4"/><path d="M11 11l3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
            <input id="q" 
              type="text" 
              bind:value={filter.searchTerm}
              oninput={(e) => setFilterField('searchTerm', (e.target as HTMLInputElement).value)}
              aria-label="Search sub-agents" 
              placeholder="Search name, email, phone…" 
              class="w-full bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.07] rounded-xl pl-9 pr-4 py-[10px] text-[13px] text-navy-dark dark:text-blue-100 placeholder-chalk-muted dark:placeholder-[#6A7FA0] outline-none focus:border-blue-bright/50 tt" 
            />
          </div>
          <div class="flex items-center gap-2 flex-wrap">
          <div class="flex gap-1.5 bg-chalk-2 dark:bg-[#1A2438] rounded-xl p-1" role="group" aria-label="Filter by role">
           <button type="button" 
              data-filter="role" 
              data-value="all" 
              onclick={() => setFilterField('role', "")}
              class:active={filter.role === ""}
              class="ptab text-[11px] font-medium px-3.5 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-chalk-muted dark:text-[#6A7FA0] tt">
              All roles
            </button>
            <button type="button" 
              data-filter="role" 
              data-value="admin" 
              class:active={filter.role === AppRole.AGENT}
              onclick={() => setFilterField('role', AppRole.AGENT)}
              class="ptab text-[11px] font-medium px-3.5 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-chalk-muted dark:text-[#6A7FA0] tt">
              Admin
            </button>
            <button type="button" 
              data-filter="role" 
              data-value="agent" 
              class:active={filter.role === AppRole.SUB_AGENT}
              onclick={() => setFilterField('role', AppRole.SUB_AGENT)}
              class="ptab text-[11px] font-medium px-3.5 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-chalk-muted dark:text-[#6A7FA0] tt">
              Agent
            </button>
          </div>
          <div class="flex gap-1.5 bg-chalk-2 dark:bg-[#1A2438] rounded-xl p-1" role="group" aria-label="Filter by status">
            <button type="button" 
              data-filter="status" 
              data-value="all" 
              class:active={filter.isActive === ""}
              onclick={() => setFilterField('isActive', "")}
              class="ptab text-[11px] font-medium px-3.5 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-chalk-muted dark:text-[#6A7FA0] tt">
              All status
            </button>
            <button type="button" 
              data-filter="status" 
              class:active={filter.isActive}
              onclick={() => setFilterField('isActive', true)}
              data-value="activated" 
              class="ptab text-[11px] font-medium px-3.5 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-chalk-muted dark:text-[#6A7FA0] tt">
              Activated
            </button>
            <button type="button" 
              data-filter="status" 
              class:active={!filter.isActive && filter.isActive !== ""}
              onclick={() => setFilterField('isActive', false)}
              data-value="deactivated" 
              class="ptab text-[11px] font-medium px-3.5 py-1.5 rounded-lg bg-transparent border-none cursor-pointer text-chalk-muted dark:text-[#6A7FA0] tt">
              Deactivated
            </button>
          </div>
          </div>
          <p id="resultsLabel" class="text-[13px] font-light text-chalk-muted dark:text-[#6A7FA0]">{subAgents.length ?? 0} sub-agents</p>
        </div>
        
        {#if subAgents.length > 0}
        <div
          id="tableCard"
          class="bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.07] rounded-2xl overflow-hidden tt"
        >
          <!-- Table Header -->
          <div
            class="hidden md:grid md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.9fr)_96px_64px_64px_152px] gap-4 px-6 py-3.5 text-[10px] font-medium tracking-[.14em] uppercase text-chalk-muted dark:text-[#6A7FA0] border-b border-chalk-3 dark:border-white/[.06]"
          >
            <div>Sub-agent</div>
            <div>Contact</div>
            <div>Status</div>
            <div class="text-right">Listings</div>
            <div class="text-right">Boosted</div>
            <div class="text-center">Actions</div>
          </div>

          <!-- Table Rows -->
          <div id="rows">
            {#each subAgents as agent}
            {@const user = agent.user}
            <div class="border-b border-chalk-3 dark:border-white/[.06] last:border-b-0">
              <div class="urow px-4 sm:px-6 py-4 md:grid md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.9fr)_96px_64px_64px_152px] md:gap-4 md:items-center">
                <!-- Sub-agent Details -->
                <div class="flex items-center gap-3 min-w-0">
                  <div
                    class="w-10 h-10 rounded-full bg-navy-strong flex items-center justify-center text-[13px] font-medium text-white flex-shrink-0"
                  >
                    {getInitials(`${user.firstName} ${user.lastName}`)}
                  </div>

                  <div class="min-w-0 flex-1">
                    <div class="text-[14px] font-medium truncate capitalize">
                      {user.firstName} {user.lastName}
                    </div>
                    <div
                      class="text-[12px] text-chalk-muted dark:text-[#6A7FA0] truncate md:hidden"
                    >
                    {user.email}
                    </div>
                    <div
                      class="hidden md:block text-[11px] text-chalk-muted dark:text-[#6A7FA0]"
                    >
                      Agent
                    </div>
                  </div>

                  <span
                    class="md:hidden sp-active text-[9px] font-semibold uppercase tracking-[.06em] px-2 py-[3px] rounded-full"
                  >
                    Activated
                  </span>
                </div>

                <!-- Contact -->
                <div class="hidden md:block min-w-0">
                  <div class="text-[13px] truncate">{user.email}</div>
                  <div
                    class="text-[12px] text-chalk-muted dark:text-[#6A7FA0] num"
                  >
                    {user.phoneNumber}
                  </div>
                </div>

                <!-- Status -->
                <div class="hidden md:block">
                  {#if !user.status}
                  <span class="text-[9px] text-ember bg-ember-light/40 hover:bg-ember-light font-semibold uppercase tracking-[.06em] px-2 py-[3px] rounded-full">
                    Deactivated
                  </span>
                  {:else}
                  <span
                    class="sp-active text-[9px] font-semibold uppercase tracking-[.06em] px-2 py-[3px] rounded-full"
                  >
                    Activated
                  </span>
                  {/if}
                </div>

                <!-- Listings -->
                <div class="hidden md:block text-right text-[15px] font-medium num">
                  {agent.listings.length ?? 0}
                </div>

                <!-- Boosted -->
                <div
                  class="hidden md:block text-right text-[15px] font-medium num text-gold pr-5"
                >
                  {agent.boostedCount ?? 0}
                </div>

                <!-- Desktop Actions -->
                <div class="hidden md:flex justify-center gap-1.5">
                  <button data-view="a4"
                    onclick={() => toggleView(user.id)}
                    class={`inline-flex items-center justify-center text-[11px] font-medium px-6 py-1 rounded-full border-none cursor-pointer tt ${
                      expandedViews.has(user.id)
                        ? "bg-navy-dark text-white dark:bg-blue-bright"
                        : "text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] hover:bg-chalk-3"
                    }`}
                  >
                    {expandedViews.has(user.id) ? "Hide" : "View"}
                  </button>

                  <button onclick={() => viewSubAgentDetail(user.id)} 
                    data-edit="a4"
                    class="inline-flex items-center justify-center text-[11px] font-medium px-6 py-1 rounded-full border-none cursor-pointer tt text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] hover:bg-chalk-3"
                  >
                    Edit
                  </button>

                  {#if user.status}
                  <button data-toggle="a4" 
                    onclick={() => toggleAgentStatus(false, user.id)}
                    class="inline-flex items-center justify-center text-[11px] font-medium px-10 py-1 rounded-full border-none cursor-pointer tt text-ember bg-ember-light/40 hover:bg-ember-light">
                    Deactivate
                  </button>
                  {:else}
                  <button data-toggle="a4" 
                    onclick={() => toggleAgentStatus(true, user.id)}
                    class="inline-flex items-center justify-center text-[11px] font-medium px-10 py-1 rounded-full border-none cursor-pointer tt text-[#527B55] bg-[#EAF1E8] hover:bg-[#DDE9DA]">
                    Activate
                  </button>
                  {/if}
                </div>

                <!-- Mobile Contact -->
                <div
                  class="md:hidden mt-3 text-[12px] text-chalk-muted dark:text-[#6A7FA0] num"
                >
                  {user.phoneNumber} · Agent
                </div>

                <!-- Mobile Statistics -->
                <div class="md:hidden grid grid-cols-2 gap-2 mt-3">
                  <div class="bg-chalk-2 dark:bg-white/[.04] rounded-xl px-3 py-2">
                    <div
                      class="text-[9px] uppercase tracking-[.1em] text-chalk-muted dark:text-[#6A7FA0]"
                    >
                      Listings
                    </div>
                    <div class="text-[16px] font-medium num">38</div>
                  </div>

                  <div class="bg-chalk-2 dark:bg-white/[.04] rounded-xl px-3 py-2">
                    <div
                      class="text-[9px] uppercase tracking-[.1em] text-chalk-muted dark:text-[#6A7FA0]"
                    >
                      Boosted
                    </div>
                    <div class="text-[16px] font-medium num text-gold">6</div>
                  </div>
                </div>

                <!-- Mobile Actions -->
                <div
                  class="md:hidden grid grid-cols-3 gap-1.5 mt-3 justify-items-center"
                >
                  <button
                    onclick={() => toggleView(user.id)}
                    data-view="a1"
                    class={`text-[11px] font-medium px-3 py-1.5 rounded-full border-none cursor-pointer tt ${expandedViews.has(user.id) ? "bg-navy-dark text-white dark:bg-blue-bright" : "text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] hover:bg-chalk-3"}`}
                  >
                  {expandedViews.has(user.id) ? "Hide" : "View"}
                  </button>

                  <button
                    data-edit="a1"
                    onclick={() => viewSubAgentDetail(user.id)}
                    class="text-[11px] font-medium px-3 py-1.5 rounded-full border-none cursor-pointer tt text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] hover:bg-chalk-3"
                  >
                    Edit
                  </button>

                  {#if user.status}
                  <button
                    onclick={() => toggleAgentStatus(false, user.id)} 
                    data-toggle="a1"
                    class="text-[11px] font-medium px-3 py-1.5 rounded-full border-none cursor-pointer tt text-ember bg-ember-light/40 hover:bg-ember-light"
                  >
                    Deactivate
                  </button>
                  {:else}
                  <button
                    data-toggle="a1"
                    onclick={() => toggleAgentStatus(true, user.id)} 
                    class="text-[11px] font-medium px-3 py-1.5 rounded-full border-none cursor-pointer tt text-[#527B55] bg-[#EAF1E8] hover:bg-[#DDE9DA]"
                  >
                    Activate
                  </button>
                  {/if}
                </div>
              </div>

              {#if agent.listings.length > 0 && expandedViews.has(user.id)}
              <div class="px-4 sm:px-6 pb-5 pt-4 bg-chalk-2/60 dark:bg-white/[.02] border-t border-chalk-3 dark:border-white/[.06]">
                <div class="flex items-center justify-between gap-3 mb-3">
                  <div class="text-[12px] text-chalk-muted dark:text-[#6A7FA0] min-w-0">
                    Listings managed by
                    <span class="font-medium text-navy-dark dark:text-blue-100 capitalize">
                      {user.firstName} {user.lastName}
                    </span>
                  </div>

                  <a href="/agency/sub-agents/{user.id}"
                    class="text-[s clicked12px] text-blue-link dark:text-blue-bright no-underline whitespace-nowrap"
                  >
                    All {agent.listings.length ?? 0} →
                  </a>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {#each agent.listings as listing}
                  <!-- Listing 1 -->
                  <div class="prop-card bg-white dark:bg-[#0D1422] border border-chalk-3 dark:border-white/[.07] rounded-2xl overflow-hidden tt">
                    <div class="h-[130px] relative sky-1">
                      {#if listing.listingFor === ListingFor.SALE}
                      <span class="type-buy absolute top-2.5 left-2.5 text-[9px] font-semibold uppercase tracking-[.08em] px-2 py-[3px] rounded-full">
                        Sale
                      </span>
                      {:else}
                      <span class="type-rent absolute top-2.5 left-2.5 text-[9px] font-semibold uppercase tracking-[.08em] px-2 py-[3px] rounded-full">
                        Rent
                      </span>
                      {/if}

                      {#if listing.isBoosted}
                      <span class="sp-boosted absolute top-2.5 right-2.5 text-[9px] font-semibold uppercase tracking-[.06em] px-2 py-[3px] rounded-full">
                        Boosted
                      </span>
                      {/if}

                      <span class="absolute bottom-2 left-2.5 flex items-center gap-1 bg-gold/90 text-navy-deep text-[9px] font-semibold px-2 py-[3px] rounded-full">
                        <svg width="8" height="8" viewBox="0 0 14 14" fill="none">
                          <path
                            d="M7 1l1.5 3.5 3.5.5-2.5 2.4.6 3.5L7 9.5l-3.1 1.4.6-3.5L2 5l3.5-.5z"
                            stroke="currentColor"
                            stroke-width="1.3"
                            stroke-linejoin="round"
                          ></path>
                        </svg>
                        Boosted
                      </span>
                    </div>

                    <div class="p-4">
                      <div class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-snug mb-0.5" style="font-size: 16px">
                        <!-- ₦95M -->
                        {listing.priceCurrency} {currencyFormatter(listing.priceAmount)}/{translateTimePeriod(listing.paymentPeriod)}
                      </div>

                      <div class="text-[12px] font-medium text-navy-dark dark:text-blue-100 truncate mb-0.5 capitalize">
                        {listing.title}
                      </div>

                      <div class="text-[11px] text-chalk-muted dark:text-[#6A7FA0] truncate mb-3">
                        {listing.address}
                      </div>

                      <div class="flex items-center gap-3 text-[11px] text-chalk-muted dark:text-[#6A7FA0] pb-3 mb-3 border-b border-chalk-3 dark:border-white/[.06]">
                        <span>3bd</span>
                        <span class="text-chalk-4 dark:text-white/20">·</span>
                        <span>3ba</span>
                        <span class="text-chalk-4 dark:text-white/20">·</span>
                        <span>{listing.sizeSqm}m²</span>
                      </div>

                      <div class="flex gap-4 mb-3">
                        <div class="text-center">
                          <div class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-none" style="font-size: 14px">
                            {formatCompactNumber(listing.viewCount)}
                          </div>
                          <div class="text-[9px] text-chalk-muted dark:text-[#6A7FA0] uppercase tracking-[.08em] mt-0.5">
                            Views
                          </div>
                        </div>

                        <div class="text-center">
                          <div class="font-display font-semibold text-navy-dark dark:text-blue-100 leading-none" style="font-size: 14px">
                            {formatCompactNumber(listing.enquiryCount)}
                          </div>
                          <div class="text-[9px] text-chalk-muted dark:text-[#6A7FA0] uppercase tracking-[.08em] mt-0.5">
                            Enquiries
                          </div>
                        </div>

                        <div class="ml-auto text-right">
                          <div class="text-[10px] text-chalk-muted dark:text-[#6A7FA0]">
                            Updated
                          </div>
                          <div class="text-[11px] font-medium text-navy-dark dark:text-blue-100">
                            {formatDate(listing.dateUpdated)}
                          </div>
                        </div>
                      </div>

                      <div class="flex gap-1.5">
                        {#if !listing.isBoosted}
                        <button
                          onclick={() => boostListing(listing.id)}
                          data-toast="Boost plans open here"
                          class="flex-1 py-2 text-[11px] font-medium text-gold bg-gold/10 hover:bg-gold/20 rounded-full border-none cursor-pointer tt"
                        >
                          ⭐ Boost
                        </button>
                        {/if}

                        <button
                          onclick={() => goto(`/agency/listings/edit/${listing.id}`)}
                          data-toast="Listing editor opens here"
                          class="flex-1 py-2 text-[11px] font-medium text-navy-dark dark:text-blue-100 bg-chalk-2 dark:bg-white/[.06] hover:bg-chalk-3 rounded-full border-none cursor-pointer tt"
                        >
                          Edit
                        </button>

                        <button
                          onclick={() => archiveListing(listing.id)}
                          data-toast="Listing archived"
                          class="flex-1 py-2 text-[11px] font-medium text-ember bg-ember-light/40 hover:bg-ember-light rounded-full border-none cursor-pointer tt"
                        >
                          Archive
                        </button>
                      </div>
                    </div>
                  </div>
                  {/each}
                </div>
              </div>
              {/if}
            </div>
            {/each}

          </div>
        </div>

        <!-- PAGINATION -->
        {#if paginationControl && subAgents.length > 0}
          <Pagination
            currentPage={paginationControl.currentPage}
            pageSize={paginationControl.pageSize}
            totalCount={paginationControl.totalCount}
            totalPages={paginationControl.totalPages}
            hasNext={paginationControl.hasNext}
            hasPrevious={paginationControl.hasPrevious}
            onPageChange={handlePageChange}
            onPerPageChange={handlePerPageChange}
          />
        {/if}
        {/if}
        </div>

        {#if subAgents.length <= 0}
        <!-- EMPTY STATE -->
        <div id="empty" class="bg-white dark:bg-[#0D1422] border-2 border-dashed border-chalk-3 dark:border-white/[.08] rounded-2xl text-center px-6 py-14 tt">
          <div
            class="w-12 h-12 rounded-full bg-blue-bright/10 flex items-center justify-center mx-auto mb-4"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle
                cx="7"
                cy="7"
                r="4"
                stroke="#4A90E2"
                stroke-width="1.4"
              ></circle>
              <path
                d="M1 18c0-3 2.7-5 6-5s6 2 6 5M16 6v6M13 9h6"
                stroke="#4A90E2"
                stroke-width="1.4"
                stroke-linecap="round"
              ></path>
            </svg>
          </div>

          <h3
            id="emptyTitle"
            class="font-display font-light text-[22px] mb-1.5"
          >
            No sub-agents <em class="italic">yet.</em>
          </h3>

          <p
            id="emptyMsg"
            class="text-[13px] font-light text-chalk-muted dark:text-[#6A7FA0] max-w-[360px] mx-auto mb-5"
          ></p>

          <button
            type="button"
            data-add=""
            class="inline-flex items-center gap-2 text-[13px] font-medium text-white bg-ember hover:bg-ember-deep px-6 py-2.5 rounded-full tt cursor-pointer border-none"
          >
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
              <path
                d="M7 1v12M1 7h12"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              ></path>
            </svg>
            Add Sub-Agent
          </button>
        </div>
        {/if}
    </div>
  </div>
</main>
</div>

{#if isCreateModalOpen}
<!-- CREATE SUB-AGENT MODAL -->
<div id="createModal" data-modal class="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="createTitle">
  <div class="modal-bg absolute inset-0" data-close></div>
  <div class="relative w-full max-w-[520px] max-h-[92vh] flex flex-col bg-white dark:bg-[#0D1422] rounded-2xl overflow-hidden shadow-2xl scale-in border border-chalk-3 dark:border-white/[.07] tt">
    <div class="px-5 sm:px-6 py-5 border-b border-chalk-3 dark:border-white/[.07] flex items-center justify-between gap-3 flex-shrink-0">
      <div class="min-w-0">
        <h2 id="createTitle" class="font-display font-light text-navy-dark dark:text-blue-100" style="font-size:20px">Create <em class="italic text-blue-bright">sub-agent.</em></h2>
        <p class="text-[12px] text-chalk-muted dark:text-[#6A7FA0] mt-0.5 truncate">Login details are sent to their email.</p>
      </div>
      <button onclick={() => isCreateModalOpen = false} type="button" data-close aria-label="Close" class="w-8 h-8 rounded-full bg-chalk-2 dark:bg-white/[.06] flex items-center justify-center cursor-pointer hover:bg-chalk-3 dark:hover:bg-white/10 tt border-none flex-shrink-0">
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none" class="text-chalk-muted dark:text-[#6A7FA0]"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </button>
    </div>
    <form onsubmit={handleNewAgentSubmit} data-form="create" novalidate class="p-5 sm:p-6 overflow-y-auto space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="field min-w-0 ">
          <label for="c_first_name" class="block text-[11px] font-medium tracking-[.08em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-1.5">First name <span class="text-ember">*</span></label>
          <input id="c_first_name" 
            name="first_name" 
            type="text" 
            data-field 
            required 
            placeholder="e.g. Adaeze" 
            class="inp" 
            autocomplete="off" 
            bind:value={createSubAgentFormData.firstName}
            oninput={(e) => setCreateSubAgentFormField('firstName', (e.target as HTMLInputElement).value)}
          />
        </div>
        <div class="field min-w-0 ">
          <label for="c_last_name" class="block text-[11px] font-medium tracking-[.08em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-1.5">Last name <span class="text-ember">*</span></label>
          <input id="c_last_name" 
            name="last_name" 
            bind:value={createSubAgentFormData.lastName}
            oninput={(e) => setCreateSubAgentFormField('lastName', (e.target as HTMLInputElement).value)}
            type="text" 
            data-field 
            required 
            placeholder="e.g. Mba" 
            class="inp" 
            autocomplete="off" 
          />
        </div>
        <div class="field min-w-0 sm:col-span-2">
          <label for="c_email" class="block text-[11px] font-medium tracking-[.08em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-1.5">Email <span class="text-ember">*</span></label>
          <input id="c_email" 
            bind:value={createSubAgentFormData.email}
            oninput={(e) => setCreateSubAgentFormField('email', (e.target as HTMLInputElement).value)}
            name="email" 
            type="email" 
            data-field 
            required 
            placeholder="name@agency.com" 
            class="inp" 
            autocomplete="off" 
          />
        </div>
        <div class="field min-w-0 sm:col-span-2">
          <!-- Fix the on_input handler -->
          <PhoneInput
            isRequired={true}
            onchange={(country) => selectCountry(country)}
            oninput={(e) => {
              setCreateSubAgentFormField("phoneNumber", (e.target as HTMLInputElement).value);
              handlePhoneNoInput(e);
            }} 
            countries={countries.map((country) => ({...country, isPinned: country.id === selected.id}))} 
            selectedCountry={{...selected, isPinned: true}}  
          />
        </div>
      </div>
      <div class="flex gap-3 pt-2">
        <button onclick={() => isCreateModalOpen = false} 
          type="button" 
          data-close 
          class="flex-1 py-3 text-[13px] font-medium text-chalk-muted dark:text-[#6A7FA0] bg-chalk-2 dark:bg-[#1A2438] rounded-full cursor-pointer hover:bg-chalk-3 tt border-none">
          Cancel
        </button>
        <button type="submit" 
          class="flex-1 py-3 text-[13px] font-medium text-white bg-ember hover:bg-ember-deep rounded-full border-none cursor-pointer tt">
          Save sub-agent
        </button>
      </div>
    </form>
  </div>
</div>
{/if}

{#if isUpdateModalOpen && selectedAgent}
<!-- UPDATE SUB-AGENT MODAL -->
<div id="updateModal" data-modal class="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="updateTitle">
  <div class="modal-bg absolute inset-0" data-close></div>
  <div class="relative w-full max-w-[520px] max-h-[92vh] flex flex-col bg-white dark:bg-[#0D1422] rounded-2xl overflow-hidden shadow-2xl scale-in border border-chalk-3 dark:border-white/[.07] tt">
    <div class="px-5 sm:px-6 py-5 border-b border-chalk-3 dark:border-white/[.07] flex items-center justify-between gap-3 flex-shrink-0">
      <div class="min-w-0">
        <h2 id="updateTitle" class="font-display font-light text-navy-dark dark:text-blue-100" style="font-size:20px">Update <em class="italic text-blue-bright">sub-agent.</em></h2>
        <p id="updateSub" class="text-[12px] text-chalk-muted dark:text-[#6A7FA0] mt-0.5 truncate"></p>
      </div>
      <button onclick={() => isUpdateModalOpen = false} type="button" data-close aria-label="Close" class="w-8 h-8 rounded-full bg-chalk-2 dark:bg-white/[.06] flex items-center justify-center cursor-pointer hover:bg-chalk-3 dark:hover:bg-white/10 tt border-none flex-shrink-0">
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none" class="text-chalk-muted dark:text-[#6A7FA0]"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </button>
    </div>
    <form onsubmit={handleUpdateAgentSubmit} data-form="update" novalidate class="p-5 sm:p-6 overflow-y-auto space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="field min-w-0 ">
          <label for="u_first_name" class="block text-[11px] font-medium tracking-[.08em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-1.5">First name <span class="text-ember">*</span></label>
          <input id="u_first_name" 
            bind:value={updateSubAgentFormData.firstName}
            oninput={(e) => setUpdateSubAgentFormField('firstName', (e.target as HTMLInputElement).value)}
            name="first_name" 
            type="text" 
            data-field 
            required 
            placeholder="e.g. Adaeze" 
            class="inp" 
            autocomplete="off" 
          />
        </div>
        <div class="field min-w-0 ">
          <label for="u_last_name" class="block text-[11px] font-medium tracking-[.08em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-1.5">Last name <span class="text-ember">*</span></label>
          <input id="u_last_name" 
            bind:value={updateSubAgentFormData.lastName}
            oninput={(e) => setUpdateSubAgentFormField('lastName', (e.target as HTMLInputElement).value)}
            name="last_name" 
            type="text" 
            data-field 
            required 
            placeholder="e.g. Mba" 
            class="inp" 
            autocomplete="off" 
          />
        </div>
        <div class="field min-w-0 sm:col-span-2">
          <label for="u_email" class="block text-[11px] font-medium tracking-[.08em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-1.5">Email <span class="text-ember">*</span></label>
          <input id="u_email" 
            name="email" 
            bind:value={updateSubAgentFormData.email}
            oninput={(e) => setUpdateSubAgentFormField('email', (e.target as HTMLInputElement).value)}
            type="email" 
            data-field 
            required 
            placeholder="name@agency.com" 
            class="inp" 
            autocomplete="off" 
          />
        </div>
        <div class="field min-w-0 sm:col-span-2">
        <!-- Fix the on_input handler -->
          <PhoneInput 
            isRequired={true}
            onchange={(country) => selectCountry(country)}
            oninput={(e) => {
              setUpdateSubAgentFormField("phoneNumber", (e.target as HTMLInputElement).value);
              handlePhoneNoInput(e);
            }} 
            countries={countries.map((country) => ({...country, isPinned: country.id === selected.id}))} 
            selectedCountry={{...selected, isPinned: true}}  
          />
        </div>
        <div class="field min-w-0 sm:col-span-2">
          <label for="u_status" class="block text-[11px] font-medium tracking-[.08em] uppercase text-chalk-muted dark:text-[#6A7FA0] mb-1.5">Status <span class="text-ember">*</span></label>
          <div class="sel-wrap w-full">
            <select id="u_status" 
              name="status" 
              data-field 
              required 
              onchange={(e) => {
                const value = (e.currentTarget as HTMLSelectElement).value;
                const result = value === "activated" ? true : false;
                setUpdateSubAgentFormField('isActive', result);
              }}
              class="inp appearance-none pr-8 cursor-pointer">
              <option value="" disabled>Select status</option>
              {#each ["activated", "deactivated"] as _}
              <option value={_}>
                {capitalize(_)}
              </option>
              {/each}
            </select>
          </div>
        </div>
      </div>
      <div class="flex gap-3 pt-2">
        <button onclick={() => isUpdateModalOpen = false} 
          type="button" 
          data-close 
          class="flex-1 py-3 text-[13px] font-medium text-chalk-muted dark:text-[#6A7FA0] bg-chalk-2 dark:bg-[#1A2438] rounded-full cursor-pointer hover:bg-chalk-3 tt border-none">
          Cancel
        </button>
        <button type="submit"
          class="flex-1 py-3 text-[13px] font-medium text-white bg-ember hover:bg-ember-deep rounded-full border-none cursor-pointer tt">
          Save changes
        </button>
      </div>
    </form>
  </div>
</div>
{/if}

<style>
.tt{transition:background-color .3s,color .3s,border-color .3s}
.num{font-feature-settings:"lnum" 1,"tnum" 1;font-variant-numeric:lining-nums tabular-nums}
.scrollbar-hide::-webkit-scrollbar{display:none}.scrollbar-hide{scrollbar-width:none}
@keyframes pulse-dot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}
.pulse-dot{animation:pulse-dot 2.2s infinite}
@keyframes scaleIn{from{opacity:0;transform:scale(.97) translateY(8px)}to{opacity:1;transform:none}}
.scale-in{animation:scaleIn .26s cubic-bezier(.22,.68,0,1.2) both}
.sb-link.active{background:rgba(74,144,226,.12);color:#4A90E2;font-weight:500}
.sb-link:not(.active):hover{background:rgba(10,36,99,.05)}:global([data-theme="dark"]) .sb-link:not(.active):hover{background:rgba(255,255,255,.04)}
#sbOverlay{opacity:0;pointer-events:none;transition:opacity .3s}#sbOverlay.open{opacity:1;pointer-events:all}
#dashSb{transition:transform .3s cubic-bezier(.4,0,.2,1)}
.sp-active{background:#EFF3EE;color:#4A7848}:global([data-theme="dark"]) .sp-active{background:rgba(74,120,72,.2);color:#7DBF7A}
.sp-archived{background:#F5D5C5;color:#5C2416}:global([data-theme="dark"]) .sp-archived{background:rgba(192,96,53,.15);color:#EDBA9B}
.sp-taken{background:#E8EDF5;color:#1F3F6A}:global([data-theme="dark"]) .sp-taken{background:rgba(74,112,160,.15);color:#8DAACC}
.sp-boosted{background:#FBF6E9;color:#8A6A10}:global([data-theme="dark"]) .sp-boosted{background:rgba(212,174,58,.15);color:#D4AE3A}
.sp-draft{background:rgba(10,36,99,.06);color:#4A70A0}:global([data-theme="dark"]) .sp-draft{background:rgba(74,112,160,.1);color:#8DAACC}
.type-buy{background:rgba(192,96,53,.1);color:#C06035}:global([data-theme="dark"]) .type-buy{background:rgba(192,96,53,.15);color:#EDBA9B}
.type-rent{background:rgba(10,36,99,.07);color:#1F3F6A}:global([data-theme="dark"]) .type-rent{background:rgba(74,112,160,.15);color:#8DAACC}
.type-virtual{background:rgba(74,120,72,.1);color:#4A7848}:global([data-theme="dark"]) .type-virtual{background:rgba(74,120,72,.18);color:#7DBF7A}
.sky-1{background:linear-gradient(160deg,#0E2444 0%,#1F3F6A 55%,#4A70A0 100%)}
.sky-2{background:linear-gradient(160deg,#0A2463 0%,#0E2444 45%,#1F3F6A 100%)}
.sky-3{background:linear-gradient(155deg,#1F3F6A 0%,#4A70A0 60%,#8DAACC 100%)}
.sky-4{background:linear-gradient(160deg,#060E1C 0%,#0A2463 50%,#1F3F6A 100%)}
.sky-5{background:linear-gradient(160deg,#0E2444 0%,#1a3255 40%,#4A70A0 100%)}
.sky-6{background:linear-gradient(155deg,#0A2463 0%,#1F3F6A 55%,#4A70A0 100%)}
.prop-card{transition:transform .22s,box-shadow .22s,border-color .22s}
.prop-card:hover{transform:translateY(-2px);box-shadow:0 14px 40px rgba(10,36,99,.10)}
:global([data-theme="dark"]) .prop-card:hover{box-shadow:0 14px 40px rgba(0,0,0,.38)}
.urow{transition:background .2s}
.urow:hover{background:rgba(247,243,236,.7)}:global([data-theme="dark"]) .urow:hover{background:rgba(255,255,255,.025)}
/* pagination (from agency-properties.html) */
.pgbtn.active{background:#0A2463;color:white;border-color:#0A2463}
:global([data-theme="dark"]) .pgbtn.active{background:#4A90E2;border-color:#4A90E2}
/* filter chips (from agency-properties.html) */
.ptab.active{background:white;color:#0A2463;box-shadow:0 1px 4px rgba(10,36,99,.12)}
:global([data-theme="dark"]) .ptab.active{background:#131C2E;color:#E8EDF5}
/* select wrapper arrow */
.sel-wrap{position:relative;display:inline-block}
.sel-wrap::after{content:'▾';position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:11px;color:#8C8070;pointer-events:none}
:global([data-theme="dark"]) .sel-wrap::after{color:#6A7FA0}
:global([data-theme="dark"]) select option{background:#1A2438;color:#E8EDF5}
.modal-bg{background:rgba(6,14,28,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.inp{background:#fff;border:1.5px solid #EDE7DC;border-radius:10px;padding:9px 13px;font-family:'DM Sans',sans-serif;font-size:13px;color:#0A2463;outline:none;width:100%;transition:border-color .2s}
.inp:focus{border-color:rgba(74,144,226,.55)}:global([data-theme="dark"]) .inp{background:#1A2438;border-color:rgba(255,255,255,.1);color:#E8EDF5}
.inp[aria-invalid="true"]{border-color:#C06035}
.inp::placeholder{color:#8C8070}:global([data-theme="dark"]) .inp::placeholder{color:#4A5568}
#toast{transition:opacity .3s,transform .3s}
</style>