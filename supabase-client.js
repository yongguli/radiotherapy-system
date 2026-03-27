// Supabase客户端初始化
import { createClient } from '@supabase/supabase-js';

const { url, anonKey } = getSupabaseConfig();

// 创建Supabase客户端
const supabase = createClient(url, anonKey);

// 导出客户端
export default supabase;

// 通用数据库操作函数
export const db = {
    // 患者表操作
    patients: {
        // 获取所有患者
        async getAll() {
            const { data, error } = await supabase
                .from('patients')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) throw error;
            return data;
        },
        
        // 根据ID获取患者
        async getById(id) {
            const { data, error } = await supabase
                .from('patients')
                .select('*')
                .eq('id', id)
                .single();
            
            if (error) throw error;
            return data;
        },
        
        // 根据手机号获取患者
        async getByPhone(phone) {
            const { data, error } = await supabase
                .from('patients')
                .select('*')
                .eq('phone', phone)
                .single();
            
            if (error) throw error;
            return data;
        },
        
        // 创建患者
        async create(patient) {
            const { data, error } = await supabase
                .from('patients')
                .insert([patient])
                .select()
                .single();
            
            if (error) throw error;
            return data;
        },
        
        // 更新患者
        async update(id, updates) {
            const { data, error } = await supabase
                .from('patients')
                .update(updates)
                .eq('id', id)
                .select()
                .single();
            
            if (error) throw error;
            return data;
        },
        
        // 删除患者
        async delete(id) {
            const { error } = await supabase
                .from('patients')
                .delete()
                .eq('id', id);
            
            if (error) throw error;
        }
    },
    
    // 治疗计划表操作
    plans: {
        async getAll() {
            const { data, error } = await supabase
                .from('plans')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) throw error;
            return data;
        },
        
        async getById(id) {
            const { data, error } = await supabase
                .from('plans')
                .select('*')
                .eq('id', id)
                .single();
            
            if (error) throw error;
            return data;
        },
        
        async getByPatientId(patientId) {
            const { data, error } = await supabase
                .from('plans')
                .select('*')
                .eq('patient_id', patientId)
                .order('created_at', { ascending: false });
            
            if (error) throw error;
            return data;
        },
        
        async create(plan) {
            const { data, error } = await supabase
                .from('plans')
                .insert([plan])
                .select()
                .single();
            
            if (error) throw error;
            return data;
        },
        
        async update(id, updates) {
            const { data, error } = await supabase
                .from('plans')
                .update(updates)
                .eq('id', id)
                .select()
                .single();
            
            if (error) throw error;
            return data;
        }
    },
    
    // 排程表操作
    schedules: {
        async getAll() {
            const { data, error } = await supabase
                .from('schedules')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) throw error;
            return data;
        },
        
        async getById(id) {
            const { data, error } = await supabase
                .from('schedules')
                .select('*')
                .eq('id', id)
                .single();
            
            if (error) throw error;
            return data;
        },
        
        async getByPatientId(patientId) {
            const { data, error } = await supabase
                .from('schedules')
                .select('*')
                .eq('patient_id', patientId)
                .single();
            
            if (error) throw error;
            return data;
        },
        
        async create(schedule) {
            const { data, error } = await supabase
                .from('schedules')
                .insert([schedule])
                .select()
                .single();
            
            if (error) throw error;
            return data;
        },
        
        async update(id, updates) {
            const { data, error } = await supabase
                .from('schedules')
                .update(updates)
                .eq('id', id)
                .select()
                .single();
            
            if (error) throw error;
            return data;
        }
    },
    
    // 治疗通知表操作
    communications: {
        async getAll() {
            const { data, error } = await supabase
                .from('communications')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) throw error;
            return data;
        },
        
        async getByPatientId(patientId) {
            const { data, error } = await supabase
                .from('communications')
                .select('*')
                .eq('patient_id', patientId)
                .order('created_at', { ascending: false });
            
            if (error) throw error;
            return data;
        },
        
        async create(communication) {
            const { data, error } = await supabase
                .from('communications')
                .insert([communication])
                .select()
                .single();
            
            if (error) throw error;
            return data;
        }
    }
};

// 实时订阅
export const realtime = {
    // 订阅患者变化
    subscribePatients(callback) {
        return supabase
            .channel('patients-changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'patients' }, callback)
            .subscribe();
    },
    
    // 订阅通知变化
    subscribeCommunications(callback) {
        return supabase
            .channel('communications-changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'communications' }, callback)
            .subscribe();
    }
};