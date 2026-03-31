<template>
  <AdminLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-xl font-bold text-gray-800 dark:text-white/90">Clinical Intelligence</h2>
        <div class="flex items-center gap-3">
          <button @click="handleScan" :disabled="isScanning" class="bg-brand-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-theme-xs disabled:opacity-50 transition-all min-w-[120px]">
             <span v-if="isScanning">Processing...</span>
             <span v-else>Run New Scan</span>
          </button>
        </div>
      </div>

      <!-- AI Metrics Row -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 shadow-theme-xs">
            <span class="text-theme-xs text-gray-400 font-bold uppercase tracking-wider">Average Risk Score</span>
            <div class="mt-2 flex items-baseline gap-2">
                <h4 class="text-2xl font-bold text-error-500">24.5%</h4>
                <div class="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden ml-4">
                    <div class="h-full bg-error-500" style="width: 24.5%"></div>
                </div>
            </div>
          </div>
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 shadow-theme-xs">
            <span class="text-theme-xs text-gray-400 font-bold uppercase tracking-wider">AI Diagnosis Confidence</span>
            <div class="mt-2 flex items-baseline gap-2">
                <h4 class="text-2xl font-bold text-success-500">98.2%</h4>
                <span class="text-xs text-success-500 font-medium">Ultra High</span>
            </div>
          </div>
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 shadow-theme-xs">
            <span class="text-theme-xs text-gray-400 font-bold uppercase tracking-wider">Anomalies Detected (24h)</span>
            <div class="mt-2 flex items-baseline gap-2">
                <h4 class="text-2xl font-bold text-gray-800 dark:text-white/90">14</h4>
                <span class="text-xs text-warning-500 font-medium">Requires Review</span>
            </div>
          </div>
      </div>

      <div class="grid grid-cols-12 gap-4 md:gap-6">
        <!-- Before/After Comparison -->
        <div class="col-span-12 xl:col-span-8">
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
            <h3 class="font-bold text-gray-800 text-lg dark:text-white/90 mb-6">Visual Intelligence: Before/After Analysis</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="relative rounded-xl overflow-hidden aspect-video bg-gray-100 dark:bg-gray-800 group">
                    <div class="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded">BASELINE (JAN 2024)</div>
                    <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800" class="w-full h-full object-cover" />
                </div>
                <div class="relative rounded-xl overflow-hidden aspect-video bg-gray-100 dark:bg-gray-800 group">
                    <div class="absolute top-4 left-4 bg-brand-500 text-white text-[10px] font-bold px-2 py-1 rounded">CURRENT (MAR 2024)</div>
                    <img src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800" class="w-full h-full object-cover" />
                </div>
            </div>
            <div class="mt-6 p-4 rounded-xl bg-brand-50 dark:bg-brand-500/10 border border-brand-100 dark:border-brand-500/20">
                <p class="text-sm text-brand-700 dark:text-brand-300">
                   <strong>AI Insight:</strong> Significant bone density improvement detected (+12%). Post-treatment recovery is following the optimal trajectory.
                </p>
            </div>
          </div>
        </div>

        <!-- Diagnosis Timeline -->
        <div class="col-span-12 xl:col-span-4">
          <div class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
            <h3 class="font-bold text-gray-800 text-lg dark:text-white/90 mb-6">Diagnosis Timeline</h3>
            <div class="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100 dark:before:bg-gray-800">
                <div v-for="log in timeline" :key="log.date" class="relative pl-8">
                    <div class="absolute left-0 top-1.5 h-6 w-6 rounded-full bg-white dark:bg-gray-900 border-2 border-brand-500 z-10"></div>
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ log.date }}</span>
                        <h5 class="text-sm font-bold text-gray-800 dark:text-white/90 mt-1">{{ log.title }}</h5>
                        <p class="text-xs text-gray-500 mt-1">{{ log.desc }}</p>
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

const isScanning = ref(false)
const timeline = ref([
    { date: 'March 24, 2024', title: 'Implant Integration Check', desc: 'Success score: 98%. AI confirms vertical bone growth.' },
    { date: 'Feb 12, 2024', title: 'Initial Scanning', desc: 'Detected severe inflammation in posterior molar.' },
    { date: 'Jan 05, 2024', title: 'Treatment Planning', desc: 'AI suggested 3D printed surgical guide.' }
])

const handleScan = async () => {
    isScanning.value = true
    await new Promise(resolve => setTimeout(resolve, 2000))
    isScanning.value = false
    timeline.value.unshift({
        date: 'Today',
        title: 'New AI Scan Completed',
        desc: 'Analyzed 12 new data points. No critical anomalies found.'
    })
}
</script>
