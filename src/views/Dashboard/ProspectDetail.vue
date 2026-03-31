<template>
  <AdminLayout>
    <div v-if="prospect" class="max-w-4xl mx-auto space-y-6">
      <div class="flex items-center gap-4">
        <button
          @click="$router.back()"
          class="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:text-gray-700 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400"
        >
          <ChevronDownIcon class="w-5 h-5 rotate-90" />
        </button>
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Prospect Details</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Basic Info -->
        <div
          class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6"
        >
          <h3 class="font-bold text-gray-800 text-lg dark:text-white/90 mb-5">Basic Information</h3>
          <div class="space-y-4">
            <div>
              <span class="block text-xs font-medium text-gray-400 uppercase">Name</span>
              <p class="mt-1 text-gray-800 font-medium dark:text-white/90">{{ prospect.name }}</p>
            </div>
            <div>
              <span class="block text-xs font-medium text-gray-400 uppercase">Email</span>
              <p class="mt-1 text-gray-800 font-medium dark:text-white/90">{{ prospect.email }}</p>
            </div>
            <div>
              <span class="block text-xs font-medium text-gray-400 uppercase">Phone Number</span>
              <p class="mt-1 text-gray-800 font-medium dark:text-white/90">{{ prospect.phone }}</p>
            </div>
            <div>
              <span class="block text-xs font-medium text-gray-400 uppercase">Location</span>
              <p class="mt-1 text-gray-800 font-medium dark:text-white/90">{{ prospect.location }}</p>
            </div>
            <div>
              <span class="block text-xs font-medium text-gray-400 uppercase">Referrer</span>
              <p class="mt-1 text-gray-800 font-medium dark:text-white/90">{{ prospect.referrer }}</p>
            </div>
          </div>
        </div>

        <!-- Activity Info -->
        <div
          class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6"
        >
          <h3 class="font-bold text-gray-800 text-lg dark:text-white/90 mb-5">Activity Information</h3>
          <div class="space-y-4">
            <div>
              <span class="block text-xs font-medium text-gray-400 uppercase">Date Contacted</span>
              <p class="mt-1 text-gray-800 font-medium dark:text-white/90">{{ prospect.dateContacted }}</p>
            </div>
            <div>
              <span class="block text-xs font-medium text-gray-400 uppercase">Follow-up Status</span>
              <div class="mt-1">
                <span
                  :class="[
                    'rounded-full px-2 py-0.5 text-xs font-medium',
                    prospect.followedUp
                      ? 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
                      : 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400',
                  ]"
                >
                  {{ prospect.followedUp ? 'Followed up' : 'Not followed up' }}
                </span>
              </div>
            </div>
          </div>

          <div class="mt-10 pt-6 border-t border-gray-100 dark:border-gray-800 space-y-4">
            <h4 class="font-bold text-gray-800 text-sm dark:text-white/90 mb-4">Actions</h4>
            <div class="flex flex-col gap-3">
              <button
                @click="handleFollowUp"
                class="flex items-center justify-center gap-2 rounded-lg bg-success-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-success-600 transition-colors"
              >
                <CheckIcon class="w-4 h-4" />
                {{ prospect.followedUp ? 'Followed Up' : 'Mark as Followed Up' }}
              </button>
              <button
                class="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400 dark:hover:bg-white/[0.05]"
              >
                <CalenderIcon class="w-4 h-4" />
                Schedule Appointment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { ChevronDownIcon, CalenderIcon, CheckIcon } from '@/icons'
import { useData } from '@/composables/useData'

const route = useRoute()
const { leads, updateLeadStatus } = useData()

const prospect = ref<any>(null)

onMounted(() => {
    const id = route.params.id
    prospect.value = leads.value.find(l => l.id == id) || {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1 (555) 123-4567',
        dateContacted: '2024-03-24 10:30 AM',
        followedUp: true,
        location: 'New York',
        referrer: 'Google Ads',
    }
})

const handleFollowUp = async () => {
    if (prospect.value) {
        prospect.value.status = 'Contacted'
        prospect.value.followedUp = true
        await updateLeadStatus(prospect.value.id, 'Contacted')
    }
}
</script>








