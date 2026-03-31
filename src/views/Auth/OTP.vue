<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6 relative overflow-hidden">
    <div class="absolute -top-48 -left-48 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl"></div>
    <div class="absolute -bottom-48 -right-48 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl"></div>

    <div class="w-full max-w-md bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-gray-800 rounded-3xl p-8 relative z-10 shadow-theme-xl text-center">
        <div class="mb-8">
            <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-2 tracking-tight">Identity Verification</h1>
            <p class="text-sm text-gray-500 font-medium italic mb-2">We just sent a code to sarah@clinic.com</p>
            <span :class="[timer > 0 ? 'text-brand-500 bg-brand-50' : 'text-error-500 bg-error-50']" class="text-[10px] uppercase font-bold tracking-widest dark:bg-brand-500/15 px-3 py-1 rounded-full transition-colors">
                {{ timer > 0 ? 'Expires in ' + formatTime(timer) : 'Code Expired' }}
            </span>
        </div>

        <form @submit.prevent="handleSubmit">
            <div class="flex gap-4 mb-8 justify-center">
                <input 
                    v-for="(d, i) in digits" :key="i"
                    v-model="digits[i]"
                    @input="handleInput(i, $event)"
                    type="text" maxlength="1" 
                    class="w-16 h-16 text-2xl font-bold text-center bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all dark:text-white shadow-theme-xs" 
                />
            </div>

            <button :disabled="loading || timer === 0" type="submit" class="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-xl shadow-theme-md transition-all uppercase tracking-widest text-xs disabled:opacity-50">
                <span v-if="loading">Verifying...</span>
                <span v-else>Verify Code</span>
            </button>

            <p class="text-xs text-gray-500 mt-6">
                Didn't receive the code? 
                <button @click="handleResend" type="button" :disabled="!canResend" class="text-brand-500 font-bold hover:underline italic ml-1 disabled:opacity-50">Resend SMS</button>
            </p>
        </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '@/services/api'

const router = useRouter()
const digits = ref(['', '', '', ''])
const inputRefs = ref<any[]>([])
const timer = ref(119) // 2 minutes
const canResend = ref(false)
const loading = ref(false)

onMounted(() => {
    const countdown = setInterval(() => {
        if (timer.value > 0) timer.value--
        else {
            clearInterval(countdown)
            canResend.value = true
        }
    }, 1000)
})

const handleInput = (i: number, e: any) => {
    const val = e.target.value
    if (val && i < 3) {
        (document.querySelectorAll('input')[i+1] as HTMLInputElement).focus()
    }
}

const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const handleSubmit = async () => {
    loading.value = true
    try {
        await api.auth.verifyOTP(digits.value.join(''))
        router.push('/')
    } catch (e) {
        alert('Invalid code')
    } finally {
        loading.value = false
    }
}

const handleResend = () => {
    timer.value = 119
    canResend.value = false
}
</script>
