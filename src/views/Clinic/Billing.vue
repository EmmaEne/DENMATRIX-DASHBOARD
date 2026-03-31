<template>
  <AdminLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Billing & Plans</h2>
        <div class="flex items-center gap-3">
          <button class="bg-brand-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-theme-xs">Upgrade Plan</button>
        </div>
      </div>

      <div class="grid grid-cols-12 gap-6">
          <!-- Overview -->
          <div class="col-span-12 xl:col-span-4">
              <div class="rounded-2xl border border-brand-500 bg-brand-500/5 p-8 dark:border-brand-500/20 shadow-theme-md relative overflow-hidden">
                  <div class="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-brand-500/10 blur-xl opacity-20"></div>
                  <h3 class="text-brand-500 font-bold uppercase tracking-widest text-[10px] mb-4">Current Subscription</h3>
                  <h2 class="text-3xl font-bold text-gray-800 dark:text-white mb-2">Growth Plan</h2>
                  <p class="text-sm text-gray-500 mb-8 font-medium italic">$199 / Month • Next Renewal: April 12</p>

                  <div class="space-y-4">
                      <div class="flex justify-between items-center text-xs">
                          <span class="text-gray-500 font-bold uppercase italic tracking-widest">Leads Tracked</span>
                          <span class="text-gray-800 dark:text-white font-bold">1,245 / 5,000</span>
                      </div>
                      <div class="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div class="h-full bg-brand-500" style="width: 25%"></div>
                      </div>

                      <div class="flex justify-between items-center text-xs pt-2">
                         <span class="text-gray-500 font-bold uppercase italic tracking-widest">AI Credits</span>
                         <span class="text-gray-800 dark:text-white font-bold">842 / 1,000</span>
                     </div>
                     <div class="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                         <div class="h-full bg-warning-500" style="width: 84%"></div>
                     </div>
                  </div>
              </div>
          </div>

          <!-- Payment History -->
          <div class="col-span-12 xl:col-span-8">
              <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 h-full">
                  <h3 class="font-bold text-gray-800 text-lg dark:text-white/90 mb-6">Payment History</h3>
                  <div class="overflow-x-auto">
                      <table class="w-full text-left">
                          <thead>
                              <tr class="bg-gray-50/50 dark:bg-gray-800/10 text-theme-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-gray-800">
                                  <th class="px-5 py-4">Invoice ID</th>
                                  <th class="px-5 py-4">Date</th>
                                  <th class="px-5 py-4">Amount</th>
                                  <th class="px-5 py-4">Status</th>
                                  <th class="px-5 py-4 text-right">Receipt</th>
                              </tr>
                          </thead>
                          <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
                              <tr v-for="inv in invoices" :key="inv.id" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                                  <td class="px-5 py-4 font-bold text-gray-800 dark:text-white/90">{{ inv.id }}</td>
                                  <td class="px-5 py-4 text-xs text-gray-500 dark:text-gray-400">{{ inv.date }}</td>
                                  <td class="px-5 py-4 text-xs font-bold text-gray-800 dark:text-white">${{ inv.amount }}</td>
                                  <td class="px-5 py-4">
                                      <span class="inline-flex rounded-full bg-success-50 px-2 py-0.5 text-[10px] font-bold text-success-600 dark:bg-success-500/15 uppercase">Paid</span>
                                  </td>
                                  <td class="px-5 py-4 text-right pr-6">
                                      <button class="text-brand-500 hover:underline text-xs font-bold italic uppercase tracking-widest">Download</button>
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
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'

const invoices = ref([
    { id: 'INV-39423', date: 'March 12, 2024', amount: '199.00' },
    { id: 'INV-39422', date: 'Feb 12, 2024', amount: '199.00' },
    { id: 'INV-39421', date: 'Jan 12, 2024', amount: '199.00' },
    { id: 'INV-39420', date: 'Dec 12, 2023', amount: '49.00' },
])
</script>
