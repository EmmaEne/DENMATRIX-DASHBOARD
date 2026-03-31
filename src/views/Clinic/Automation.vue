<template>
  <AdminLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Automation Engine</h2>
        <button class="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 shadow-theme-xs">
          <PlusIcon class="w-4 h-4" /> Create Workflow
        </button>
      </div>

      <div class="grid grid-cols-12 gap-6">
        <!-- Workflow Editor Side -->
        <div class="col-span-12 xl:col-span-8">
            <div class="rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/50 p-12 dark:border-gray-800 dark:bg-white/[0.01] flex flex-col items-center justify-center min-h-[600px] gap-8">
                <!-- Visual Trigger -->
                <div class="w-64 p-5 rounded-2xl bg-white dark:bg-gray-900 border border-brand-200 dark:border-brand-500/20 shadow-theme-md flex flex-col items-center text-center relative">
                    <div class="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-500/15 text-brand-500 mb-3">
                        <TaskIcon class="w-5 h-5" />
                    </div>
                    <h4 class="text-sm font-bold text-gray-800 dark:text-white">TRIGGER</h4>
                    <p class="text-xs text-gray-500 mt-1 uppercase font-bold tracking-widest italic">New Lead Received</p>
                    <div class="absolute -bottom-4 h-8 w-0.5 bg-brand-500"></div>
                </div>

                <!-- Visual Action 1 -->
                <div class="w-64 p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-theme-sm flex flex-col items-center text-center relative mt-4">
                    <div class="h-10 w-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-400 mb-3">
                        <ChatIcon class="w-5 h-5 text-brand-500" />
                    </div>
                    <h4 class="text-sm font-bold text-gray-800 dark:text-white uppercase font-bold tracking-widest italic">SMS Notification</h4>
                    <p class="text-xs text-gray-500 mt-1">Send "Welcome to DenMatrix..."</p>
                    <div class="absolute -bottom-4 h-8 w-0.5 bg-gray-200 dark:bg-gray-800"></div>
                </div>

                <!-- Visual Action 2 -->
                <div class="w-64 p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-theme-sm flex flex-col items-center text-center mt-4">
                    <div class="h-10 w-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-400 mb-3">
                        <UserCircleIcon class="w-5 h-5 text-brand-500" />
                    </div>
                    <h4 class="text-sm font-bold text-gray-800 dark:text-white uppercase font-bold tracking-widest italic">Assign to Doctor</h4>
                    <p class="text-xs text-gray-500 mt-1">Round-robin distribution</p>
                </div>

                <button class="mt-4 flex items-center gap-2 text-brand-500 font-bold text-sm hover:underline"><PlusIcon class="w-4 h-4" /> Add Action</button>
            </div>
        </div>

        <!-- Automation Settings Side -->
        <div class="col-span-12 xl:col-span-4">
            <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 mb-6">
                <h3 class="font-bold text-gray-800 text-lg dark:text-white/90 mb-6">Active Workflows</h3>
                <div class="space-y-4">
                    <div v-for="workflow in workflows" :key="workflow.name" class="flex items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-gray-800">
                        <div>
                            <h5 class="text-sm font-bold text-gray-800 dark:text-white/90">{{ workflow.name }}</h5>
                            <p class="text-[10px] text-gray-400 font-medium tracking-widest uppercase italic">{{ workflow.trigger }}</p>
                        </div>
                        <div class="flex items-center gap-2">
                             <div class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" checked class="sr-only peer">
                                <div class="w-10 h-5 bg-gray-200 peer-focus:outline-none dark:bg-gray-700 peer-checked:bg-success-500 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="rounded-2xl border border-brand-500/20 bg-brand-500/5 p-5 md:p-6">
                <h4 class="text-sm font-bold text-brand-500 mb-2">Pro Tip</h4>
                <p class="text-xs text-brand-700 dark:text-brand-300">Use "Multi-trigger" to start workflows from both Webhooks and CRM actions simultaneously.</p>
            </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { PlusIcon, TaskIcon, ChatIcon, UserCircleIcon } from '@/icons'

const workflows = ref([
    { name: 'Lead Welcome Sequence', trigger: 'Lead Created' },
    { name: 'Appointment Reminder', trigger: '24h Before Start' },
    { name: 'Review Request', trigger: 'Appointment Completed' }
])
</script>
