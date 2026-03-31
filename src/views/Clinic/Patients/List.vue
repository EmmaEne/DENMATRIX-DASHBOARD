<template>
  <AdminLayout>
    <div class="space-y-6">
      <!-- Feature Navigation Tabs -->
      <div class="flex items-center gap-6 border-b border-gray-200 dark:border-gray-800 pb-4 mb-4 overflow-x-auto no-scrollbar">
        <router-link to="/crm/leads" class="text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white pb-4 -mb-4 whitespace-nowrap">Pipeline & Leads</router-link>
        <router-link to="/patients" class="text-sm font-bold text-brand-500 border-b-2 border-brand-500 pb-4 -mb-4.5 whitespace-nowrap">Patients Registry</router-link>
        <router-link to="/clinical-intelligence" class="text-sm font-medium text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 pb-4 -mb-4 whitespace-nowrap">Clinical Intelligence</router-link>
        <router-link to="/automation" class="text-sm font-medium text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 pb-4 -mb-4 whitespace-nowrap">Automation</router-link>
      </div>

      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Patients Registry</h2>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Complete record of your clinic's patient base</p>
        </div>
        <div class="flex items-center gap-3">
          <input v-model="searchQuery" type="text" placeholder="Search patients..." class="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:border-brand-500 focus:ring-brand-500 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400" />
          <button @click="isModalOpen = true" class="bg-brand-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-theme-xs">New Patient</button>
        </div>
      </div>

      <div class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
         <div class="overflow-x-auto">
            <table class="w-full text-left">
               <thead>
                  <tr class="bg-gray-50/50 dark:bg-gray-800/10 text-theme-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-gray-800">
                     <th class="px-5 py-4">Patient Name</th>
                     <th class="px-5 py-4">Last Visit</th>
                     <th class="px-5 py-4">Treatment</th>
                     <th class="px-5 py-4">Medical Alert</th>
                     <th class="px-5 py-4">Health Score</th>
                     <th class="px-5 py-4 text-right pr-6">Action</th>
                  </tr>
               </thead>
               <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
                  <tr v-for="p in filteredPatients" :key="p.id" @click="viewPatient(p.id)" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors cursor-pointer text-left">
                     <td class="px-5 py-4 flex items-center gap-3">
                        <div class="h-10 w-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden shrink-0"><img :src="p.avatar" alt="avatar" /></div>
                        <div>
                           <h5 class="text-sm font-bold text-gray-800 dark:text-white/90">{{ p.name }}</h5>
                           <span class="text-[10px] text-gray-400 font-medium">ID: {{ p.id }}</span>
                        </div>
                     </td>
                     <td class="px-5 py-4 text-theme-sm text-gray-500 dark:text-gray-400 font-medium lowercase italic">{{ p.lastVisit }}</td>
                     <td class="px-5 py-4 text-theme-sm font-bold text-gray-700 dark:text-gray-400 font-medium">{{ p.treatment }}</td>
                     <td class="px-5 py-4">
                        <span v-if="p.alert" class="inline-flex rounded-full bg-error-50 px-2 py-0.5 text-[10px] font-bold text-error-600 dark:bg-error-500/15 dark:text-error-400 uppercase">Alert: {{ p.alert }}</span>
                        <span v-else class="text-xs text-gray-400">None</span>
                     </td>
                     <td class="px-5 py-4">
                        <div class="flex items-center gap-2">
                           <div class="h-1.5 w-12 rounded-full bg-gray-100 dark:bg-gray-800 grow max-w-[50px]">
                              <div :class="[p.score > 80 ? 'bg-success-500' : 'bg-warning-500']" class="h-full rounded-full" :style="{ width: p.score + '%' }"></div>
                           </div>
                           <span class="text-xs text-gray-500 font-bold">{{ p.score }}%</span>
                        </div>
                     </td>
                     <td class="px-5 py-4 text-right pr-6">
                        <button class="bg-gray-50 dark:bg-white/[0.03] p-2 rounded-lg text-gray-400 hover:text-brand-500 transition-colors"><HorizontalDots class="w-5 h-5" /></button>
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
import { ref, computed, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Modal from '@/components/profile/Modal.vue'
import { HorizontalDots } from '@/icons'
import { useData } from '@/composables/useData'

const router = useRouter()
const { patients, addPatient } = useData()
const searchQuery = ref('')
const isModalOpen = ref(false)

const filteredPatients = computed(() => {
    return patients.value.filter(p => 
        p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        p.id.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
})

const newPatient = reactive({
    name: '',
    treatment: 'Dental Cleaning',
    alert: ''
})

const handleAddPatient = async () => {
    await addPatient({
        ...newPatient,
        avatar: '/images/user/user-17.jpg',
        lastVisit: 'Today',
        score: 100
    })
    isModalOpen.value = false
    newPatient.name = ''
    newPatient.alert = ''
}

const viewPatient = (id: string) => {
    router.push(`/patients/${id}`)
}
</script>
