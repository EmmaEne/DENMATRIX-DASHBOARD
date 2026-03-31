<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6 relative overflow-hidden">
    <div class="absolute -top-48 -left-48 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl"></div>
    <div class="absolute -bottom-48 -right-48 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl"></div>

    <div class="w-full max-w-md bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-gray-800 rounded-3xl p-8 relative z-10 shadow-theme-xl">
        <div class="text-center mb-8">
            <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-2 tracking-tight">Set New Password</h1>
            <p class="text-sm text-gray-500 font-medium">Please enter your new 8-character password.</p>
        </div>

        <form class="space-y-6" @submit.prevent="handleReset">
            <div v-if="success" class="p-4 rounded-xl bg-success-50 dark:bg-success-500/10 border border-success-100 dark:border-success-500/20 text-success-600 text-xs font-bold text-center uppercase tracking-widest">
                Password updated successfully! Redirecting...
            </div>
            
            <div v-if="error" class="p-4 rounded-xl bg-error-50 dark:bg-error-500/10 border border-error-100 dark:border-error-500/20 text-error-600 text-xs font-bold text-center uppercase tracking-widest">
                {{ error }}
            </div>

            <div>
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest italic mb-2">New Password</label>
                <input v-model="password" type="password" required placeholder="••••••••" class="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm focus:border-brand-500 focus:ring-brand-500 outline-none transition-all dark:text-white" />
            </div>

            <div>
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest italic mb-2">Confirm Password</label>
                <input v-model="confirmPassword" type="password" required placeholder="••••••••" class="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm focus:border-brand-500 focus:ring-brand-500 outline-none transition-all dark:text-white" />
            </div>

            <!-- Password Strength -->
            <div class="space-y-2">
                <div class="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <span>Password Strength</span>
                    <span :class="strengthColor">{{ strengthText }}</span>
                </div>
                <div class="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div :class="strengthBarColor" class="h-full transition-all duration-500" :style="{ width: strengthPercent + '%' }"></div>
                </div>
            </div>

            <button :disabled="loading" type="submit" class="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-xl shadow-theme-md transition-all uppercase tracking-widest text-xs disabled:opacity-50">
                <span v-if="loading">Processing...</span>
                <span v-else>Update Password</span>
            </button>
        </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '@/services/api'

const route = useRoute()
const router = useRouter()

const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const success = ref(false)
const error = ref('')

const strengthPercent = computed(() => {
    if (password.value.length === 0) return 0;
    if (password.value.length < 6) return 33;
    if (password.value.length < 10) return 66;
    return 100;
})

const strengthText = computed(() => ['None', 'Weak', 'Good', 'Strong'][Math.floor(strengthPercent.value / 33.4)])
const strengthColor = computed(() => ['text-gray-400', 'text-error-500', 'text-warning-500', 'text-success-500'][Math.floor(strengthPercent.value / 33.4)])
const strengthBarColor = computed(() => ['bg-gray-100', 'bg-error-500', 'bg-warning-500', 'bg-success-500'][Math.floor(strengthPercent.value / 33.4)])

const handleReset = async () => {
    if (password.value !== confirmPassword.value) {
        error.value = "Passwords do not match";
        return;
    }
    if (password.value.length < 8) {
        error.value = "Password must be at least 8 characters";
        return;
    }

    error.value = '';
    loading.value = true;
    try {
        const token = route.query.token as string || 'default-token';
        await api.auth.resetPassword(token, password.value);
        success.value = true;
        setTimeout(() => router.push('/signin'), 2000);
    } catch (e: any) {
        error.value = e.message || 'Reset failed';
    } finally {
        loading.value = false;
    }
}
</script>
