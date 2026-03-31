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
                     <th class="px-5 py-4 text-right pr-6">Transcript</th>
                  </tr>
               </thead>
               <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
                  <tr v-for="call in calls" :key="call.id" @click="selectedCall = call" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors cursor-pointer">
                     <td class="px-5 py-4">
                        <div :class="[call.booked ? 'bg-success-50 text-success-500' : 'bg-gray-50 text-brand-500']" class="flex h-10 w-10 items-center justify-center rounded-xl dark:bg-gray-800">
                           <ChatIcon class="w-5 h-5" />
                        </div>
                     </td>
                     <td class="px-5 py-4">
                        <h5 class="text-sm font-bold text-gray-800 dark:text-white/90">{{ call.phone }}</h5>
                        <span class="text-[10px] text-gray-400 font-medium tracking-widest uppercase italic">{{ call.date }}</span>
                     </td>
                     <td class="px-5 py-4 text-sm font-semibold text-gray-700 dark:text-gray-400 italic lowercase">{{ call.duration }}s</td>
                     <td class="px-5 py-4">
                        <span :class="[call.booked ? 'bg-success-50 text-success-600' : 'bg-gray-100 text-gray-500']" class="rounded-full px-2 py-0.5 text-[10px] font-bold dark:bg-white/[0.03] uppercase tracking-widest">{{ call.booked ? 'Booked' : 'No booking' }}</span>
                     </td>
                     <td class="px-5 py-4">
                        <div class="flex items-center gap-2">
                           <div :class="[call.sentiment === 'Positive' ? 'bg-success-500 shadow-success-500/20 shadow-md' : 'bg-warning-500 shadow-warning-500/20 shadow-md']" class="h-1.5 w-1.5 rounded-full"></div>
                           <span class="text-xs font-bold text-gray-800 dark:text-white/90 italic tracking-widest uppercase text-[10px]">{{ call.sentiment }}</span>
                        </div>
                     </td>
                     <td class="px-5 py-4 text-right pr-6">
                        <button class="text-brand-500 font-bold text-[10px] uppercase tracking-widest hover:underline italic">View Analysis</button>
                     </td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>

      <!-- Transcript Modal -->
      <div v-if="selectedCall" class="fixed inset-0 z-999999 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4">
         <div class="w-full max-w-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl shadow-theme-xl overflow-hidden animate-fade-in">
            <div class="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-gray-800/20">
                <h3 class="font-bold text-gray-800 dark:text-white uppercase tracking-widest text-xs italic">AI Agent Analysis</h3>
                <button @click="selectedCall = null" class="p-1 px-3 text-gray-400 hover:text-gray-600 font-bold uppercase tracking-widest text-[10px] border border-gray-100 dark:border-gray-800 rounded-lg">Close</button>
            </div>
            <div class="p-8 max-h-[70vh] overflow-y-auto space-y-8">
                <div class="flex items-center justify-between p-4 bg-brand-50 dark:bg-brand-500/5 rounded-2xl border border-brand-500/10">
                    <div>
                        <span class="text-[10px] font-bold text-brand-500 tracking-widest uppercase">Summary</span>
                        <p class="text-sm font-bold text-gray-800 dark:text-white mt-1">Patient inquired about teeth whitening and successfully booked for Tuesday at 2 PM.</p>
                    </div>
                </div>

                <!-- Audio Player -->
                <div class="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-white/[0.01]">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-[10px] font-bold text-gray-400 tracking-widest uppercase italic border-b border-gray-100 dark:border-gray-800 pb-1">Call Recording</span>
                        <span class="text-[10px] font-bold text-brand-500 italic uppercase">AI Agent 2.0</span>
                    </div>
                    <audio controls class="w-full h-10 rounded-lg">
                        <source src="https://www.w3schools.com/html/horse.mp3" type="audio/mpeg">
                        Your browser does not support the audio element.
                    </audio>
                </div>

                <div class="space-y-6">
                    <span class="text-[10px] font-bold text-gray-400 tracking-widest uppercase border-b border-gray-100 dark:border-gray-800 pb-2 block">Conversation Log</span>
                    <div v-for="(line, idx) in selectedCall.transcript" :key="idx" :class="[line.role === 'AI' ? 'text-brand-500 pl-4 border-l-2' : 'text-gray-600 dark:text-gray-400 pr-4 border-r-2 text-right']" class="border-gray-100 dark:border-gray-800">
                        <span class="text-[10px] font-bold uppercase tracking-widest opacity-50 block mb-1 italic">{{ line.role }}</span>
                        <p class="text-sm font-medium">{{ line.text }}</p>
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
import { ChatIcon, RefreshIcon } from '@/icons'

const selectedCall = ref<any>(null)

const calls = ref([
    { id: 1, phone: '+1 (483) 394-2200', duration: 45, booked: true, sentiment: 'Positive', date: 'TODAY 2 PM', transcript: [{ role: 'AI', text: 'Hello, welcome to DenMatrix AI Clinic. How can I help you?' }, { role: 'PATIENT', text: 'Hi, I want to book a teeth whitening.' }, { role: 'AI', text: 'Excellent choice. We have a slot on Tuesday at 2 PM.' }] },
    { id: 2, phone: '+1 (483) 394-2201', duration: 120, booked: false, sentiment: 'Neutral', date: 'TODAY 1 PM', transcript: [{ role: 'AI', text: 'DenMatrix AI speaking. How can I assist you?' }, { role: 'PATIENT', text: 'Just checking my appointment time.' }] },
    { id: 3, phone: '+1 (483) 394-2202', duration: 85, booked: true, sentiment: 'Positive', date: 'YESTERDAY', transcript: [{ role: 'AI', text: 'DenMatrix AI. Are you looking to schedule?' }, { role: 'PATIENT', text: 'Yes, for a routine cleaning.' }] },
    { id: 4, phone: '+1 (483) 394-2203', duration: 30, booked: false, sentiment: 'Positive', date: 'YESTERDAY', transcript: [{ role: 'AI', text: 'Hello, how can I help you today?' }, { role: 'PATIENT', text: 'I need to cancel my appointment.' }] }
])
</script>

<style scoped>
.animate-fade-in {
    animation: fadeIn 0.2s ease-out;
}
@keyframes fadeIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
}
</style>
