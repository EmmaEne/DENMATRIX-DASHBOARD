<template>
  <AdminLayout>
    <div class="max-w-3xl mx-auto space-y-6">
      <div class="flex items-center justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Notifications</h2>
        <button class="text-xs text-brand-500 hover:text-brand-600 font-medium">Mark all as read</button>
      </div>

      <div class="space-y-4">
        <div
          v-for="(notification, index) in notifications"
          :key="index"
          class="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] transition-all hover:bg-gray-50 dark:hover:bg-white/[0.05]"
        >
          <div class="flex items-start gap-4">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white/90"
            >
              <BellIcon class="w-5 h-5" />
            </div>
            <div class="flex-1">
              <div class="flex items-center justify-between gap-4">
                <h4 class="font-bold text-gray-800 text-sm dark:text-white/90">
                  Appointment Reminder: {{ notification.clientName }}
                </h4>
                <span class="text-[10px] text-gray-400 font-medium shrink-0 uppercase">
                  {{ notification.countdown }}
                </span>
              </div>
              <p class="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
                Scheduled for {{ notification.appointmentTime }}
              </p>
              <div class="mt-4 flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span
                    :class="[
                      'h-1.5 w-1.5 rounded-full',
                      notification.status === 'Sent' ? 'bg-success-500' : 'bg-warning-500',
                    ]"
                  ></span>
                  <span class="text-theme-xs text-gray-500 dark:text-gray-400">
                    Reminder {{ notification.status }}
                  </span>
                </div>
                <button
                  class="text-brand-500 hover:text-brand-600 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  View Client
                </button>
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
import { BellIcon } from '@/icons'

const notifications = ref([
  {
    clientName: 'Alice Johnson',
    appointmentTime: 'Today at 10:00 AM',
    countdown: 'In 2 hours',
    status: 'Pending',
  },
  {
    clientName: 'Bob Thompson',
    appointmentTime: 'Tomorrow at 02:30 PM',
    countdown: 'In 1 day',
    status: 'Sent',
  },
  {
    clientName: 'Charlie Davis',
    appointmentTime: 'Today at 04:00 PM',
    countdown: 'In 8 hours',
    status: 'Pending',
  },
  {
    clientName: 'Sarah Miller',
    appointmentTime: 'Yesterday at 11:15 AM',
    countdown: '1 day ago',
    status: 'Sent',
  },
])
</script>








