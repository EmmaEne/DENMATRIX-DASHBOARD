<template>
  <AdminLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Ads Campaigns</h2>
        <button class="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 shadow-theme-xs">
          <PlusIcon class="w-4 h-4" /> Create Campaign
        </button>
      </div>

      <!-- Analytics Row -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 shadow-theme-xs">
            <span class="text-theme-xs text-gray-400 font-bold uppercase tracking-wider">Total Ad Spend</span>
            <div class="mt-2 flex items-baseline gap-2">
                <h4 class="text-2xl font-bold text-gray-800 dark:text-white/90">$12,450</h4>
                <span class="text-xs text-success-500 font-medium">Monthly +5%</span>
            </div>
          </div>
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 shadow-theme-xs">
            <span class="text-theme-xs text-gray-400 font-bold uppercase tracking-wider">Average CTR</span>
            <div class="mt-2 flex items-baseline gap-2">
                <h4 class="text-2xl font-bold text-gray-800 dark:text-white/90">4.2%</h4>
                <span class="text-xs text-success-500 font-medium">+1.2%</span>
            </div>
          </div>
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 shadow-theme-xs">
            <span class="text-theme-xs text-gray-400 font-bold uppercase tracking-wider">Cost per Lead (CPL)</span>
            <div class="mt-2 flex items-baseline gap-2">
                <h4 class="text-2xl font-bold text-gray-800 dark:text-white/90">$8.40</h4>
                <span class="text-xs text-success-500 font-medium">-12% Optimization</span>
            </div>
          </div>
      </div>

      <div class="grid grid-cols-12 gap-4 md:gap-6">
        <!-- Campaign Builder Side -->
        <div class="col-span-12 xl:col-span-5">
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
            <h3 class="font-bold text-gray-800 text-lg dark:text-white/90 mb-6 flex items-center gap-2">
               <SettingsIcon class="w-5 h-5 text-gray-400" />
               Campaign Settings
            </h3>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-400 mb-1">Platform</label>
                <select class="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:border-brand-500 focus:ring-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
                  <option>Meta (Facebook & Instagram)</option>
                  <option>Google Ads</option>
                  <option>TikTok Ads</option>
                </select>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-400 mb-1">Budget (Daily)</label>
                  <input v-model="form.budget" type="number" placeholder="$50" class="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:border-brand-500 focus:ring-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-400 mb-1">Duration</label>
                  <input v-model="form.duration" type="number" placeholder="30 days" class="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:border-brand-500 focus:ring-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-400 mb-1">Target Location</label>
                <input type="text" placeholder="City, Radius" class="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:border-brand-500 focus:ring-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400" />
              </div>
              <div>
                  <button @click="handleCreate" :disabled="loading" class="w-full rounded-xl bg-brand-500 px-4 py-3 text-sm font-bold text-white hover:bg-brand-600 transition-colors shadow-theme-xs disabled:opacity-50">
                    <span v-if="loading">Generating...</span>
                    <span v-else>Generate Campaign Structure</span>
                  </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Active Campaigns Table -->
        <div class="col-span-12 xl:col-span-7">
          <div class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
             <div class="p-5 md:p-6 border-b border-gray-100 dark:border-gray-800">
                <h3 class="font-bold text-gray-800 dark:text-white/90">Active Campaigns</h3>
             </div>
             <div class="overflow-x-auto">
                <table class="w-full text-left">
                   <thead>
                      <tr class="bg-gray-50/50 dark:bg-gray-800/10 text-theme-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-gray-800">
                         <th class="px-5 py-4">Campaign Name</th>
                         <th class="px-5 py-4">Status</th>
                         <th class="px-5 py-4">Spend</th>
                         <th class="px-5 py-4">Leads</th>
                         <th class="px-5 py-4 text-right pr-6">Action</th>
                      </tr>
                   </thead>
                   <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
                      <tr v-for="c in campaigns" :key="c.id" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                         <td class="px-5 py-4">
                            <h5 class="text-sm font-bold text-gray-800 dark:text-white/90">{{ c.name }}</h5>
                            <span class="text-[10px] text-gray-400">Meta Ads • {{ c.id }}</span>
                         </td>
                         <td class="px-5 py-4">
                            <span 
                                @click="toggleCampaign(c.id, !c.active)"
                                :class="[c.active ? 'bg-success-50 text-success-600' : 'bg-gray-100 text-gray-500']" 
                                class="inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold cursor-pointer dark:bg-success-500/15 dark:text-success-400 uppercase"
                            >
                                {{ c.active ? 'Active' : 'Paused' }}
                            </span>
                         </td>
                         <td class="px-5 py-4 text-sm font-semibold text-gray-700 dark:text-gray-400">${{ c.spend }}</td>
                         <td class="px-5 py-4 text-sm font-semibold text-gray-700 dark:text-gray-400">{{ c.leads }}</td>
                         <td class="px-5 py-4 text-right pr-6">
                            <button class="p-2 text-gray-400 hover:text-brand-500 transition-colors"><HorizontalDots class="w-5 h-5" /></button>
                         </td>
                      </tr>
                   </tbody>
                </table>
             </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { PlusIcon, SettingsIcon, HorizontalDots } from '@/icons'
import { useData } from '@/composables/useData'

const { campaigns, fetchCampaigns, createCampaign, toggleCampaign } = useData()

const form = reactive({
    name: '',
    platform: 'Meta (Facebook & Instagram)',
    budget: 50,
    duration: 30,
    location: ''
})

const loading = ref(false)

onMounted(() => {
    fetchCampaigns()
})

const handleCreate = async () => {
    if (!form.name) {
        form.name = 'New Campaign ' + (campaigns.value.length + 1)
    }
    loading.value = true
    try {
        await createCampaign({
            ...form,
            spend: 0,
            leads: 0,
            ctr: 0,
            active: true
        })
        form.name = ''
        form.location = ''
    } finally {
        loading.value = false
    }
}
</script>
