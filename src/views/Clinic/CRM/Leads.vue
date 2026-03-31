<template>
  <AdminLayout>
    <div class="space-y-6">
      <!-- Feature Navigation Tabs -->
      <div class="flex items-center gap-6 border-b border-gray-200 dark:border-gray-800 pb-4 mb-4 overflow-x-auto no-scrollbar">
        <router-link to="/crm/leads" class="text-sm font-bold text-brand-500 border-b-2 border-brand-500 pb-4 -mb-4.5 whitespace-nowrap">Pipeline & Leads</router-link>
        <router-link to="/patients" class="text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white pb-4 -mb-4 whitespace-nowrap">Patients Registry</router-link>
        <router-link to="/clinical-intelligence" class="text-sm font-medium text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 pb-4 -mb-4 whitespace-nowrap">Clinical Intelligence</router-link>
        <router-link to="/automation" class="text-sm font-medium text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 pb-4 -mb-4 whitespace-nowrap">Automation</router-link>
      </div>

      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">CRM Pipeline</h2>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Manage and track your patient acquisition journey</p>
        </div>
        <div class="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
           <button @click="view = 'list'" :class="[view === 'list' ? 'bg-white shadow-theme-xs dark:bg-gray-900 text-gray-800 dark:text-white' : 'text-gray-500 hover:text-gray-700']" class="px-4 py-2 text-xs font-bold rounded-lg transition-all">List View</button>
           <button @click="view = 'pipeline'" :class="[view === 'pipeline' ? 'bg-white shadow-theme-xs dark:bg-gray-900 text-gray-800 dark:text-white' : 'text-gray-500 hover:text-gray-700']" class="px-4 py-2 text-xs font-bold rounded-lg transition-all">Pipeline View</button>
        </div>
      </div>

      <!-- Add Lead Modal -->
      <Modal v-if="isModalOpen" @close="isModalOpen = false">
          <template #body>
              <div class="no-scrollbar relative w-full max-w-[500px] overflow-y-auto rounded-3xl bg-white p-8 dark:bg-gray-900 shadow-theme-xl border border-gray-100 dark:border-gray-800 animate-fade-in">
                  <div class="mb-8">
                    <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-1">Add New Lead</h3>
                    <p class="text-xs text-gray-400 font-bold tracking-widest uppercase italic">CRM Manual Entry</p>
                  </div>
                  <form @submit.prevent="saveNewLead" class="space-y-5">
                      <div>
                          <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest italic mb-2">Lead Name</label>
                          <input v-model="newLead.name" type="text" required placeholder="Alice Walker" class="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm dark:text-white outline-none focus:border-brand-500" />
                      </div>
                      <div>
                          <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest italic mb-2">Phone Number</label>
                          <input v-model="newLead.phone" type="text" required placeholder="+1 555 0000" class="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm dark:text-white outline-none focus:border-brand-500" />
                      </div>
                      <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest italic mb-2">Source</label>
                            <select v-model="newLead.source" class="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm dark:text-white outline-none focus:border-brand-500">
                                <option>Facebook</option>
                                <option>Google</option>
                                <option>Direct</option>
                                <option>Manual</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest italic mb-2">Assign To</label>
                            <select v-model="newLead.assignedTo" class="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm dark:text-white outline-none focus:border-brand-500">
                                <option>Dr. Sarah</option>
                                <option>John Doe</option>
                            </select>
                        </div>
                      </div>
                      <div class="pt-4 flex gap-3">
                          <button type="button" @click="isModalOpen = false" class="flex-1 border border-gray-200 dark:border-gray-800 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-gray-50 dark:hover:bg-gray-800 transition-all dark:text-white">Cancel</button>
                          <button type="submit" class="flex-1 bg-brand-500 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-white hover:bg-brand-600 shadow-theme-md transition-all">Create Lead</button>
                      </div>
                  </form>
              </div>
          </template>
      </Modal>

      <!-- List View -->
      <div v-if="view === 'list'" class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">
         <div class="p-5 md:p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
            <h3 class="font-bold text-gray-800 dark:text-white/90">Recent Leads</h3>
            <button @click="addNewLead" class="bg-brand-500 text-white px-7 py-3 rounded-lg text-sm font-bold shadow-theme-xs flex items-center gap-2"><PlusIcon class="w-4 h-4" /> Add Lead</button>
         </div>
         <div class="overflow-x-auto">
            <table class="w-full text-left">
               <thead>
                  <tr class="bg-gray-50/50 dark:bg-gray-800/10 text-theme-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-gray-800">
                     <th class="px-5 py-4">Name</th>
                     <th class="px-5 py-4">Phone</th>
                     <th class="px-5 py-4">Source</th>
                     <th class="px-5 py-4">Status</th>
                     <th class="px-5 py-4">Staff</th>
                     <th class="px-5 py-4">Date</th>
                  </tr>
               </thead>
               <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
                  <tr v-for="lead in leads" :key="lead.name" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors cursor-pointer">
                     <td class="px-5 py-4 font-bold text-gray-800 dark:text-white/90">{{ lead.name }}</td>
                     <td class="px-5 py-4 text-theme-sm text-gray-500 dark:text-gray-400">{{ lead.phone }}</td>
                     <td class="px-5 py-4">
                        <span :class="[lead.source === 'Facebook' ? 'bg-brand-50 text-brand-500' : 'bg-gray-100 text-gray-500']" class="px-2 py-0.5 rounded-full text-[10px] font-bold">{{ lead.source }}</span>
                     </td>
                     <td class="px-5 py-4">
                        <span :class="[lead.status === 'New' ? 'text-brand-500 bg-brand-50' : 'text-success-500 bg-success-50']" class="rounded-full px-2 py-0.5 text-[10px] font-bold dark:bg-white/[0.03]">{{ lead.status }}</span>
                     </td>
                     <td class="px-5 py-4 flex items-center gap-2">
                        <div class="h-6 w-6 rounded-full bg-gray-100 overflow-hidden shrink-0"><img :src="lead.staffAvatar" /></div>
                        <span class="text-theme-sm text-gray-500 dark:text-gray-400 font-medium">{{ lead.assignedTo }}</span>
                     </td>
                     <td class="px-5 py-4 text-theme-xs text-gray-400 uppercase font-medium">{{ lead.date }}</td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>

      <!-- Pipeline View -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 pb-6">
         <div v-for="stage in stages" :key="stage.name" class="flex flex-col space-y-4">
            <!-- Stage Header -->
            <div class="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800/50">
               <div class="flex items-center gap-3">
                  <div :class="[
                    stage.name === 'New' ? 'bg-brand-500' : 
                    stage.name === 'Contacted' ? 'bg-warning-500' : 
                    stage.name === 'Booked' ? 'bg-success-500' : 'bg-gray-400'
                  ]" class="h-2 w-2 rounded-full shadow-theme-xs"></div>
                  <h4 class="font-bold text-gray-800 dark:text-white/90 text-xs uppercase tracking-widest">{{ stage.name }}</h4>
                  <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">{{ stage.items.length }} Leads</span>
               </div>
               <button class="text-gray-400 hover:text-gray-600 transition-colors"><HorizontalDots class="w-4 h-4" /></button>
            </div>
            
            <!-- Draggable Area -->
            <draggable 
                class="space-y-4 min-h-[100px] p-2 rounded-2xl border-2 border-dashed border-gray-100 dark:border-gray-800/50 hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-all" 
                :list="stage.items" 
                group="leads" 
                item-key="id"
                @change="(evt: any) => handleDragChange(evt, stage.name)"
            >
                <template #item="{ element: lead }">
                    <div class="group p-5 rounded-2xl bg-white border border-gray-200 dark:bg-white/[0.03] dark:border-gray-800 hover:shadow-theme-md hover:border-brand-500/30 transition-all cursor-move relative overflow-hidden">
                        <!-- Card Decorator -->
                        <div class="absolute top-0 left-0 w-1 h-full opacity-0 group-hover:opacity-100 transition-opacity" :style="{ backgroundColor: stage.name === 'New' ? 'var(--brand-500)' : stage.name === 'Contacted' ? 'var(--warning-500)' : stage.name === 'Booked' ? 'var(--success-500)' : 'var(--gray-400)' }"></div>
                        
                        <div class="flex justify-between items-start mb-3">
                          <span :class="[lead.source === 'Facebook' ? 'bg-brand-50 text-brand-500' : 'bg-gray-100 text-gray-400']" class="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full">{{ lead.source }}</span>
                          <span class="text-[10px] text-gray-400 font-medium">{{ lead.date }}</span>
                        </div>
                        
                        <h5 class="font-bold text-gray-800 dark:text-white/90 text-sm mb-4">{{ lead.name }}</h5>
                        
                        <div class="flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-4">
                            <div class="flex flex-col">
                              <span class="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-0.5">Potential</span>
                              <span class="text-xs font-bold text-brand-500">$2,450.00</span>
                            </div>
                            <div class="relative">
                              <div class="h-8 w-8 rounded-full border-2 border-white dark:border-gray-900 bg-gray-100 overflow-hidden shadow-theme-xs">
                                <img :src="lead.staffAvatar" class="h-full w-full object-cover" />
                              </div>
                              <div class="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-success-500 border-2 border-white dark:border-gray-900"></div>
                            </div>
                        </div>
                    </div>
                </template>
                <template #header v-if="stage.items.length === 0">
                    <div class="flex flex-col items-center justify-center py-6 opacity-40">
                         <div class="h-10 w-10 rounded-full border-2 border-dashed border-gray-300 dark:border-gray-600 mb-3"></div>
                         <p class="text-[10px] font-bold uppercase tracking-widest">No Leads</p>
                    </div>
                </template>
            </draggable>
         </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, reactive } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Modal from '@/components/profile/Modal.vue'
import { PlusIcon, HorizontalDots } from '@/icons'
import { useData } from '@/composables/useData'
import draggable from 'vuedraggable'

const { leads, fetchLeads, addLead, updateLeadStatus } = useData()
const view = ref('list')
const isModalOpen = ref(false)
const newLead = reactive({
    name: '',
    phone: '',
    source: 'Manual',
    assignedTo: 'Dr. Sarah'
})

onMounted(() => {
    fetchLeads()
})

const stages = computed({
    get: () => [
        { name: 'New', items: leads.value.filter(l => l.status === 'New') },
        { name: 'Contacted', items: leads.value.filter(l => l.status === 'Contacted') },
        { name: 'Booked', items: leads.value.filter(l => l.status === 'Booked') },
        { name: 'Completed', items: leads.value.filter(l => l.status === 'Completed') }
    ],
    set: (val) => {
        // Handle drag and drop updates
    }
})

const handleDragChange = async (evt: any, stageName: string) => {
    if (evt.added) {
        const lead = evt.added.element
        await updateLeadStatus(lead.id, stageName)
    }
}

const addNewLead = () => {
    isModalOpen.value = true
}

const saveNewLead = async () => {
    await addLead({
        ...newLead,
        status: 'New',
        staffAvatar: '/images/user/user-17.jpg',
        date: 'JUST NOW'
    })
    isModalOpen.value = false
    // Reset form
    newLead.name = ''
    newLead.phone = ''
}
</script>
