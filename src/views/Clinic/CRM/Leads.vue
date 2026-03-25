<template>
  <AdminLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">CRM (Leads)</h2>
        <div class="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
           <button @click="view = 'list'" :class="[view === 'list' ? 'bg-white shadow-theme-xs dark:bg-gray-900 text-gray-800 dark:text-white' : 'text-gray-500 hover:text-gray-700']" class="px-4 py-2 text-xs font-bold rounded-lg transition-all">List View</button>
           <button @click="view = 'pipeline'" :class="[view === 'pipeline' ? 'bg-white shadow-theme-xs dark:bg-gray-900 text-gray-800 dark:text-white' : 'text-gray-500 hover:text-gray-700']" class="px-4 py-2 text-xs font-bold rounded-lg transition-all">Pipeline View</button>
        </div>
      </div>

      <!-- List View -->
      <div v-if="view === 'list'" class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
         <div class="p-5 md:p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
            <h3 class="font-bold text-gray-800 dark:text-white/90">Recent Leads</h3>
            <button class="bg-brand-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-theme-xs"><PlusIcon class="w-4 h-4" /> Add Lead</button>
         </div>
         <div class="overflow-x-auto">
            <table class="w-full text-left">
               <thead>
                  <tr class="bg-gray-50/50 dark:bg-gray-800/10 text-theme-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-gray-800">
                     <th class="px-5 py-4">Name</th>
                     <th class="px-5 py-4">Phone</th>
                     <th class="px-5 py-4">Source</th>
                     <th class="px-5 py-4">Status</th>
                     <th class="px-5 py-4">Staff</th>
                     <th class="px-5 py-4">Date</th>
                  </tr>
               </thead>
               <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
                  <tr v-for="lead in leads" :key="lead.name" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors cursor-pointer">
                     <td class="px-5 py-4 font-bold text-gray-800 dark:text-white/90">{{ lead.name }}</td>
                     <td class="px-5 py-4 text-theme-sm text-gray-500 dark:text-gray-400">{{ lead.phone }}</td>
                     <td class="px-5 py-4">
                        <span :class="[lead.source === 'Facebook' ? 'bg-brand-50 text-brand-500' : 'bg-gray-100 text-gray-500']" class="px-2 py-0.5 rounded-full text-[10px] font-bold">{{ lead.source }}</span>
                     </td>
                     <td class="px-5 py-4">
                        <span :class="[lead.status === 'New' ? 'text-brand-500 bg-brand-50' : 'text-success-500 bg-success-50']" class="rounded-full px-2 py-0.5 text-[10px] font-bold dark:bg-white/[0.03]">{{ lead.status }}</span>
                     </td>
                     <td class="px-5 py-4 flex items-center gap-2">
                        <div class="h-6 w-6 rounded-full bg-gray-100 overflow-hidden shrink-0"><img :src="lead.staffAvatar" /></div>
                        <span class="text-theme-sm text-gray-500 dark:text-gray-400 font-medium">{{ lead.assignedTo }}</span>
                     </td>
                     <td class="px-5 py-4 text-theme-xs text-gray-400 uppercase font-medium">{{ lead.date }}</td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>

      <!-- Pipeline View -->
      <div v-else class="flex gap-4 overflow-x-auto pb-6 custom-scrollbar min-h-[600px]">
         <div v-for="stage in stages" :key="stage.name" class="flex-1 min-w-[280px] space-y-4">
            <div class="flex items-center justify-between px-2">
               <div class="flex items-center gap-2">
                  <h4 class="font-bold text-gray-800 dark:text-white/90 text-sm uppercase tracking-wider">{{ stage.name }}</h4>
                  <span class="h-5 w-5 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-[10px] font-bold text-gray-400">{{ stage.items.length }}</span>
               </div>
               <button class="text-gray-400 hover:text-gray-600"><HorizontalDots class="w-4 h-4" /></button>
            </div>
            
            <div class="space-y-3">
               <div v-for="lead in stage.items" :key="lead.name" class="p-4 rounded-2xl bg-white border border-gray-200 dark:bg-white/[0.03] dark:border-gray-800 hover:shadow-theme-md transition-all cursor-move">
                  <span class="text-[10px] text-gray-400 font-bold tracking-widest uppercase mb-2 block">{{ lead.source }}</span>
                  <h5 class="font-bold text-gray-800 dark:text-white/90 text-sm">{{ lead.name }}</h5>
                  <div class="mt-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-3">
                     <span class="text-xs font-bold text-brand-500">$2,450 Potential</span>
                     <div class="h-6 w-6 rounded-full bg-gray-100 overflow-hidden"><img :src="lead.staffAvatar" /></div>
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
import { PlusIcon, HorizontalDots } from '@/icons'

const view = ref('list')

const leads = ref([
    { name: 'Alice Walker', phone: '+1 483 394 220', source: 'Facebook', status: 'New', assignedTo: 'Dr. Sarah', staffAvatar: '/images/user/user-17.jpg', date: 'TODAY 2 PM' },
    { name: 'Bob Johnson', phone: '+1 483 394 221', source: 'Google', status: 'Booked', assignedTo: 'Dr. Sarah', staffAvatar: '/images/user/user-17.jpg', date: 'TODAY 1 PM' },
    { name: 'Charlie Smith', phone: '+1 483 394 222', source: 'Direct', status: 'New', assignedTo: 'John Doe', staffAvatar: '/images/user/user-18.jpg', date: 'YESTERDAY' },
    { name: 'David Evans', phone: '+1 483 394 223', source: 'Facebook', status: 'Contacted', assignedTo: 'John Doe', staffAvatar: '/images/user/user-18.jpg', date: 'YESTERDAY' }
])

const stages = ref([
    { name: 'New', items: leads.value.filter(l => l.status === 'New') },
    { name: 'Contacted', items: leads.value.filter(l => l.status === 'Contacted') },
    { name: 'Booked', items: leads.value.filter(l => l.status === 'Booked') },
    { name: 'Completed', items: [] }
])
</script>
