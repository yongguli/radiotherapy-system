# 🚀 Supabase快速开始指南

## 📋 前置条件

- Node.js 已安装（v16+）
- npm 已安装
- 现代浏览器（Chrome/Firefox/Edge/Safari）
- 稳定的网络连接

## 🎯 第一步：创建Supabase项目

### 1.1 注册Supabase账号
1. 访问 https://supabase.com
2. 点击 "Start your project"
3. 使用GitHub账号注册或邮箱注册
4. 完成邮箱验证

### 1.2 创建新项目
1. 点击 "New Project"
2. 输入项目信息：
   - Name: `radiotherapy-system`
   - Database Password: 设置强密码（记住这个密码）
   - Region: 选择离你最近的区域
3. 点击 "Create new project"
4. 等待项目创建完成（约2分钟）

## 🗄️ 第二步：配置数据库

### 2.1 执行SQL脚本
1. 进入项目Dashboard
2. 点击左侧菜单 "SQL Editor"
3. 打开项目中的 `supabase-schema.sql` 文件
4. 复制所有SQL内容
5. 粘贴到SQL Editor中
6. 点击 "Run" 按钮执行
7. 确认所有表创建成功（应该看到4个表）

### 2.2 验证表结构
1. 点击 "Table Editor"
2. 确认看到以下表：
   - patients
   - plans
   - schedules
   - communications
3. 点击每个表，查看列是否正确

## 🔑 第三步：获取API密钥

### 3.1 获取Project URL和Anon Key
1. 点击左侧菜单 "Settings" > "API"
2. 找到以下信息：
   - Project URL: `https://xxxxx.supabase.co`
   - anon public key: `eyJhbGciOiJIUzI1NiIs...`
3. 复制这两个值

### 3.2 配置系统
1. 打开项目中的 `supabase-config.js` 文件
2. 替换以下内容：
   ```javascript
   const SUPABASE_CONFIG = {
       url: 'https://your-project.supabase.co',  // 替换为你的Project URL
       anonKey: 'your-anon-key-here'  // 替换为你的anon key
   };
   ```
3. 保存文件

## 📦 第四步：安装依赖

### 4.1 安装Node.js依赖
在项目根目录执行：
```bash
npm install
```

### 4.2 验证安装
检查 `node_modules` 文件夹是否创建成功。

## 🧪 第五步：启动开发服务器

### 5.1 启动服务器
```bash
npm start
```

### 5.2 访问应用
1. 打开浏览器
2. 访问 http://localhost:3000
3. 应该看到角色选择界面

## 🧪 第六步：测试功能

### 6.1 测试患者登录
1. 点击 "患者" 角色
2. 点击 "登录查询"
3. 输入测试手机号：`13800138000`
4. 点击 "查询"
5. 应该看到患者信息

### 6.2 测试技师功能
1. 刷新页面，点击 "技师" 角色
2. 点击 "调用计划"
3. 点击任意患者卡片
4. 应该听到语音提示："张三，治疗请准备"
5. 查看弹窗确认信息

### 6.3 测试多设备同步
1. 在另一个浏览器窗口打开 http://localhost:3000
2. 选择 "患者" 角色
3. 登录相同手机号
4. 应该看到相同的患者信息
5. 在第一个窗口发送通知
6. 第二个窗口应该自动更新

## 📱 第七步：移动端测试

### 7.1 WiFi测试
1. 手机连接到电脑的WiFi
2. 在手机浏览器访问 http://192.168.1.100:3000（替换为你的电脑IP）
3. 测试所有功能

### 7.2 移动数据测试
1. 确保手机有网络连接
2. 访问公网域名（如果配置了）
3. 测试患者登录和通知功能

## 🚨 常见问题

### Q1: 执行SQL时报错
**A**: 检查SQL语法，确保没有语法错误
**B**: 逐个执行SQL语句，找到问题所在
**C**: 查看Supabase的日志信息

### Q2: 无法连接Supabase
**A**: 检查网络连接
**B**: 验证API密钥是否正确
**C**: 查看浏览器控制台错误信息

### Q3: 数据不同步
**A**: 刷新页面重新连接
**B**: 检查实时订阅是否正常
**C**: 查看Supabase Dashboard的实时日志

### Q4: 语音不播放
**A**: 检查浏览器是否支持Web Speech API
**B**: 确保没有静音
**C**: 查看浏览器控制台错误

## 📊 性能优化

### 减少数据库操作
- 使用批量查询
- 添加适当的索引
- 避免重复查询

### 优化实时同步
- 只订阅需要的数据
- 使用合理的过滤条件
- 及时取消不需要的订阅

## 🔒 安全建议

### 生产环境
1. 修改RLS策略，限制访问权限
2. 使用环境变量存储敏感信息
3. 启用HTTPS
4. 实现更严格的认证机制

### 数据备份
1. 定期备份Supabase数据
2. 使用Supabase的备份功能
3. 导出重要数据

## 📞 技术支持

- Supabase文档：https://supabase.com/docs
- GitHub Issues：在项目仓库提交问题
- 社区支持：Supabase Discord社区

## 🎉 完成！

恭喜！您已经成功集成了Supabase，现在可以：
- ✅ 多设备访问
- ✅ 实时数据同步
- ✅ 自动推送通知
- ✅ 手机端访问

开始使用您的放疗管理系统吧！