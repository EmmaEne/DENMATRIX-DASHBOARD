<template>
  <AdminLayout>
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Appointment Records</h2>
        <div class="flex items-center gap-4">
          <select
            class="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm dark:border-gray-800 dark:bg-white/[0.03] dark:text-white/90"
          >
            <option>All Appointments</option>
            <option>Upcoming</option>
            <option>Completed</option>
            <option>Missed</option>
          </select>
          <button
            class="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 transition-colors"
          >
            <PlusIcon class="w-4 h-4" />
            Schedule New
          </button>
        </div>
      </div>

      <div
        class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
      >
        <div class="max-w-full overflow-x-auto custom-scrollbar">
          <table class="min-w-full">
            <thead>
              <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="px-5 py-3 text-left sm:px-6">
                  <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Client Name</p>
                </th>
                <th class="px-5 py-3 text-left sm:px-6">
                  <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Date</p>
                </th>
                <th class="px-5 py-3 text-left sm:px-6">
                  <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Time</p>
                </th>
                <th class="px-5 py-3 text-left sm:px-6">
                  <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Status</p>
                </th>
                <th class="px-5 py-3 text-left sm:px-6">
                  <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Reminder Status</p>
                </th>
                <th class="px-5 py-3 text-left sm:px-6">
                  <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Action</p>
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="(record, index) in appointments" :key="index">
                <td class="px-5 py-4 sm:px-6">
                  <span class="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {{ record.clientName }}
                  </span>
                </td>
                <td class="px-5 py-4 sm:px-6">
                  <span class="text-gray-500 text-theme-sm dark:text-gray-400">{{ record.date }}</span>
                </td>
                <td class="px-5 py-4 sm:px-6">
                  <span class="text-gray-500 text-theme-sm dark:text-gray-400">{{ record.time }}</span>
                </td>
                <td class="px-5 py-4 sm:px-6">
                  <span
                    :class="[
                      'rounded-full px-2 py-0.5 text-theme-xs font-medium',
                      {
                        'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400':
                          record.status === 'Upcoming',
                        'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500':
                          record.status === 'Completed',
                        'bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-500':
                          record.status === 'Missed',
                      },
                    ]"
                  >
                    {{ record.status }}
                  </span>
                </td>
                <td class="px-5 py-4 sm:px-6">
                  <div class="flex items-center gap-1.5">
                    <span
                      :class="[
                        'w-1.5 h-1.5 rounded-full',
                        record.reminderSent ? 'bg-success-500' : 'bg-gray-300',
                      ]"
                    ></span>
                    <span class="text-gray-500 text-theme-sm dark:text-gray-400">{{
                      record.reminderSent ? 'Sent' : 'Pending'
                    }}</span>
                  </div>
                </td>
                <td class="px-5 py-4 sm:px-6">
                  <button class="text-brand-500 hover:text-brand-600 font-medium text-theme-sm transition-colors">
                    Reschedule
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
import { PlusIcon } from '@/icons'

const appointments = ref([
  {
    clientName: 'Alice Johnson',
    date: 'March 25, 2024',
    time: '10:00 AM',
    status: 'Upcoming',
    reminderSent: true,
  },
  {
    clientName: 'Bob Thompson',
    date: 'March 26, 2024',
    time: '02:30 PM',
    status: 'Upcoming',
    reminderSent: false,
  },
  {
    clientName: 'Charlie Davis',
    date: 'March 23, 2024',
    time: '11:15 AM',
    status: 'Completed',
    reminderSent: true,
  },
  {
    clientName: 'David Wilson',
    date: 'March 22, 2024',
    time: '04:00 PM',
    status: 'Missed',
    reminderSent: true,
  },
])
</script>








