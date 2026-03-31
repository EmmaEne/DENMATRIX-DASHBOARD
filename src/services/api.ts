/**
 * API Service Layer for DenMatrix AI Dashboard
 * Provides structured async methods for all backend interactions.
 */

const BASE_URL = '/api';

// Mock helper to simulate real network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const api = {
    auth: {
        async login(credentials: any) {
            await delay(800);
            // Simulate 200 OK
            return { token: 'mock-jwt-token', user: { name: 'Dr. Sarah Wilson', email: credentials.email, role: 'admin' } };
        },
        async signup(clinicData: any) {
            await delay(1200);
            return { status: 'success', message: 'Clinic onboarded' };
        },
        async resetPasswordRequest(email: string) {
            await delay(500);
            return { message: 'Reset link sent to ' + email };
        },
        async resetPassword(token: string, password: string) {
            await delay(1000);
            return { status: 'success' };
        },
        async googleLogin(idToken: string) {
            await delay(1000);
            return { token: 'mock-jwt-google-token', user: { name: 'Google User', role: 'admin' } };
        },
        async verifyOTP(code: string) {
            await delay(800);
            return { status: 'success' };
        }
    },
    leads: {
        async getAll() {
            await delay(500);
            return [
                { id: 1, name: 'Alice Walker', phone: '+1 483 394 220', source: 'Facebook', status: 'New', assignedTo: 'Dr. Sarah', date: 'TODAY 2 PM' },
                { id: 2, name: 'Bob Johnson', phone: '+1 483 394 221', source: 'Google', status: 'Booked', assignedTo: 'Dr. Sarah', date: 'TODAY 1 PM' }
            ];
        },
        async add(lead: any) {
            await delay(800);
            return { ...lead, id: Math.random() };
        },
        async updateStatus(id: any, status: string) {
            await delay(400);
            return { id, status };
        },
        async saveNote(id: any, note: string) {
            await delay(500);
            return { id, note };
        }
    },
    campaigns: {
        async getAll() {
            await delay(500);
            return [
                { id: 'CMP-001', name: 'Implants Clinic Campaign', spend: 3450, leads: 42, ctr: 4.8, active: true },
                { id: 'CMP-002', name: 'Teeth Whitening Special', spend: 1200, leads: 15, ctr: 3.2, active: true }
            ];
        },
        async create(config: any) {
            await delay(1500);
            return { ...config, id: 'CMP-' + Math.floor(Math.random()*1000) };
        },
        async toggleStatus(id: any, active: boolean) {
            await delay(300);
            return { id, active };
        }
    },
    appointments: {
        async getAll() {
            await delay(500);
            return [
                { id: 101, title: 'Root Canal - Alice smith', start: '2024-03-31T14:00:00', end: '2024-03-31T15:30:00' }
            ];
        },
        async create(apt: any) {
            await delay(800);
            return { ...apt, id: Date.now() };
        },
        async update(id: any, data: any) {
            await delay(400);
            return { id, ...data };
        }
    }
};
