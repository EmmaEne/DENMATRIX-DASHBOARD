<template>
  <AdminLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Team Management</h2>
        <div class="flex items-center gap-3">
          <button class="bg-brand-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-theme-xs">Invite Staff</button>
        </div>
      </div>

      <div class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
          <div class="p-5 md:p-6 border-b border-gray-100 dark:border-gray-800">
              <h3 class="font-bold text-gray-800 dark:text-white/90">Clinical Staff</h3>
          </div>
          <div class="overflow-x-auto">
              <table class="w-full text-left">
                  <thead>
                      <tr class="bg-gray-50/50 dark:bg-gray-800/10 text-theme-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-gray-800">
                          <th class="px-5 py-4">Name</th>
                          <th class="px-5 py-4">Role</th>
                          <th class="px-5 py-4">Permissions</th>
                          <th class="px-5 py-4">Status</th>
                          <th class="px-5 py-4 text-right pr-6">Action</th>
                      </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
                      <tr v-for="member in team" :key="member.email" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                          <td class="px-5 py-4 flex items-center gap-3">
                              <div class="h-10 w-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden shrink-0"><img :src="member.avatar" alt="avatar" /></div>
                              <div>
                                  <h5 class="text-sm font-bold text-gray-800 dark:text-white/90">{{ member.name }}</h5>
                                  <span class="text-[10px] text-gray-400 font-medium tracking-widest uppercase italic">{{ member.email }}</span>
                              </div>
                          </td>
                          <td class="px-5 py-4">
                              <span class="text-xs font-bold text-gray-700 dark:text-gray-400">{{ member.role }}</span>
                          </td>
                          <td class="px-5 py-4">
                              <div class="flex flex-wrap gap-1">
                                  <span v-for="p in member.permissions" :key="p" class="bg-gray-100 dark:bg-gray-800 text-gray-500 text-[10px] px-2 py-0.5 rounded uppercase font-bold">{{ p }}</span>
                              </div>
                          </td>
                          <td class="px-5 py-4">
                              <span class="inline-flex rounded-full bg-success-50 px-2 py-0.5 text-[10px] font-bold text-success-600 dark:bg-success-500/15 uppercase">Active</span>
                          </td>
                          <td class="px-5 py-4 text-right pr-6">
                              <button class="bg-gray-50 dark:bg-white/[0.03] p-1.5 rounded-lg text-gray-400 hover:text-brand-500 transition-colors"><HorizontalDots class="w-5 h-5" /></button>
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

const team = ref([
    { name: 'Dr. Sarah Wilson', email: 'sarah@clinic.com', role: 'Medical Director (Admin)', avatar: '/images/user/user-17.jpg', permissions: ['Full Access', 'Billing', 'Team'] },
    { name: 'John Doe', email: 'john@clinic.com', role: 'Clinical Staff', avatar: '/images/user/user-18.jpg', permissions: ['CRM', 'AI Agent'] },
    { name: 'Emily Blunt', email: 'emily@clinic.com', role: 'Staff Nurse', avatar: '/images/user/user-19.jpg', permissions: ['Patients', 'Call Logs'] }
])
</script>
