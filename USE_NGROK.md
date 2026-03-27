# 使用ngrok临时公网访问

## 🚀 使用ngrok（临时测试）

### 为什么选择ngrok？
- ✅ 快速设置（1分钟）
- ✅ 无需部署
- ✅ 适合临时测试
- ⚠️ 每次重启URL会变化
- ⚠️ 免费版有限制

## 📋 安装步骤

### 步骤1：下载ngrok

1. 访问 https://ngrok.com/download
2. 下载Windows版本
3. 解压到任意目录

### 步骤2：注册ngrok账号

1. 访问 https://ngrok.com/signup
2. 注册免费账号
3. 获取authtoken

### 步骤3：配置ngrok

打开命令行，执行：
```bash
ngrok config add-authtoken YOUR_AUTH_TOKEN
```

替换 `YOUR_AUTH_TOKEN` 为你的实际token

## 🚀 使用步骤

### 步骤1：启动本地服务器

```bash
python -m http.server 3000 --bind 192.168.0.101
```

### 步骤2：启动ngrok

在新的命令行窗口执行：
```bash
ngrok http 3000
```

### 步骤3：获取公网地址

ngrok会显示：
```
Forwarding  https://xxxx-xx-xx-xx-xx.ngrok-free.app -> http://localhost:3000
```

复制这个URL：
```
https://xxxx-xx-xx-xx.ngrok-free.app
```

## 📱 手机访问

### 使用移动网络访问：
```
https://xxxx-xx-xx-xx.ngrok-free.app
```

替换 `xxxx-xx-xx-xx` 为ngrok显示的实际地址

## 🔧 注意事项

### 1. URL会变化
- 每次重启ngrok，URL会变化
- 需要重新复制新URL
- 不适合长期使用

### 2. 免费版限制
- 每月1GB流量
- 连接数限制
- 速度限制

### 3. 安全性
- 公网可访问
- 建议添加认证
- 注意数据安全

## 🎯 使用场景

### 适合：
- ✅ 临时测试
- ✅ 演示功能
- ✅ 快速验证

### 不适合：
- ❌ 长期使用
- ❌ 生产环境
- ❌ 高流量场景

## 📊 访问方式对比

| 方式 | URL | 有效期 |
|------|-----|--------|
| ngrok | https://xxxx.ngrok-free.app | 临时 |
| Vercel | https://radiotherapy-system.vercel.app | 永久 |

## 🎉 完成！

现在您可以在手机上使用移动网络访问了！