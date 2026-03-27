# 部署到Vercel指南

## 🚀 部署到Vercel（推荐）

### 为什么选择Vercel？
- ✅ 完全免费
- ✅ 自动HTTPS
- ✅ 全球CDN加速
- ✅ 自动部署
- ✅ 支持Supabase集成
- ✅ 无需配置服务器

## 📋 部署步骤

### 步骤1：安装Vercel CLI

```bash
npm install -g vercel
```

### 步骤2：登录Vercel

```bash
vercel login
```

按照提示完成登录（需要GitHub账号）

### 步骤3：部署项目

在项目根目录执行：

```bash
vercel
```

按照提示操作：
1. ? Set up and deploy “~/h5yans”? [Y/n] → 输入 `Y`
2. ? Which scope do you want to deploy to? → 选择你的账号
3. ? Link to existing project? [y/N] → 输入 `N`
4. ? What's your project's name? → 输入 `radiotherapy-system`
5. ? In which directory is your code located? → 按回车（当前目录）
6. ? Want to modify these settings? [y/N] → 输入 `N`

等待部署完成（约1-2分钟）

### 步骤4：获取公网地址

部署成功后，会显示：
```
✅ Production: https://radiotherapy-system.vercel.app
```

这个地址就是公网访问地址！

## 📱 手机访问

### 使用移动网络访问：
```
https://radiotherapy-system.vercel.app
```

### 使用WiFi访问：
```
https://radiotherapy-system.vercel.app
```

## 🔧 配置说明

### Vercel会自动处理：
- ✅ HTTPS证书
- ✅ 静态文件托管
- ✅ CDN加速
- ✅ 自动部署

### Supabase配置：
- ✅ 前端代码中的Supabase配置保持不变
- ✅ Supabase API支持跨域访问
- ✅ 数据存储在云端，任何设备都可以访问

## 📊 访问方式对比

| 方式 | 地址 | 网络 |
|------|------|------|
| 局域网访问 | http://192.168.0.101:3000 | 同一WiFi |
| 公网访问 | https://radiotherapy-system.vercel.app | 任何网络 |
| 移动网络 | https://radiotherapy-system.vercel.app | 4G/5G |

## 🎯 部署后的优势

### 1. 任何网络都可以访问
- ✅ WiFi
- ✅ 4G
- ✅ 5G
- ✅ 有线网络

### 2. 全球加速
- ✅ CDN节点遍布全球
- ✅ 访问速度快
- ✅ 自动优化

### 3. 安全可靠
- ✅ HTTPS加密
- ✅ 自动备份
- ✅ 高可用性

### 4. 免费额度
- ✅ 100GB带宽/月
- ✅ 无限次部署
- ✅ 无限项目

## 🚨 注意事项

### 1. 环境变量
如果需要环境变量，在Vercel Dashboard配置：
1. 进入项目设置
2. 点击 "Environment Variables"
3. 添加环境变量

### 2. 自定义域名
如果需要自定义域名：
1. 在Vercel Dashboard添加域名
2. 配置DNS记录
3. 等待SSL证书生成

### 3. 更新部署
修改代码后，重新执行：
```bash
vercel --prod
```

## 📞 常见问题

### Q1: 部署失败怎么办？
A: 检查网络连接，重新执行 `vercel` 命令

### Q2: 如何更新部署？
A: 修改代码后，执行 `vercel --prod`

### Q3: 可以删除部署吗？
A: 在Vercel Dashboard中删除项目即可

### Q4: 有流量限制吗？
A: 免费版100GB带宽/月，足够使用

## 🎉 完成！

部署完成后，您就可以：
- ✅ 在任何设备上访问
- ✅ 使用移动网络访问
- ✅ 分享给其他人使用
- ✅ 享受全球CDN加速