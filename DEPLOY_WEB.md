# Vercel网页部署指南

## 🌐 使用Vercel网页部署（无需命令行）

### 为什么选择网页部署？
- ✅ 无需命令行
- ✅ 无需安装CLI
- ✅ 操作简单
- ✅ 适合Windows权限问题

## 📋 部署步骤

### 步骤1：准备项目文件

确保项目包含以下文件：
- ✅ index.html
- ✅ app.js
- ✅ style.css
- ✅ supabase-config.js
- ✅ supabase-client.js
- ✅ supabase-auth.js
- ✅ supabase-integration.js
- ✅ package.json

### 步骤2：注册Vercel账号

1. 访问 https://vercel.com
2. 点击 "Sign Up"
3. 使用以下方式之一注册：
   - GitHub账号（推荐）
   - GitLab账号
   - Bitbucket账号
   - 邮箱注册

### 步骤3：创建新项目

1. 登录后，点击 "Add New Project"
2. 或者点击 "New Project" 按钮

### 步骤4：导入项目

#### 方法A：从GitHub导入（推荐）

1. 将项目上传到GitHub
2. 在Vercel点击 "Import Git Repository"
3. 选择你的GitHub仓库
4. 点击 "Import"

#### 方法B：手动上传（无Git）

1. 点击 "Upload a Project"
2. 将项目文件夹拖拽到上传区域
3. 等待上传完成

### 步骤5：配置项目

#### Framework Preset：
- 选择 "Other"
- 或者留空（自动检测）

#### Build and Output Settings：
- Build Command: 留空
- Output Directory: `./`（当前目录）

#### Environment Variables：
- 不需要添加（Supabase配置在代码中）

### 步骤6：部署

1. 点击 "Deploy" 按钮
2. 等待部署完成（1-2分钟）
3. 部署成功后会显示：
   ```
   ✅ Production: https://radiotherapy-system.vercel.app
   ```

## 📱 部署后访问

### 公网地址：
```
https://radiotherapy-system.vercel.app
```

### 支持的网络：
- ✅ WiFi
- ✅ 4G
- ✅ 5G
- ✅ 任何网络

## 🔧 更新部署

### 方法1：通过Git更新（推荐）

1. 修改代码
2. 提交到GitHub
3. Vercel自动检测并重新部署

### 方法2：通过Vercel Dashboard更新

1. 进入Vercel Dashboard
2. 选择项目
3. 点击 "Redeploy"
4. 等待部署完成

## 📋 GitHub上传步骤（如果使用方法A）

### 步骤1：初始化Git仓库

```bash
git init
git add .
git commit -m "Initial commit"
```

### 步骤2：创建GitHub仓库

1. 访问 https://github.com/new
2. 输入仓库名称：`radiotherapy-system`
3. 点击 "Create repository"

### 步骤3：推送到GitHub

```bash
git remote add origin https://github.com/your-username/radiotherapy-system.git
git branch -M main
git push -u origin main
```

### 步骤4：在Vercel导入

1. 在Vercel点击 "Import Git Repository"
2. 选择 `radiotherapy-system` 仓库
3. 点击 "Import"

## 🎯 快速开始

### 最简单的方式：

1. 访问 https://vercel.com
2. 注册/登录账号
3. 点击 "New Project"
4. 将项目文件夹拖拽到浏览器
5. 等待部署完成
6. 获取公网地址

## 📞 常见问题

### Q1: 部署失败怎么办？
A: 检查项目文件是否完整，重新上传

### Q2: 如何更新部署？
A: 修改代码后，在Vercel Dashboard点击 "Redeploy"

### Q3: 可以自定义域名吗？
A: 可以，在Vercel Dashboard添加域名并配置DNS

### Q4: 有流量限制吗？
A: 免费版100GB带宽/月，足够使用

## 🎉 完成！

部署完成后，您就可以：
- ✅ 在任何设备上访问
- ✅ 使用移动网络访问
- ✅ 分享给其他人使用
- ✅ 享受全球CDN加速