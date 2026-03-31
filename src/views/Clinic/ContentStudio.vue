<template>
  <AdminLayout>
    <div class="space-y-6">
      <!-- Marketing Navigation Tabs -->
      <div class="flex items-center gap-6 border-b border-gray-200 dark:border-gray-800 pb-4 mb-4 overflow-x-auto no-scrollbar">
        <router-link to="/content-studio" class="text-sm font-bold text-brand-500 border-b-2 border-brand-500 pb-4 -mb-4.5 whitespace-nowrap">Content Studio</router-link>
        <router-link to="/ads-campaigns" class="text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white pb-4 -mb-4 whitespace-nowrap">Ads Campaigns</router-link>
        <router-link to="/social-connect" class="text-sm font-medium text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 pb-4 -mb-4 whitespace-nowrap">Social Connect</router-link>
      </div>

      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Marketing Hub</h2>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Design, schedule and track your clinic's presence</p>
        </div>
        <div class="flex items-center gap-3">
          <button class="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400">
            <PlusIcon class="w-4 h-4" /> Save Draft
          </button>
          <button class="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 shadow-theme-xs">
            <PlusIcon class="w-4 h-4" /> Schedule Post
          </button>
        </div>
      </div>

      <div class="grid grid-cols-12 gap-4 md:gap-6">
        <!-- Platform Selector Side -->
        <div class="col-span-12 xl:col-span-3">
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 sticky top-24">
            <h3 class="font-bold text-gray-800 text-sm dark:text-white/90 mb-4">Social Platforms</h3>
            <div class="space-y-3">
              <label v-for="platform in platforms" :key="platform.id" class="flex items-center gap-3 p-3 rounded-xl border border-gray-100 dark:border-gray-800 cursor-pointer hover:bg-gray-50 dark:hover:bg-white/[0.03]">
                <input type="checkbox" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500" :checked="platform.enabled" />
                <span class="text-sm font-medium text-gray-700 dark:text-gray-400">{{ platform.name }}</span>
              </label>
            </div>
          </div>
        </div>

        <!-- Content Calendar/List Container -->
        <div class="col-span-12 xl:col-span-9">
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
            <div class="flex items-center justify-between mb-6 pb-4 border-b border-gray-100 dark:border-gray-800">
              <div class="flex gap-4">
                <button class="px-4 py-2 text-sm font-bold border-b-2 border-brand-500 text-brand-500">Scheduled</button>
                <button class="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">Drafts</button>
                <button class="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">Sent</button>
              </div>
              <div class="flex items-center gap-2">
                 <button class="p-2 text-gray-400 hover:text-gray-600"><TableIcon class="w-5 h-5" /></button>
                 <button class="p-2 text-gray-400 hover:text-gray-600"><ListIcon class="w-5 h-5" /></button>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div v-for="post in filteredPosts" :key="post.id" class="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] transition-all hover:shadow-theme-md">
                 <div class="relative h-40 w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 mb-4">
                    <img :src="post.image" alt="post" class="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div class="absolute top-2 right-2 px-2 py-1 rounded bg-black/60 text-white text-[10px] font-bold">{{ post.platform }}</div>
                 </div>
                 <h4 class="font-bold text-gray-800 text-sm dark:text-white/90 mb-2 truncate">{{ post.title }}</h4>
                 <div class="flex items-center justify-between">
                    <span class="text-[10px] text-gray-400 font-medium">Scheduled for: {{ post.time }}</span>
                    <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button @click="deletePost(post.id)" class="text-gray-400 hover:text-error-500 transition-colors"><TrashIcon class="w-4 h-4" /></button>
                    </div>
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
import { ref, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { PlusIcon, TableIcon, ListIcon, DocsIcon, TrashIcon } from '@/icons'
import { useData } from '@/composables/useData'

const { posts, deletePost, addPost } = useData()
const currentTab = ref('Scheduled')

const platforms = ref([
    { id: 'fb', name: 'Facebook Business', enabled: true },
    { id: 'ig', name: 'Instagram', enabled: true },
    { id: 'google', name: 'Google Ads Content', enabled: false },
    { id: 'whatsapp', name: 'WhatsApp Catalog', enabled: false }
])

const filteredPosts = computed(() => {
    return posts.value.filter(p => {
        if (currentTab.value === 'Scheduled') return p.status === 'Scheduled'
        if (currentTab.value === 'Drafts') return p.status === 'Draft'
        if (currentTab.value === 'Sent') return p.status === 'Sent'
        return true
    })
})

const handleSchedule = () => {
    addPost({
        title: 'New Social Post',
        platform: 'Facebook',
        status: 'Scheduled',
        time: 'Just Now',
        image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800'
    })
}
</script>
