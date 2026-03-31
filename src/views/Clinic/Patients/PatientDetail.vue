<template>
  <AdminLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex items-center gap-4">
            <router-link to="/patients" class="p-2 border border-gray-100 dark:border-gray-800 rounded-lg text-gray-500 hover:text-brand-500 transition-colors">
                <PlusIcon class="w-4 h-4 rotate-180" />
            </router-link>
            <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Patient Profile: Alice Smith</h2>
        </div>
        <div class="flex items-center gap-3">
          <button class="bg-brand-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-theme-xs">New Appointment</button>
        </div>
      </div>

      <div class="grid grid-cols-12 gap-6">
          <!-- Patient Summary Sidebar -->
          <div class="col-span-12 xl:col-span-4">
              <div class="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] space-y-8">
                  <div class="text-center">
                      <div class="h-24 w-24 mx-auto rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden mb-4 border-4 border-white dark:border-gray-900 shadow-theme-md"><img src="/images/user/user-17.jpg" /></div>
                      <h3 class="text-xl font-bold text-gray-800 dark:text-white">Alice Smith</h3>
                      <p class="text-xs text-gray-500 font-medium italic">ID: PAT-8392 • New York, NY</p>
                  </div>

                  <div class="grid grid-cols-2 gap-4">
                      <div class="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/10 border border-gray-100 dark:border-gray-800">
                          <span class="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Health Score</span>
                          <h4 class="text-lg font-bold text-success-500 mt-1">85%</h4>
                      </div>
                      <div class="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/10 border border-gray-100 dark:border-gray-800 text-error-500">
                          <span class="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Medical Alert</span>
                          <h4 class="text-xs font-bold mt-1">Penicillin</h4>
                      </div>
                  </div>

                  <div class="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                      <div>
                          <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic lowercase">Phone</label>
                          <p class="text-sm font-bold text-gray-800 dark:text-white">+1 (483) 394 220</p>
                      </div>
                      <div>
                        <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic lowercase">Email</label>
                        <p class="text-sm font-bold text-gray-800 dark:text-white">alice.smith@gmail.com</p>
                    </div>
                    <div>
                        <label class="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic lowercase">Treatment History</label>
                        <p class="text-sm font-bold text-gray-800 dark:text-white">Root Canal, Teeth Whitening</p>
                    </div>
                  </div>
              </div>
          </div>

          <!-- Tabs Content -->
          <div class="col-span-12 xl:col-span-8">
              <div class="bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-gray-800 rounded-2xl p-6 h-full">
                  <div class="flex gap-8 border-b border-gray-100 dark:border-gray-800 mb-8">
                      <button class="pb-4 border-b-2 border-brand-500 text-sm font-bold text-brand-500">Appointment Timeline</button>
                      <button class="pb-4 text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors lowercase italic tracking-widest h-0">Medical History</button>
                      <button class="pb-4 text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors lowercase italic tracking-widest h-0">Documents</button>
                  </div>

                  <!-- Timeline -->
                  <div class="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100 dark:before:bg-gray-800">
                    <div v-for="apt in timeline" :key="apt.date" class="relative pl-8 group">
                        <div class="absolute left-0 top-1.5 h-6 w-6 rounded-full bg-white dark:bg-gray-900 border-2 border-brand-500 z-10"></div>
                        <div class="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-white/[0.01] hover:border-brand-500 transition-all cursor-pointer">
                            <div class="flex justify-between items-center mb-2">
                                <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ apt.date }}</span>
                                <span class="text-[10px] px-2 py-0.5 rounded-full bg-success-50 text-success-500 font-bold uppercase">{{ apt.status }}</span>
                            </div>
                            <h4 class="text-sm font-bold text-gray-800 dark:text-white">{{ apt.title }}</h4>
                            <p class="text-xs text-gray-500 mt-2">{{ apt.notes }}</p>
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
import { PlusIcon } from '@/icons'

const timeline = ref([
    { date: 'March 15, 2024', status: 'Completed', title: 'Root Canal Therapy', notes: 'Successful integration of biomimetics. Patient reported zero pain after procedure. AI Confidence: 98%.' },
    { date: 'Feb 12, 2024', status: 'Completed', title: 'Deep Cleaning', notes: 'Standard cleaning procedure. Minimal plaque detected.' },
    { date: 'Jan 05, 2024', status: 'Completed', title: 'Initial Consultation', notes: 'Baseline X-Rays taken. Treatment plan established for implants.' }
])
</script>
