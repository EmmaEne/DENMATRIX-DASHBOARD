import { ref, reactive, computed } from 'vue'
import { api } from '../services/api'

// Shared Reactive State
const user = ref<any>(null)
const leads = ref<any[]>([])
const campaigns = ref<any[]>([])
const appointments = ref<any[]>([])
const notifications = ref<any[]>([
    { id: 1, title: 'New lead "Alice Smith"', time: '1m ago', unread: true },
    { id: 2, title: 'AI Assistant booked 2 appointments', time: '1h ago', unread: true },
    { id: 3, title: 'Campaign "Implants" hit target ROI', time: '3h ago', unread: false }
])

const patients = ref<any[]>([
    { id: 'PAT-8392', name: 'Alice Smith', avatar: '/images/user/user-17.jpg', lastVisit: 'March 15, 2024', treatment: 'Root Canal Therapy', alert: 'Allergy: Penicillin', score: 85 },
    { id: 'PAT-8393', name: 'Bob Johnson', avatar: '/images/user/user-18.jpg', lastVisit: 'March 12, 2024', treatment: 'Orthodontic Braces', alert: null, score: 92 },
    { id: 'PAT-8394', name: 'Charlie Davis', avatar: '/images/user/user-19.jpg', lastVisit: 'Yesterday', treatment: 'Dental Cleaning', alert: 'High Risk X-Ray', score: 62 },
    { id: 'PAT-8395', name: 'Diana Parker', avatar: '/images/user/user-20.jpg', lastVisit: 'Last Month', treatment: 'Teeth Whitening', alert: null, score: 98 }
])

const posts = ref<any[]>([
    { id: 1, title: 'Transform your smile today!', platform: 'Facebook', status: 'Scheduled', time: 'tomorrow, 10:00 AM', image: 'https://images.unsplash.com/photo-1576091160550-217359f42f4c?auto=format&fit=crop&q=80&w=800' },
    { id: 2, title: 'Dental Implants Special', platform: 'Instagram', status: 'Scheduled', time: 'tomorrow, 2:00 PM', image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800' },
    { id: 3, title: 'New clinic hours announced!', platform: 'Facebook', status: 'Draft', time: 'not set', image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800' }
])

export function useData() {

    const fetchLeads = async () => {
        leads.value = await api.leads.getAll();
    };

    const addLead = async (newLead: any) => {
        const result = await api.leads.add(newLead);
        leads.value.push(result);
        return result;
    };

    const updateLeadStatus = async (id: any, status: string) => {
        await api.leads.updateStatus(id, status);
        const index = leads.value.findIndex(l => l.id === id);
        if (index !== -1) leads.value[index].status = status;
    };

    const fetchCampaigns = async () => {
        campaigns.value = await api.campaigns.getAll();
    };

    const createCampaign = async (config: any) => {
        const result = await api.campaigns.create(config);
        campaigns.value.push(result);
        return result;
    };

    const toggleCampaign = async (id: any, active: boolean) => {
        await api.campaigns.toggleStatus(id, active);
        const index = campaigns.value.findIndex(c => c.id === id);
        if (index !== -1) campaigns.value[index].active = active;
    };

    const fetchAppointments = async () => {
        appointments.value = await api.appointments.getAll();
    };

    const addAppointment = async (apt: any) => {
        const result = await api.appointments.create(apt);
        appointments.value.push(result);
        return result;
    };

    const markNotificationRead = (id: any) => {
        const n = notifications.value.find(notif => notif.id === id);
        if (n) n.unread = false;
    }

    const campaignsCount = computed(() => campaigns.value.filter(c => c.active).length);
    const leadsTodayCount = computed(() => leads.value.length); // Simplified for demo
    const funnelStats = computed(() => ({
        new: leads.value.filter(l => l.status === 'New').length,
        contacted: leads.value.filter(l => l.status === 'Contacted').length,
        booked: leads.value.filter(l => l.status === 'Booked').length,
        completed: leads.value.filter(l => l.status === 'Completed').length,
    }));

    return {
        user, leads, campaigns, appointments, notifications, patients,
        fetchLeads, addLead, updateLeadStatus,
        fetchCampaigns, createCampaign, toggleCampaign,
        fetchAppointments, addAppointment, markNotificationRead,
        campaignsCount, leadsTodayCount, funnelStats,
        addPatient: async (patient: any) => {
            patients.value.push({ ...patient, id: 'PAT-' + Math.floor(Math.random() * 10000) });
        },
        posts,
        deletePost: (id: any) => {
            posts.value = posts.value.filter(p => p.id !== id);
        },
        addPost: (post: any) => {
            posts.value.push({ ...post, id: Date.now() });
        }
    };
}
