<template>
  <AdminLayout>
    <div class="grid grid-cols-12 gap-4 md:gap-6">
      <!-- Top Metrics -->
      <div class="col-span-12">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          <!-- Revenue -->
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
            <div class="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
              <PieChartIcon class="text-gray-800 dark:text-white/90" />
            </div>
            <div class="flex items-end justify-between mt-5">
              <div>
                <span class="text-sm text-gray-500 dark:text-gray-400">Monthly Revenue</span>
                <h4 class="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">$45,234</h4>
              </div>
              <span class="flex items-center gap-1 rounded-full bg-success-50 py-0.5 pl-2 pr-2.5 text-sm font-medium text-success-600 dark:bg-success-500/15 dark:text-success-500">
                <PlusIcon class="w-3 h-3" /> 12%
              </span>
            </div>
          </div>
          
          <!-- Leads -->
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
            <div class="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
              <UserGroupIcon class="text-gray-800 dark:text-white/90" />
            </div>
            <div class="flex items-end justify-between mt-5">
              <div>
                <span class="text-sm text-gray-500 dark:text-gray-400">Leads Today</span>
                <h4 class="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">{{ leadsTodayCount }}</h4>
              </div>
              <span class="flex items-center gap-1 rounded-full bg-success-50 py-0.5 pl-2 pr-2.5 text-sm font-medium text-success-600 dark:bg-success-500/15 dark:text-success-500">
                <PlusIcon class="w-3 h-3" /> 8%
              </span>
            </div>
          </div>

          <!-- Conversion -->
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
            <div class="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
              <BarChartIcon class="text-gray-800 dark:text-white/90" />
            </div>
            <div class="flex items-end justify-between mt-5">
              <div>
                <span class="text-sm text-gray-500 dark:text-gray-400">Conversion Rate</span>
                <h4 class="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">18.5%</h4>
              </div>
              <span class="text-xs text-gray-400">Target: 20%</span>
            </div>
          </div>

          <!-- Active Campaigns -->
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
            <div class="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
              <GridIcon class="text-gray-800 dark:text-white/90" />
            </div>
            <div class="flex items-end justify-between mt-5">
              <div>
                <span class="text-sm text-gray-500 dark:text-gray-400">Active Campaigns</span>
                <h4 class="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">{{ campaignsCount }}</h4>
              </div>
              <span class="text-theme-xs rounded-full bg-brand-50 px-2 py-0.5 font-medium text-brand-500 dark:bg-brand-500/15">Live</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Access Hub -->
      <div class="col-span-12 mt-6">
        <h3 class="mb-5 text-lg font-bold text-gray-800 dark:text-white/90">Quick Access Hub</h3>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          <router-link to="/ads-campaigns" class="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:shadow-theme-md dark:border-gray-800 dark:bg-white/[0.03]">
             <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/10">
                <PieChartIcon class="w-6 h-6" />
             </div>
             <div>
                <h4 class="text-sm font-bold text-gray-800 dark:text-white/90">Campaigns</h4>
                <p class="text-theme-xs text-gray-400">Marketing Results</p>
             </div>
          </router-link>

          <router-link to="/integrations" class="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:shadow-theme-md dark:border-gray-800 dark:bg-white/[0.03]">
             <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500 dark:bg-orange-500/10">
                <PlugInIcon class="w-6 h-6" />
             </div>
             <div>
                <h4 class="text-sm font-bold text-gray-800 dark:text-white/90">Integrations</h4>
                <p class="text-theme-xs text-gray-400">Connected Apps</p>
             </div>
          </router-link>

          <router-link to="/team" class="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:shadow-theme-md dark:border-gray-800 dark:bg-white/[0.03]">
             <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-success-50 text-success-500 dark:bg-success-500/10">
                <UserCircleIcon class="w-6 h-6" />
             </div>
             <div>
                <h4 class="text-sm font-bold text-gray-800 dark:text-white/90">Team</h4>
                <p class="text-theme-xs text-gray-400">Staff Access</p>
             </div>
          </router-link>

          <router-link to="/billing" class="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:shadow-theme-md dark:border-gray-800 dark:bg-white/[0.03]">
             <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-500 dark:bg-blue-500/10">
                <GridIcon class="w-6 h-6" />
             </div>
             <div>
                <h4 class="text-sm font-bold text-gray-800 dark:text-white/90">Billing</h4>
                <p class="text-theme-xs text-gray-400">Plans & Invoices</p>
             </div>
          </router-link>
        </div>
      </div>

      <!-- Main Charts Section -->
      <div class="col-span-12 xl:col-span-8">
        <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <div class="flex items-center justify-between mb-6">
            <h3 class="font-bold text-gray-800 text-lg dark:text-white/90">AI Alert: High Risk Patients</h3>
            <button class="text-brand-500 text-sm font-medium hover:underline">View All</button>
          </div>
          <div class="space-y-4">
            <div v-for="i in 3" :key="i" class="flex items-center gap-4 p-4 rounded-xl bg-error-50 dark:bg-error-500/10 border border-error-100 dark:border-error-500/20">
              <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white dark:bg-gray-900 text-error-500">
                <BellIcon class="w-5 h-5" />
              </div>
              <div>
                <h5 class="text-sm font-bold text-gray-800 dark:text-white/90">Emergency: Patient #{{ 1024 + i }}</h5>
                <p class="text-theme-xs text-gray-500 dark:text-gray-400">High risk score detected in recent scan. Instant AI evaluation recommended.</p>
              </div>
              <button @click="$router.push('/patients')" class="ml-auto rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-error-500 shadow-sm hover:bg-gray-50 dark:bg-gray-900">Review</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Sidebar: Conversion Funnel -->
      <div class="col-span-12 xl:col-span-4">
        <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 h-full">
          <h3 class="font-bold text-gray-800 text-lg dark:text-white/90 mb-6">Lead Funnel</h3>
          <div class="space-y-6">
            <div>
              <div class="flex justify-between mb-2">
                <span class="text-sm text-gray-500">New Leads</span>
                <span class="text-sm font-bold text-gray-800 dark:text-white">{{ funnelStats.new }}</span>
              </div>
              <div class="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800">
                <div class="h-full rounded-full bg-brand-500" :style="{ width: funnelStats.new > 0 ? '100%' : '0%' }"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-2">
                <span class="text-sm text-gray-500">Contacted</span>
                <span class="text-sm font-bold text-gray-800 dark:text-white">{{ funnelStats.contacted }}</span>
              </div>
              <div class="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800">
                <div class="h-full rounded-full bg-brand-400" :style="{ width: (funnelStats.contacted / (funnelStats.new || 1) * 100) + '%' }"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-2">
                <span class="text-sm text-gray-500">Booked</span>
                <span class="text-sm font-bold text-gray-800 dark:text-white">{{ funnelStats.booked }}</span>
              </div>
              <div class="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800">
                <div class="h-full rounded-full bg-brand-300" :style="{ width: (funnelStats.booked / (funnelStats.new || 1) * 100) + '%' }"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-2">
                <span class="text-sm text-gray-500">Completed</span>
                <span class="text-sm font-bold text-gray-800 dark:text-white">{{ funnelStats.completed }}</span>
              </div>
              <div class="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800">
                <div class="h-full rounded-full bg-success-500" :style="{ width: (funnelStats.completed / (funnelStats.new || 1) * 100) + '%' }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { useData } from '@/composables/useData'
import {
  PieChartIcon,
  UserGroupIcon,
  BarChartIcon,
  GridIcon,
  PlusIcon,
  BellIcon,
  PlugInIcon,
  UserCircleIcon,
} from '@/icons'

const { funnelStats, campaignsCount, leadsTodayCount, fetchLeads, fetchCampaigns } = useData()

onMounted(() => {
    fetchLeads()
    fetchCampaigns()
})
</script>
