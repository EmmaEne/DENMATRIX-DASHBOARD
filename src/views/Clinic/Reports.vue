<template>
  <AdminLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Reports & Analytics</h2>
        <div class="flex items-center gap-3">
            <div class="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
               <button class="bg-white shadow-theme-xs dark:bg-gray-900 text-gray-800 dark:text-white px-4 py-2 text-xs font-bold rounded-lg transition-all">7 Days</button>
               <button class="text-gray-500 hover:text-gray-700 px-4 py-2 text-xs font-bold rounded-lg transition-all">30 Days</button>
            </div>
            <button class="bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-gray-800 p-2 rounded-lg text-gray-400 hover:text-brand-500 transition-colors uppercase text-[10px] font-bold tracking-widest px-4">Export CSV</button>
        </div>
      </div>

      <!-- Advanced Stats -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-4 md:gap-6">
          <div v-for="stat in stats" :key="stat.name" class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 shadow-theme-xs flex flex-col justify-between">
            <span class="text-theme-xs text-gray-400 font-bold uppercase tracking-wider italic">{{ stat.name }}</span>
            <div class="mt-4 flex items-baseline gap-2">
                <h4 class="text-2xl font-bold text-gray-800 dark:text-white/90">{{ stat.value }}</h4>
                <span class="text-xs text-success-500 font-bold">{{ stat.change }}</span>
            </div>
          </div>
      </div>

      <div class="grid grid-cols-12 gap-6">
          <!-- Marketing ROI Chart Placeholder -->
          <div class="col-span-12 xl:col-span-8">
              <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 min-h-[400px] flex flex-col">
                  <h3 class="font-bold text-gray-800 text-lg dark:text-white/90 mb-6">Marketing ROI Over Time</h3>
                  <div class="grow flex items-end gap-3 pb-4">
                      <div v-for="i in 12" :key="i" class="flex-1 bg-brand-500/10 rounded-t-lg group relative cursor-pointer" :style="{ height: Math.random() * 80 + 20 + '%' }">
                          <div class="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">ROI: {{ Math.floor(Math.random() * 500) }}%</div>
                          <div class="h-full w-full bg-brand-500 group-hover:bg-brand-400 rounded-t-lg transition-all"></div>
                      </div>
                  </div>
              </div>
          </div>

          <!-- Lead Sources Funnel -->
          <div class="col-span-12 xl:col-span-4">
              <div class="rounded-2xl border border-gray-100 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 h-full">
                  <h3 class="font-bold text-gray-800 text-lg dark:text-white/90 mb-6">Lead Sources</h3>
                  <div class="space-y-6">
                      <div v-for="source in sources" :key="source.name">
                          <div class="flex justify-between mb-2">
                             <span class="text-xs font-bold text-gray-800 dark:text-white">{{ source.name }}</span>
                             <span class="text-xs font-bold text-gray-400">{{ source.percent }}%</span>
                          </div>
                          <div class="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                              <div :class="source.color" class="h-full rounded-full" :style="{ width: source.percent + '%' }"></div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'

const stats = ref([
    { name: 'Marketing ROI', value: '452%', change: '+12.5%' },
    { name: 'Patient LTV', value: '$2,450', change: '+5.4%' },
    { name: 'Cost per Lead', value: '$8.42', change: '-12%' },
    { name: 'Funnel Conv.', value: '18.5%', change: '+2.1%' }
])

const sources = ref([
    { name: 'Facebook Ads', percent: 62, color: 'bg-brand-500' },
    { name: 'Google Search', percent: 24, color: 'bg-success-500' },
    { name: 'Direct/Referral', percent: 14, color: 'bg-warning-500' }
])
</script>
