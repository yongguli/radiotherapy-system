# Supabase集成指南

## 📋 概述

本系统已集成Supabase，支持多设备数据同步和实时通知。

## 🚀 快速开始

### 1. 创建Supabase项目

1. 访问 https://supabase.com
2. 注册/登录账号
3. 创建新项目
4. 等待项目创建完成（约2分钟）

### 2. 配置数据库

1. 进入项目的 SQL Editor
2. 复制 `supabase-schema.sql` 文件内容
3. 粘贴到SQL Editor中
4. 点击 "Run" 执行SQL
5. 确认所有表创建成功

### 3. 获取API密钥

1. 进入项目的 Settings > API
2. 复制以下信息：
   - Project URL
   - anon public key
3. 打开 `supabase-config.js` 文件
4. 替换配置：
   ```javascript
   const SUPABASE_CONFIG = {
       url: 'YOUR_SUPABASE_URL',  // 替换为你的Project URL
       anonKey: 'YOUR_SUPABASE_ANON_KEY'  // 替换为你的anon key
   };
   ```

### 4. 安装依赖

```bash
npm install @supabase/supabase-js
```

### 5. 修改HTML文件

在 `index.html` 中添加Supabase脚本：

```html
<!-- 在现有script标签之前添加 -->
<script type="module">
    import { initializeSystem } from './supabase-integration.js';
    
    document.addEventListener('DOMContentLoaded', async () => {
        console.log('DOM加载完成，初始化系统');
        await initializeSystem();
    });
</script>
```

### 6. 修改患者登录功能

在 `app.js` 中修改 `showPatientLogin` 函数：

```javascript
async function showPatientLogin() {
    const content = `
        <h2>患者登录</h2>
        <form id="patientLoginForm">
            <div class="form-group">
                <label>手机号</label>
                <input type="tel" id="patientPhone" required pattern="[0-9]{11}" placeholder="请输入11位手机号">
            </div>
            <button type="submit" class="btn-submit">查询</button>
        </form>
    `;
    system.showModal(content);

    setTimeout(() => {
        const form = document.getElementById('patientLoginForm');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const phone = document.getElementById('patientPhone').value;
                
                try {
                    const patient = await system.getPatientByPhone(phone);
                    
                    if (!patient) {
                        alert('未找到该手机号的患者信息，请检查后重试。');
                        return;
                    }
                    
                    showPatientSchedule(patient);
                } catch (error) {
                    alert('登录失败：' + error.message);
                }
            });
        }
    }, 100);
}
```

### 7. 修改技师通知功能

在 `app.js` 中修改 `notifyPatient` 函数：

```javascript
async function notifyPatient(scheduleId) {
    const schedule = system.schedules.find(s => s.id === scheduleId);
    const patient = system.patients.find(p => p.id === schedule.patientId);
    
    const communication = {
        id: system.generateId('C'),
        patientId: patient.id,
        patientName: patient.name,
        patientPhone: patient.phone,
        content: '治疗请准备',
        type: '治疗通知',
        sender: '技师',
        creationDate: new Date().toISOString().split('T')[0]
    };
    
    try {
        await system.addCommunication(communication);
        alert(`已发送治疗通知给患者 ${patient.name}\n手机号：${patient.phone}\n\n${communication.content}`);
        playVoiceNotification(`${patient.name}，治疗请准备`);
        system.closeModal();
        showPlanExecution();
    } catch (error) {
        alert('发送通知失败：' + error.message);
    }
}
```

## 📋 功能特性

### ✅ 已实现功能

1. **多设备数据同步**
   - 所有数据存储在Supabase云端
   - 多设备实时同步
   - 支持离线缓存

2. **实时通知**
   - 技师发送通知后，患者立即收到
   - 自动播放语音提示
   - 红色字体显示通知

3. **用户认证**
   - 支持手机号登录
   - 自动注册新用户
   - 角色权限管理

4. **数据持久化**
   - 自动保存到Supabase
   - 本地缓存支持离线使用
   - 自动同步机制

## 📊 数据库表结构

### patients（患者表）
- id: 患者ID
- name: 姓名
- gender: 性别
- age: 年龄
- phone: 手机号（唯一）
- diagnosis: 诊断
- radiotherapy_site: 放疗部位
- registration_date: 登记日期
- status: 状态
- created_at: 创建时间
- updated_at: 更新时间

### plans（治疗计划表）
- id: 计划ID
- patient_id: 患者ID（外键）
- target_area: 靶区
- total_dose: 总剂量
- fraction_dose: 分割剂量
- total_fractions: 总次数
- status: 状态
- created_at: 创建时间
- updated_at: 更新时间

### schedules（排程表）
- id: 排程ID
- patient_id: 患者ID（外键）
- plan_id: 计划ID（外键）
- start_date: 开始日期
- total_fractions: 总次数
- completed_fractions: 已完成次数
- include_weekend: 是否包含周末
- created_at: 创建时间
- updated_at: 更新时间

### communications（治疗通知表）
- id: 通知ID
- patient_id: 患者ID（外键）
- patient_name: 患者姓名
- patient_phone: 患者手机号
- content: 通知内容
- type: 通知类型
- sender: 发送者
- creation_date: 创建日期
- created_at: 创建时间

## 🔒 安全性

### 行级安全（RLS）
- 所有表都启用了行级安全
- 当前策略允许所有用户读写（开发环境）
- 生产环境需要更严格的权限控制

### 数据加密
- 所有通信通过HTTPS
- 密码使用bcrypt加密
- 敏感数据建议加密存储

## 📱 移动端访问

### WiFi访问
- 连接医院WiFi
- 访问局域网IP或域名
- 正常使用所有功能

### 移动数据访问
- 访问公网域名
- 需要配置公网访问
- 支持所有功能

## 🚨 故障排除

### 问题1：无法连接Supabase
- 检查网络连接
- 验证API密钥是否正确
- 查看浏览器控制台错误

### 问题2：数据不同步
- 检查实时订阅是否正常
- 刷新页面重新连接
- 查看Supabase日志

### 问题3：通知不显示
- 检查患者ID是否匹配
- 确认通知表有数据
- 查看浏览器控制台

## 📞 技术支持

- Supabase文档：https://supabase.com/docs
- 问题反馈：在项目GitHub提交Issue
- 社区支持：Supabase Discord社区

## 📝 更新日志

### v1.0.0 (2025-03-27)
- 初始版本
- 集成Supabase
- 实现实时同步
- 支持多设备访问