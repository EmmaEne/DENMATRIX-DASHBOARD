<template>
  <AdminLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Integrations</h2>
        <div class="relative max-w-[300px] w-full">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs uppercase tracking-widest">Search</span>
            <input type="text" class="w-full pl-16 pr-4 py-2 border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 rounded-xl text-sm" />
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-6">
          <div v-for="app in integrations" :key="app.name" class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] transition-all hover:shadow-theme-md group">
              <div class="flex items-center justify-between mb-4">
                  <div class="h-12 w-12 flex items-center justify-center rounded-2xl bg-gray-50 dark:bg-gray-800 overflow-hidden">
                      <img :src="app.icon" :alt="app.name" class="h-8 w-8 object-contain" />
                  </div>
                  <span v-if="app.connected" class="text-[10px] font-bold text-success-500 bg-success-50 px-2 py-0.5 rounded-full uppercase">Connected</span>
                  <button v-else class="text-[10px] font-bold text-brand-500 bg-brand-50 px-2 py-0.5 rounded-full uppercase group-hover:bg-brand-500 group-hover:text-white transition-colors">Connect</button>
              </div>
              <h4 class="font-bold text-gray-800 dark:text-white">{{ app.name }}</h4>
              <p class="text-xs text-gray-500 mt-2">{{ app.desc }}</p>
              <div class="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                   <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ app.category }}</span>
                   <button class="text-gray-400 hover:text-gray-600 transition-colors"><SettingsIcon class="w-4 h-4" /></button>
              </div>
          </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { SettingsIcon } from '@/icons'

const integrations = ref([
    { name: 'WhatsApp API', desc: 'Send automated appointment reminders via WhatsApp.', icon: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg', connected: true, category: 'Communication' },
    { name: 'Twilio', desc: 'AI-driven SMS and Voice calling setup.', icon: 'https://www.vectorlogo.zone/logos/twilio/twilio-icon.svg', connected: false, category: 'SMS / Voice' },
    { name: 'Stripe', desc: 'Secure payment collection and billing.', icon: 'https://www.vectorlogo.zone/logos/stripe/stripe-icon.svg', connected: false, category: 'Payments' },
    { name: 'Email (SMTP)', desc: 'Configure custom email servers for higher delivery.', icon: 'https://www.vectorlogo.zone/logos/google_gmail/google_gmail-icon.svg', connected: true, category: 'Email' },
    { name: 'Facebook Ads', desc: 'Import leads directly from Facebook Lead Ads.', icon: 'https://www.vectorlogo.zone/logos/facebook/facebook-official.svg', connected: true, category: 'Marketing' },
    { name: 'Google Ads', desc: 'Track and sync conversion data.', icon: 'https://www.vectorlogo.zone/logos/google_ads/google_ads-icon.svg', connected: false, category: 'Marketing' },
])
</script>
