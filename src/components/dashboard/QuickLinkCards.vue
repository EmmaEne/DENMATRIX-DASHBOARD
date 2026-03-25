<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
    <!-- Total Prospects Card -->
    <router-link
      to="/prospects"
      class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 transition-all hover:shadow-lg dark:hover:bg-white/[0.05]"
    >
      <div
        class="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800"
      >
        <UserGroupIcon class="text-gray-800 dark:text-white/90" />
      </div>

      <div class="flex items-end justify-between mt-5">
        <div>
          <span class="text-sm text-gray-500 dark:text-gray-400"
            >Total Prospects Contacted</span
          >
          <h4
            class="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90"
          >
            2,543
          </h4>
        </div>
      </div>
    </router-link>

    <!-- Conversation Logs Card -->
    <router-link
      to="/conversation-logs"
      class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 transition-all hover:shadow-lg dark:hover:bg-white/[0.05]"
    >
      <div
        class="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800"
      >
        <ChatIcon class="text-gray-800 dark:text-white/90" />
      </div>

      <div class="flex items-end justify-between mt-5">
        <div>
          <span class="text-sm text-gray-500 dark:text-gray-400"
            >Conversation Logs</span
          >
          <h4
            class="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90"
          >
            1,205
          </h4>
        </div>
      </div>
    </router-link>

    <!-- Appointment Records Card -->
    <router-link
      to="/appointment-records"
      class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 transition-all hover:shadow-lg dark:hover:bg-white/[0.05]"
    >
      <div
        class="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800"
      >
        <CalenderIcon class="text-gray-800 dark:text-white/90" />
      </div>

      <div class="flex items-end justify-between mt-5">
        <div>
          <span class="text-sm text-gray-500 dark:text-gray-400"
            >Appointment Records</span
          >
          <h4
            class="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90"
          >
            452
          </h4>
        </div>
      </div>
    </router-link>

    <!-- Notifications Card -->
    <router-link
      to="/notifications"
      class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 transition-all hover:shadow-lg dark:hover:bg-white/[0.05]"
    >
      <div
        class="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800"
      >
        <BellIcon class="text-gray-800 dark:text-white/90" />
      </div>

      <div class="flex items-end justify-between mt-5">
        <div>
          <span class="text-sm text-gray-500 dark:text-gray-400"
            >Notifications</span
          >
          <h4
            class="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90"
          >
            12
          </h4>
        </div>
      </div>
    </router-link>
  </div>
</template>

<script setup lang="ts">
import {
  UserGroupIcon,
  ChatIcon,
  CalenderIcon,
  BellIcon,
} from "../../icons";
</script>








