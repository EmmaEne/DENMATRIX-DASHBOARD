<template>
  <AdminLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Patients Registry</h2>
        <div class="flex items-center gap-3">
          <input type="text" placeholder="Search patients..." class="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:border-brand-500 focus:ring-brand-500 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400" />
          <button class="bg-brand-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-theme-xs">New Patient</button>
        </div>
      </div>

      <div class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
         <div class="overflow-x-auto">
            <table class="w-full text-left">
               <thead>
                  <tr class="bg-gray-50/50 dark:bg-gray-800/10 text-theme-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-gray-800">
                     <th class="px-5 py-4">Patient Name</th>
                     <th class="px-5 py-4">Last Visit</th>
                     <th class="px-5 py-4">Treatment</th>
                     <th class="px-5 py-4">Medical Alert</th>
                     <th class="px-5 py-4">Health Score</th>
                     <th class="px-5 py-4 text-right pr-6">Action</th>
                  </tr>
               </thead>
               <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
                  <tr v-for="p in patients" :key="p.id" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors cursor-pointer">
                     <td class="px-5 py-4 flex items-center gap-3">
                        <div class="h-10 w-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden shrink-0"><img :src="p.avatar" alt="avatar" /></div>
                        <div>
                           <h5 class="text-sm font-bold text-gray-800 dark:text-white/90">{{ p.name }}</h5>
                           <span class="text-[10px] text-gray-400 font-medium">ID: {{ p.id }}</span>
                        </div>
                     </td>
                     <td class="px-5 py-4 text-theme-sm text-gray-500 dark:text-gray-400 font-medium lowercase italic">{{ p.lastVisit }}</td>
                     <td class="px-5 py-4 text-theme-sm font-bold text-gray-700 dark:text-gray-400 font-medium">{{ p.treatment }}</td>
                     <td class="px-5 py-4">
                        <span v-if="p.alert" class="inline-flex rounded-full bg-error-50 px-2 py-0.5 text-[10px] font-bold text-error-600 dark:bg-error-500/15 dark:text-error-400 uppercase">Alert: {{ p.alert }}</span>
                        <span v-else class="text-xs text-gray-400">None</span>
                     </td>
                     <td class="px-5 py-4">
                        <div class="flex items-center gap-2">
                           <div class="h-1.5 w-12 rounded-full bg-gray-100 dark:bg-gray-800 grow max-w-[50px]">
                              <div :class="[p.score > 80 ? 'bg-success-500' : 'bg-warning-500']" class="h-full rounded-full" :style="{ width: p.score + '%' }"></div>
                           </div>
                           <span class="text-xs text-gray-500 font-bold">{{ p.score }}%</span>
                        </div>
                     </td>
                     <td class="px-5 py-4 text-right pr-6">
                        <button class="bg-gray-50 dark:bg-white/[0.03] p-2 rounded-lg text-gray-400 hover:text-brand-500 transition-colors"><HorizontalDots class="w-5 h-5" /></button>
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
import { HorizontalDots } from '@/icons'

const patients = ref([
    { id: 'PAT-8392', name: 'Alice Smith', avatar: '/images/user/user-17.jpg', lastVisit: 'March 15, 2024', treatment: 'Root Canal Therapy', alert: 'Allergy: Penicillin', score: 85 },
    { id: 'PAT-8393', name: 'Bob Johnson', avatar: '/images/user/user-18.jpg', lastVisit: 'March 12, 2024', treatment: 'Orthodontic Braces', alert: null, score: 92 },
    { id: 'PAT-8394', name: 'Charlie Davis', avatar: '/images/user/user-19.jpg', lastVisit: 'Yesterday', treatment: 'Dental Cleaning', alert: 'High Risk X-Ray', score: 62 },
    { id: 'PAT-8395', name: 'Diana Parker', avatar: '/images/user/user-20.jpg', lastVisit: 'Last Month', treatment: 'Teeth Whitening', alert: null, score: 98 }
])
</script>
