import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { left: 0, top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'Dashboard',
      component: () => import('../views/Clinic/Dashboard.vue'),
      meta: {
        title: 'Dashboard',
      },
    },
    {
      path: '/content-studio',
      name: 'Content Studio',
      component: () => import('../views/Clinic/ContentStudio.vue'),
      meta: {
        title: 'Content Studio',
      },
    },
    {
      path: '/ads-campaigns',
      name: 'Ads Campaigns',
      component: () => import('../views/Clinic/AdsCampaigns.vue'),
      meta: {
        title: 'Ads Campaigns',
      },
    },
    {
      path: '/social-connect',
      name: 'Social Connect',
      component: () => import('../views/Clinic/SocialConnect.vue'),
      meta: {
        title: 'Social Connect',
      },
    },
    {
      path: '/crm/leads',
      name: 'CRM Leads',
      component: () => import('../views/Clinic/CRM/Leads.vue'),
      meta: {
        title: 'CRM Leads',
      },
    },
    {
      path: '/ai-agent/calls',
      name: 'AI Agent Calls',
      component: () => import('../views/Clinic/AIAgent/CallLogs.vue'),
      meta: {
        title: 'AI Agent Call Logs',
      },
    },
    {
      path: '/patients',
      name: 'Patients',
      component: () => import('../views/Clinic/Patients/List.vue'),
      meta: {
        title: 'Patients Registry',
      },
    },
    {
      path: '/prospects',
      name: 'Prospects',
      component: () => import('../views/Dashboard/ProspectsList.vue'),
      meta: {
        title: 'Prospects',
      },
    },
    {
      path: '/prospects/:id',
      name: 'Prospect Detail',
      component: () => import('../views/Dashboard/ProspectDetail.vue'),
      meta: {
        title: 'Prospect Detail',
      },
    },
    {
      path: '/conversation-logs',
      name: 'Conversation Logs',
      component: () => import('../views/Dashboard/ConversationLogs.vue'),
      meta: {
        title: 'Conversation Logs',
      },
    },
    {
      path: '/appointment-records',
      name: 'Appointment Records',
      component: () => import('../views/Dashboard/AppointmentRecords.vue'),
      meta: {
        title: 'Appointment Records',
      },
    },
    {
      path: '/notifications',
      name: 'Notifications',
      component: () => import('../views/Dashboard/Notifications.vue'),
      meta: {
        title: 'Notifications',
      },
    },
    {
      path: '/calendar',
      name: 'Calendar',
      component: () => import('../views/Others/Calendar.vue'),
      meta: {
        title: 'Calendar',
      },
    },
    {
      path: '/profile',
      name: 'Profile',
      component: () => import('../views/Others/UserProfile.vue'),
      meta: {
        title: 'Profile',
      },
    },
    {
      path: '/form-elements',
      name: 'Form Elements',
      component: () => import('../views/Forms/FormElements.vue'),
      meta: {
        title: 'Form Elements',
      },
    },
    {
      path: '/basic-tables',
      name: 'Basic Tables',
      component: () => import('../views/Tables/BasicTables.vue'),
      meta: {
        title: 'Basic Tables',
      },
    },
    {
      path: '/line-chart',
      name: 'Line Chart',
      component: () => import('../views/Chart/LineChart/LineChart.vue'),
    },
    {
      path: '/bar-chart',
      name: 'Bar Chart',
      component: () => import('../views/Chart/BarChart/BarChart.vue'),
    },
    {
      path: '/alerts',
      name: 'Alerts',
      component: () => import('../views/UiElements/Alerts.vue'),
      meta: {
        title: 'Alerts',
      },
    },
    {
      path: '/avatars',
      name: 'Avatars',
      component: () => import('../views/UiElements/Avatars.vue'),
      meta: {
        title: 'Avatars',
      },
    },
    {
      path: '/badge',
      name: 'Badge',
      component: () => import('../views/UiElements/Badges.vue'),
      meta: {
        title: 'Badge',
      },
    },

    {
      path: '/buttons',
      name: 'Buttons',
      component: () => import('../views/UiElements/Buttons.vue'),
      meta: {
        title: 'Buttons',
      },
    },

    {
      path: '/images',
      name: 'Images',
      component: () => import('../views/UiElements/Images.vue'),
      meta: {
        title: 'Images',
      },
    },
    {
      path: '/videos',
      name: 'Videos',
      component: () => import('../views/UiElements/Videos.vue'),
      meta: {
        title: 'Videos',
      },
    },
    {
      path: '/blank',
      name: 'Blank',
      component: () => import('../views/Pages/BlankPage.vue'),
      meta: {
        title: 'Blank',
      },
    },

    {
      path: '/error-404',
      name: '404 Error',
      component: () => import('../views/Errors/FourZeroFour.vue'),
      meta: {
        title: '404 Error',
      },
    },

    {
      path: '/clinical-intelligence',
      name: 'Clinical Intelligence',
      component: () => import('../views/Clinic/ClinicalIntelligence.vue'),
      meta: {
        title: 'Clinical Intelligence',
      },
    },
    {
      path: '/automation',
      name: 'Automation Engine',
      component: () => import('../views/Clinic/Automation.vue'),
      meta: {
        title: 'Automation',
      },
    },
    {
      path: '/reports-analytics',
      name: 'Reports Analytics',
      component: () => import('../views/Clinic/Reports.vue'),
      meta: {
        title: 'Reports & Analytics',
      },
    },
    {
      path: '/integrations',
      name: 'Integrations',
      component: () => import('../views/Clinic/Integrations.vue'),
      meta: {
        title: 'Integrations',
      },
    },
    {
      path: '/billing',
      name: 'Billing',
      component: () => import('../views/Clinic/Billing.vue'),
      meta: {
        title: 'Billing & Plans',
      },
    },
    {
      path: '/team',
      name: 'Team Management',
      component: () => import('../views/Clinic/Team.vue'),
      meta: {
        title: 'Team Management',
      },
    },
    {
      path: '/patients/:id',
      name: 'Patient Detail',
      component: () => import('../views/Clinic/Patients/PatientDetail.vue'),
      meta: {
        title: 'Patient Detail',
      },
    },
    {
      path: '/forgot-password',
      name: 'Forgot Password',
      component: () => import('../views/Auth/ForgotPassword.vue'),
      meta: {
        title: 'Forgot Password',
      },
    },
    {
      path: '/otp-verification',
      name: 'OTP Verification',
      component: () => import('../views/Auth/OTP.vue'),
      meta: {
        title: 'OTP Verification',
      },
    },
    {
      path: '/reset-password',
      name: 'Reset Password',
      component: () => import('../views/Auth/ResetPassword.vue'),
      meta: {
        title: 'Reset Password',
      },
    },
    {
      path: '/signin',
      name: 'Signin',
      component: () => import('../views/Auth/Signin.vue'),
      meta: {
        title: 'Signin',
      },
    },
    {
      path: '/signup',
      name: 'Signup',
      component: () => import('../views/Auth/Signup.vue'),
      meta: {
        title: 'Signup',
      },
    },
  ],
})

export default router

router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title} | DenMatrix - AI Private Clinic Management`
  next()
})

