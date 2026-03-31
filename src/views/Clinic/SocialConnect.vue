<template>
  <AdminLayout>
    <div class="max-w-4xl mx-auto space-y-6">
      <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Social Connect</h2>
      
      <div class="space-y-4">
        <!-- Platform Connect Card -->
        <div v-for="platform in socialPlatforms" :key="platform.id" class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 shadow-theme-xs">
           <div class="flex items-center justify-between">
              <div class="flex items-center gap-4">
                 <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white/90 shrink-0">
                    <component :is="platform.icon" class="w-6 h-6" />
                 </div>
                 <div>
                    <h4 class="font-bold text-gray-800 dark:text-white/90">{{ platform.name }}</h4>
                    <p class="text-theme-xs text-gray-400 font-medium lowercase">Connect your {{ platform.name }} account for advertising and insights.</p>
                 </div>
              </div>
              <div class="flex items-center gap-3">
                 <span v-if="platform.connected" class="inline-flex rounded-full bg-success-50 px-2.5 py-1 text-xs font-bold text-success-600 dark:bg-success-500/15 dark:text-success-400 capitalize">Connected</span>
                 <span v-else class="inline-flex rounded-full bg-gray-100 px-2.5 py-1 text-xs font-bold text-gray-500 dark:bg-gray-800 dark:text-gray-400 capitalize">Disconnected</span>
                 <button v-if="platform.connected" class="text-brand-500 text-xs font-bold hover:underline">Re-Account</button>
                 <button v-else class="rounded-lg bg-brand-500 px-4 py-2 text-sm font-bold text-white hover:bg-brand-600 shadow-theme-xs transition-colors">Connect</button>
              </div>
           </div>
           
           <div v-if="platform.connected" class="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                 <div>
                    <span class="block text-theme-xs text-gray-400 font-bold uppercase tracking-widest mb-2">Active Ad Account</span>
                    <div class="flex items-center gap-2 text-gray-800 dark:text-white/90">
                       <div class="h-2 w-2 rounded-full bg-success-500"></div>
                       <span class="font-bold text-sm">{{ platform.activeAccount }} ({{ platform.accountId }})</span>
                    </div>
                 </div>
                 <button class="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400">
                    <RefreshIcon class="w-4 h-4" /> Switch Account
                 </button>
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
import { ChatIcon, PageIcon, PieChartIcon, RefreshIcon } from '@/icons'

const loadingId = ref<string | null>(null)

const socialPlatforms = ref([
    { 
        id: 'fb', name: 'Facebook', icon: ChatIcon, connected: true, 
        activeAccount: 'DenMatrix Dental Clinic', accountId: 'act_10243958' 
    },
    { 
        id: 'ig', name: 'Instagram', icon: PageIcon, connected: true, 
        activeAccount: 'DenMatrix Dental Clinic', accountId: 'ig_774920' 
    },
    { 
        id: 'google', name: 'Google Ads', icon: PieChartIcon, connected: false 
    }
])

const toggleConnection = async (platform: any) => {
    loadingId.value = platform.id
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    platform.connected = !platform.connected
    if (platform.connected && !platform.activeAccount) {
        platform.activeAccount = 'New Account'
        platform.accountId = 'act_' + Math.floor(Math.random() * 1000000)
    }
    loadingId.value = null
}
</script>
