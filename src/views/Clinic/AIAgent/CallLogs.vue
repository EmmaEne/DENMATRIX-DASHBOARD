<template>
  <AdminLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">AI Agent: Call Logs</h2>
        <div class="flex items-center gap-3">
          <button class="bg-gray-100 dark:bg-gray-800 p-2 rounded-lg text-gray-500 hover:text-gray-700">
            <RefreshIcon class="w-5 h-5" />
          </button>
          <div class="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
             <button class="bg-white shadow-theme-xs dark:bg-gray-900 text-gray-800 dark:text-white px-4 py-2 text-xs font-bold rounded-lg transition-all">Calls</button>
             <button class="text-gray-500 hover:text-gray-700 px-4 py-2 text-xs font-bold rounded-lg transition-all">Chats</button>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
         <div class="overflow-x-auto">
            <table class="w-full text-left">
               <thead>
                  <tr class="bg-gray-50/50 dark:bg-gray-800/10 text-theme-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-gray-800">
                     <th class="px-5 py-4">Status</th>
                     <th class="px-5 py-4">Caller ID</th>
                     <th class="px-5 py-4">Duration</th>
                     <th class="px-5 py-4">Booking Status</th>
                     <th class="px-5 py-4">AI Sentiment</th>
                     <th class="px-5 py-4 text-right pr-6">Recording</th>
                  </tr>
               </thead>
               <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
                  <tr v-for="call in calls" :key="call.id" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                     <td class="px-5 py-4">
                        <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800 text-brand-500">
                           <ChatIcon class="w-5 h-5" />
                        </div>
                     </td>
                     <td class="px-5 py-4">
                        <h5 class="text-sm font-bold text-gray-800 dark:text-white/90">+1 (483) 394-2200</h5>
                        <span class="text-[10px] text-gray-400 font-medium">New York • {{ call.date }}</span>
                     </td>
                     <td class="px-5 py-4 text-sm font-semibold text-gray-700 dark:text-gray-400">{{ call.duration }}s</td>
                     <td class="px-5 py-4">
                        <span :class="[call.booked ? 'bg-success-50 text-success-600' : 'bg-gray-100 text-gray-500']" class="rounded-full px-2 py-0.5 text-[10px] font-bold dark:bg-white/[0.03]">{{ call.booked ? 'Booked' : 'No booking' }}</span>
                     </td>
                     <td class="px-5 py-4">
                        <div class="flex items-center gap-2">
                           <div :class="[call.sentiment === 'Positive' ? 'bg-success-500' : 'bg-warning-500']" class="h-1.5 w-1.5 rounded-full"></div>
                           <span class="text-xs font-medium text-gray-800 dark:text-white/90">{{ call.sentiment }}</span>
                        </div>
                     </td>
                     <td class="px-5 py-4 text-right pr-6">
                        <button class="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400 ml-auto">
                           <PlusIcon class="w-4 h-4 rotate-90" /> Listen
                        </button>
                     </td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { ChatIcon, PlusIcon, RefreshIcon } from '@/icons'

const calls = ref([
    { id: 1, duration: 45, booked: true, sentiment: 'Positive', date: 'TODAY 2 PM' },
    { id: 2, duration: 120, booked: false, sentiment: 'Neutral', date: 'TODAY 1 PM' },
    { id: 3, duration: 85, booked: true, sentiment: 'Positive', date: 'YESTERDAY' },
    { id: 4, duration: 30, booked: false, sentiment: 'Positive', date: 'YESTERDAY' }
])
</script>
