// 用户认证功能
import supabase from './supabase-client.js';

export const auth = {
    // 用户登录
    async login(email, password) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });
        
        if (error) {
            console.error('登录失败:', error);
            throw error;
        }
        
        return data;
    },
    
    // 用户注册
    async signUp(email, password, metadata = {}) {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: metadata
            }
        });
        
        if (error) {
            console.error('注册失败:', error);
            throw error;
        }
        
        return data;
    },
    
    // 用户登出
    async logout() {
        const { error } = await supabase.auth.signOut();
        
        if (error) {
            console.error('登出失败:', error);
            throw error;
        }
        
        return true;
    },
    
    // 获取当前用户
    async getCurrentUser() {
        const { data: { user }, error } = await supabase.auth.getUser();
        
        if (error) {
            console.error('获取用户失败:', error);
            return null;
        }
        
        return user;
    },
    
    // 监听认证状态变化
    onAuthStateChange(callback) {
        return supabase.auth.onAuthStateChange((event, session) => {
            callback(event, session);
        });
    },
    
    // 手机号登录（自定义实现）
    async loginWithPhone(phone, role) {
        // 由于Supabase主要支持邮箱登录，我们使用手机号作为邮箱
        // 格式：phone@radiotherapy.com
        const email = `${phone}@radiotherapy.com`;
        const password = phone; // 使用手机号作为密码
        
        try {
            // 尝试登录
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });
            
            if (error && error.message !== 'Invalid login credentials') {
                throw error;
            }
            
            // 如果用户不存在，自动注册
            if (error && error.message === 'Invalid login credentials') {
                const signUpResult = await this.signUp(email, password, {
                    phone,
                    role
                });
                
                return signUpResult;
            }
            
            return data;
        } catch (err) {
            console.error('手机号登录失败:', err);
            throw err;
        }
    },
    
    // 患者登录（简化版）
    async patientLogin(phone) {
        // 患者不需要完整的认证，直接通过手机号查询
        const { data, error } = await supabase
            .from('patients')
            .select('*')
            .eq('phone', phone)
            .single();
        
        if (error) {
            console.error('患者登录失败:', error);
            throw new Error('未找到该手机号的患者信息');
        }
        
        return data;
    },
    
    // 角色登录（医生、技师等）
    async roleLogin(phone, role) {
        const email = `${phone}@radiotherapy.com`;
        const password = phone;
        
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });
            
            if (error && error.message !== 'Invalid login credentials') {
                throw error;
            }
            
            // 如果用户不存在，自动注册
            if (error && error.message === 'Invalid login credentials') {
                const signUpResult = await this.signUp(email, password, {
                    phone,
                    role
                });
                
                return signUpResult;
            }
            
            return data;
        } catch (err) {
            console.error('角色登录失败:', err);
            throw err;
        }
    }
};

// 角色管理
export const roles = {
    // 检查用户角色
    async checkRole(userId) {
        const { data, error } = await supabase
            .from('user_roles')
            .select('*')
            .eq('user_id', userId)
            .single();
        
        if (error) {
            console.error('获取角色失败:', error);
            return null;
        }
        
        return data;
    },
    
    // 分配角色
    async assignRole(userId, role) {
        const { data, error } = await supabase
            .from('user_roles')
            .insert([{
                user_id: userId,
                role: role
            }])
            .select()
            .single();
        
        if (error) {
            console.error('分配角色失败:', error);
            throw error;
        }
        
        return data;
    }
};