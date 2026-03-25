<template>
  <AdminLayout>
    <div class="max-w-4xl mx-auto space-y-6">
      <div class="flex items-center justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Conversation Logs</h2>
        <div class="flex items-center gap-2">
          <span class="text-xs text-gray-400">Search:</span>
          <input
            type="text"
            placeholder="Search conversations..."
            class="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm dark:border-gray-800 dark:bg-white/[0.03] dark:text-white/90"
          />
        </div>
      </div>

      <div
        class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6"
      >
        <div class="flex items-center gap-4 mb-8 pb-4 border-b border-gray-100 dark:border-gray-800">
          <div class="w-12 h-12 overflow-hidden rounded-full">
            <img src="/images/user/user-17.jpg" alt="User" />
          </div>
          <div>
            <h3 class="font-bold text-gray-800 dark:text-white/90">John Doe</h3>
            <span class="text-theme-xs text-gray-400">Session ID: #48593-AX</span>
          </div>
          <div class="ml-auto">
            <span
              class="rounded-full bg-success-50 px-2.5 py-1 text-xs font-medium text-success-700 dark:bg-success-500/15 dark:text-success-500"
            >
              Completed
            </span>
          </div>
        </div>

        <div class="space-y-6 mb-10 h-[500px] overflow-y-auto pr-2 custom-scrollbar">
          <div v-for="message in chatHistory" :key="message.id" class="flex flex-col gap-1">
            <div
              :class="[
                'max-w-[80%] rounded-2xl p-4 text-theme-sm',
                message.sender === 'user'
                  ? 'self-start bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'
                  : 'self-end bg-brand-500 text-white rounded-br-none',
              ]"
            >
              {{ message.content }}
              <div v-if="message.insights" class="mt-3 pt-3 border-t border-white/20">
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="insight in message.insights"
                    :key="insight"
                    class="bg-white/20 text-[10px] px-2 py-0.5 rounded-full"
                  >
                    {{ insight }}
                  </span>
                </div>
              </div>
            </div>
            <span
              :class="[
                'text-[10px] text-gray-400',
                message.sender === 'user' ? 'self-start ml-2' : 'self-end mr-2',
              ]"
            >
              {{ message.timestamp }}
            </span>
          </div>
        </div>

        <!-- Conversation Summary Section -->
        <div class="mt-10 p-5 rounded-xl bg-gray-50 border border-gray-100 dark:bg-white/[0.02] dark:border-gray-800">
          <h4 class="font-bold text-gray-800 text-sm dark:text-white/90 mb-4 flex items-center gap-2">
            <DocsIcon class="w-4 h-4 text-brand-500" />
            Conversation Summary
          </h4>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <span class="block text-xs font-medium text-gray-400 uppercase">Key Intent</span>
              <p class="mt-1 text-gray-800 font-medium dark:text-white/90">Pricing inquiry & Features</p>
            </div>
            <div>
              <span class="block text-xs font-medium text-gray-400 uppercase">Sentiment</span>
              <div class="mt-1 flex items-center gap-1.5">
                <div class="w-2 h-2 rounded-full bg-success-500"></div>
                <p class="text-gray-800 font-medium dark:text-white/90">Positive</p>
              </div>
            </div>
            <div>
              <span class="block text-xs font-medium text-gray-400 uppercase">Suggested Action</span>
              <p class="mt-1 text-brand-500 font-medium cursor-pointer hover:underline">Send follow-up demo video</p>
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
import { DocsIcon } from '@/icons'

const chatHistory = ref([
  {
    id: 1,
    sender: 'user',
    content: "Hi there! I'm interested in learning more about your SaaS platform. How much does it cost?",
    timestamp: '10:30 AM',
  },
  {
    id: 2,
    sender: 'ai',
    content: "Hi John! Our platform starts at $29/mo for the starter plan. I'd be happy to explain the features included.",
    timestamp: '10:31 AM',
    insights: ['Pricing Query', 'Quick Response'],
  },
  {
    id: 3,
    sender: 'user',
    content: "Do you have any features for managing appointment records directly in the dashboard?",
    timestamp: '10:32 AM',
  },
  {
    id: 4,
    sender: 'ai',
    content: "Yes, absolutely! We have a built-in Appointment Records page where you can track, schedule, and follow-up with all your clients. Would you like to see a demo?",
    timestamp: '10:33 AM',
    insights: ['Feature Inquiry: Appointments', 'Interest Level: High'],
  },
  {
    id: 5,
    sender: 'user',
    content: "That sounds exactly like what I need. Can we schedule a quick call for tomorrow?",
    timestamp: '10:34 AM',
  },
])
</script>








