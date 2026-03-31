<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6 relative overflow-hidden">
    <div class="absolute -top-48 -left-48 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl"></div>
    <div class="absolute -bottom-48 -right-48 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl"></div>

    <div class="w-full max-w-md bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-gray-800 rounded-3xl p-8 relative z-10 shadow-theme-xl">
        <div class="text-center mb-8">
            <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-2 tracking-tight">Forgot Password?</h1>
            <p class="text-sm text-gray-500 font-medium">Enter your email and we'll send a recovery link.</p>
        </div>

        <form class="space-y-6" @submit.prevent="handleSubmit">
            <div v-if="success" class="p-4 rounded-xl bg-success-50 dark:bg-success-500/10 border border-success-100 dark:border-success-500/20 text-success-600 text-xs font-bold text-center uppercase tracking-widest">
                Recovery link sent! Check your inbox.
            </div>
            
            <div v-if="error" class="p-4 rounded-xl bg-error-50 dark:bg-error-500/10 border border-error-100 dark:border-error-500/20 text-error-600 text-xs font-bold text-center uppercase tracking-widest">
                {{ error }}
            </div>

            <div>
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest italic mb-2">Email Address</label>
                <input v-model="email" type="email" required placeholder="name@clinic.com" class="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm focus:border-brand-500 focus:ring-brand-500 outline-none transition-all dark:text-white" />
            </div>

            <button :disabled="loading" type="submit" class="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-xl shadow-theme-md transition-all uppercase tracking-widest text-xs disabled:opacity-50">
                <span v-if="loading">Processing...</span>
                <span v-else>Send Recovery Link</span>
            </button>

            <p class="text-center text-xs text-gray-500 mt-6">
                Remember your password? 
                <router-link to="/signin" class="text-brand-500 font-bold hover:underline italic">Sign In</router-link>
            </p>
        </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '@/services/api'

const router = useRouter()
const email = ref('')
const loading = ref(false)
const success = ref(false)
const error = ref('')

const handleSubmit = async () => {
    if (!email.value) return;
    
    loading.value = true
    error.value = ''
    try {
        await api.auth.resetPasswordRequest(email.value)
        success.value = true
        setTimeout(() => router.push('/otp-verification'), 1500)
    } catch (e: any) {
        error.value = 'Failed to send recovery link'
    } finally {
        loading.value = false
    }
}
</script>
