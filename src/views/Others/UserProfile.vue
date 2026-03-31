<template>
  <admin-layout>
    <PageBreadcrumb :pageTitle="currentPageTitle" />

    <div class="space-y-6">
      <!-- Settings Navigation Tabs -->
      <div class="flex items-center gap-6 border-b border-gray-200 dark:border-gray-800 pb-4 mb-4 overflow-x-auto no-scrollbar">
        <router-link to="/profile" class="text-sm font-bold text-brand-500 border-b-2 border-brand-500 pb-4 -mb-4.5 whitespace-nowrap">My Profile</router-link>
        <router-link to="/integrations" class="text-sm font-medium text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 pb-4 -mb-4 whitespace-nowrap">Integrations</router-link>
        <router-link to="/billing" class="text-sm font-medium text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 pb-4 -mb-4 whitespace-nowrap">Billing & Plans</router-link>
        <router-link to="/team" class="text-sm font-medium text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 pb-4 -mb-4 whitespace-nowrap">Team Management</router-link>
      </div>

      <div
        class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6"
      >
        <div class="mb-6">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-white/90">Account Settings</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400">Manage your profile and clinic preferences</p>
        </div>
        <profile-card />
        <personal-info-card />
        <address-card />
      </div>
    </div>
  </admin-layout>
</template>

<script setup>
import AdminLayout from '../../components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import { ref } from 'vue'
import ProfileCard from '../../components/profile/ProfileCard.vue'
import PersonalInfoCard from '../../components/profile/PersonalInfoCard.vue'
import AddressCard from '../../components/profile/AddressCard.vue'
const currentPageTitle = ref('User Profile')
</script>








