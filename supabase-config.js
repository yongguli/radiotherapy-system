// Supabase配置文件
// 请在https://supabase.com创建项目后，替换以下配置

const SUPABASE_CONFIG = {
    url: 'https://dpwigzgsmwhlsdwyxyvo.supabase.co
',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRwd2lnemdzbXdobHNkd3l4eXZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1NjY1MDQsImV4cCI6MjA5MDE0MjUwNH0.dnSHS6Vm6lnkU6Omp6tKTG2RPxTaTbEc5Kz5cGMvsfo'
};

// 获取配置
function getSupabaseConfig() {
    return SUPABASE_CONFIG;
}

// 检查配置是否已设置
function isConfigured() {
    return SUPABASE_CONFIG.url !== 'YOUR_SUPABASE_URL' && 
           SUPABASE_CONFIG.anonKey !== 'YOUR_SUPABASE_ANON_KEY';
}

// 导出配置
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getSupabaseConfig, isConfigured };
}