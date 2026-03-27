// Supabase集成到现有系统
import { db, realtime } from './supabase-client.js';
import { auth } from './supabase-auth.js';

class SupabaseRadiotherapySystem {
    constructor() {
        this.patients = [];
        this.plans = [];
        this.treatmentRecords = [];
        this.paymentRecords = [];
        this.communicationRecords = [];
        this.schedules = [];
        this.currentRole = null;
        this.currentPatientId = null;
        this.currentPlanId = null;
        this.useSupabase = false;
        this.subscriptions = [];
    }

    async init() {
        this.setupEventListeners();
        
        // 检查是否配置了Supabase
        const { isConfigured } = await import('./supabase-config.js');
        this.useSupabase = isConfigured();
        
        if (this.useSupabase) {
            console.log('使用Supabase数据库');
            await this.loadFromSupabase();
            this.setupRealtimeSync();
        } else {
            console.log('使用本地存储');
            this.loadFromStorage();
            this.addSampleData();
        }
    }

    async loadFromSupabase() {
        try {
            // 并行加载所有数据
            const [patients, plans, schedules, communications] = await Promise.all([
                db.patients.getAll(),
                db.plans.getAll(),
                db.schedules.getAll(),
                db.communications.getAll()
            ]);
            
            this.patients = patients || [];
            this.plans = plans || [];
            this.schedules = schedules || [];
            this.communicationRecords = communications || [];
            
            console.log('从Supabase加载数据成功');
        } catch (error) {
            console.error('从Supabase加载数据失败:', error);
            // 降级到本地存储
            this.loadFromStorage();
        }
    }

    loadFromStorage() {
        const storedPatients = localStorage.getItem('radiotherapy_patients');
        const storedPlans = localStorage.getItem('radiotherapy_plans');
        const storedTreatmentRecords = localStorage.getItem('radiotherapy_treatmentRecords');
        const storedPaymentRecords = localStorage.getItem('radiotherapy_paymentRecords');
        const storedCommunicationRecords = localStorage.getItem('radiotherapy_communicationRecords');
        const storedSchedules = localStorage.getItem('radiotherapy_schedules');

        if (storedPatients) this.patients = JSON.parse(storedPatients);
        if (storedPlans) this.plans = JSON.parse(storedPlans);
        if (storedTreatmentRecords) this.treatmentRecords = JSON.parse(storedTreatmentRecords);
        if (storedPaymentRecords) this.paymentRecords = JSON.parse(storedPaymentRecords);
        if (storedCommunicationRecords) this.communicationRecords = JSON.parse(storedCommunicationRecords);
        if (storedSchedules) this.schedules = JSON.parse(storedSchedules);
    }

    async saveToStorage() {
        if (this.useSupabase) {
            // Supabase会自动保存，不需要手动保存
            return;
        }
        
        localStorage.setItem('radiotherapy_patients', JSON.stringify(this.patients));
        localStorage.setItem('radiotherapy_plans', JSON.stringify(this.plans));
        localStorage.setItem('radiotherapy_treatmentRecords', JSON.stringify(this.treatmentRecords));
        localStorage.setItem('radiotherapy_paymentRecords', JSON.stringify(this.paymentRecords));
        localStorage.setItem('radiotherapy_communicationRecords', JSON.stringify(this.communicationRecords));
        localStorage.setItem('radiotherapy_schedules', JSON.stringify(this.schedules));
    }

    setupRealtimeSync() {
        // 订阅患者变化
        const patientsSubscription = realtime.subscribePatients((payload) => {
            console.log('患者数据变化:', payload);
            
            if (payload.eventType === 'INSERT') {
                this.patients.push(payload.new);
            } else if (payload.eventType === 'UPDATE') {
                const index = this.patients.findIndex(p => p.id === payload.new.id);
                if (index !== -1) {
                    this.patients[index] = payload.new;
                }
            } else if (payload.eventType === 'DELETE') {
                this.patients = this.patients.filter(p => p.id !== payload.old.id);
            }
            
            // 更新UI
            this.refreshCurrentView();
        });
        
        this.subscriptions.push(patientsSubscription);
        
        // 订阅通知变化
        const communicationsSubscription = realtime.subscribeCommunications((payload) => {
            console.log('通知数据变化:', payload);
            
            if (payload.eventType === 'INSERT') {
                this.communicationRecords.push(payload.new);
                
                // 如果是当前登录的患者，播放语音
                if (this.currentPatientId === payload.new.patient_id) {
                    playVoiceNotification(`${payload.new.patient_name}，治疗请准备`);
                }
            } else if (payload.eventType === 'UPDATE') {
                const index = this.communicationRecords.findIndex(c => c.id === payload.new.id);
                if (index !== -1) {
                    this.communicationRecords[index] = payload.new;
                }
            } else if (payload.eventType === 'DELETE') {
                this.communicationRecords = this.communicationRecords.filter(c => c.id !== payload.old.id);
            }
            
            // 更新UI
            this.refreshCurrentView();
        });
        
        this.subscriptions.push(communicationsSubscription);
    }

    refreshCurrentView() {
        // 根据当前视图刷新UI
        // 这里可以根据需要实现具体的刷新逻辑
        console.log('刷新UI');
    }

    generateId(prefix) {
        return `${prefix}${Date.now()}`;
    }

    setupEventListeners() {
        document.querySelectorAll('.role-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const role = e.currentTarget.dataset.role;
                this.selectRole(role);
            });
        });
    }

    selectRole(role) {
        this.currentRole = role;
        
        const roleSelection = document.getElementById('roleSelection');
        if (roleSelection) {
            roleSelection.classList.add('hidden');
        }
        
        document.querySelectorAll('.panel').forEach(panel => {
            panel.classList.remove('active');
        });
        
        const panelMap = {
            'doctor': 'doctorPanel',
            'physicist': 'physicistPanel',
            'nurse': 'nursePanel',
            'technician': 'technicianPanel',
            'cashier': 'cashierPanel',
            'coordinator': 'coordinatorPanel',
            'patient': 'patientPanel'
        };
        
        const targetPanel = document.getElementById(panelMap[role]);
        if (targetPanel) {
            targetPanel.classList.remove('hidden');
            targetPanel.classList.add('active');
        }
        
        this.showWelcomeMessage(role);
    }

    showRoleSelection() {
        this.currentRole = null;
        document.getElementById('roleSelection').classList.remove('hidden');
        document.querySelectorAll('.panel').forEach(panel => panel.classList.remove('active'));
    }

    showModal(content) {
        document.getElementById('modalBody').innerHTML = content;
        document.getElementById('modal').classList.add('active');
    }

    closeModal() {
        document.getElementById('modal').classList.remove('active');
    }

    showWelcomeMessage(role) {
        const roleNames = {
            'doctor': '医生',
            'physicist': '物理师',
            'nurse': '护士',
            'technician': '技师',
            'cashier': '收费员',
            'coordinator': '协调员',
            'patient': '患者'
        };
        
        const roleName = roleNames[role] || role;
        const message = `欢迎${roleName}！`;
        
        // 可以在这里显示欢迎消息
        console.log(message);
    }

    async addPatient(patient) {
        if (this.useSupabase) {
            const newPatient = await db.patients.create(patient);
            this.patients.push(newPatient);
            return newPatient;
        } else {
            patient.id = this.generateId('P');
            this.patients.push(patient);
            this.saveToStorage();
            return patient;
        }
    }

    async updatePatient(id, updates) {
        if (this.useSupabase) {
            const updatedPatient = await db.patients.update(id, updates);
            const index = this.patients.findIndex(p => p.id === id);
            if (index !== -1) {
                this.patients[index] = updatedPatient;
            }
            return updatedPatient;
        } else {
            const index = this.patients.findIndex(p => p.id === id);
            if (index !== -1) {
                this.patients[index] = { ...this.patients[index], ...updates };
                this.saveToStorage();
                return this.patients[index];
            }
        }
    }

    async addPlan(plan) {
        if (this.useSupabase) {
            const newPlan = await db.plans.create(plan);
            this.plans.push(newPlan);
            return newPlan;
        } else {
            plan.id = this.generateId('PL');
            this.plans.push(plan);
            this.saveToStorage();
            return plan;
        }
    }

    async addSchedule(schedule) {
        if (this.useSupabase) {
            const newSchedule = await db.schedules.create(schedule);
            this.schedules.push(newSchedule);
            return newSchedule;
        } else {
            schedule.id = this.generateId('S');
            this.schedules.push(schedule);
            this.saveToStorage();
            return schedule;
        }
    }

    async addCommunication(communication) {
        if (this.useSupabase) {
            const newCommunication = await db.communications.create(communication);
            this.communicationRecords.push(newCommunication);
            return newCommunication;
        } else {
            communication.id = this.generateId('C');
            this.communicationRecords.push(communication);
            this.saveToStorage();
            return communication;
        }
    }

    async getPatientByPhone(phone) {
        if (this.useSupabase) {
            return await db.patients.getByPhone(phone);
        } else {
            return this.patients.find(p => p.phone === phone);
        }
    }

    async getScheduleByPatientId(patientId) {
        if (this.useSupabase) {
            return await db.schedules.getByPatientId(patientId);
        } else {
            return this.schedules.find(s => s.patientId === patientId);
        }
    }

    async getCommunicationsByPatientId(patientId) {
        if (this.useSupabase) {
            return await db.communications.getByPatientId(patientId);
        } else {
            return this.communicationRecords.filter(c => c.patientId === patientId);
        }
    }

    cleanup() {
        // 清理订阅
        this.subscriptions.forEach(subscription => {
            if (subscription && subscription.unsubscribe) {
                subscription.unsubscribe();
            }
        });
        this.subscriptions = [];
    }
}

// 创建系统实例
let system;

// 初始化系统
async function initializeSystem() {
    system = new SupabaseRadiotherapySystem();
    await system.init();
}

// 导出系统实例
export { system, initializeSystem };