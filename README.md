# 毛孩子日记 - 宠物管理小程序

## 快速开始

### 1. 注册微信小程序账号
1. 访问 https://mp.weixin.qq.com 注册小程序账号
2. 获取 AppID（在开发管理 -> 开发设置中）

### 2. 下载微信开发者工具
1. 访问 https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html
2. 下载并安装稳定版

### 3. 导入项目
1. 打开微信开发者工具
2. 选择「导入项目」
3. 项目目录选择 `E:\dogwebui`
4. AppID 填写你注册的小程序 AppID
5. 点击「导入」

### 4. 开通云开发
1. 在开发者工具中，点击左上角「云开发」按钮
2. 开通云开发环境（免费额度足够 MVP 使用）
3. 记录云开发环境 ID

### 5. 创建云数据库集合
在云开发控制台 -> 数据库中，创建以下集合：
- `pets` - 宠物信息
- `health_records` - 健康记录
- `checkins` - 打卡记录

### 6. 部署云函数
1. 右键点击 `cloudfunctions` 目录下的每个云函数文件夹
2. 选择「上传并部署：云端安装依赖」

### 7. 修改云开发环境 ID
编辑 `miniprogram/app.js`，将 `env` 改为你的云开发环境 ID：
```javascript
wx.cloud.init({
  env: 'your-env-id', // 替换为你的环境 ID
  traceUser: true,
})
```

## 项目结构

```
dogwebui/
├── miniprogram/              # 小程序前端代码
│   ├── pages/
│   │   ├── index/            # 首页
│   │   ├── pets/             # 宠物列表
│   │   ├── pet-detail/       # 宠物详情
│   │   ├── add-pet/          # 添加宠物
│   │   └── add-record/       # 添加记录
│   ├── app.js                # 应用入口
│   ├── app.json              # 应用配置
│   └── app.wxss              # 全局样式
├── cloudfunctions/           # 云函数
│   ├── getPets/              # 获取宠物列表
│   ├── getPetDetail/         # 获取宠物详情
│   ├── addPet/               # 添加宠物
│   ├── addHealthRecord/      # 添加健康记录
│   ├── addCheckIn/           # 添加打卡
│   └── deleteRecord/         # 删除记录
└── project.config.json       # 项目配置
```

## 功能说明

### MVP 功能
- ✅ 添加宠物（名字、品种、生日、到家日）
- ✅ 查看宠物列表
- ✅ 查看宠物详情
- ✅ 添加健康记录（体重、饮食、排便、体检）
- ✅ 添加打卡记录（遛弯、喂饭、洗澡）
- ✅ 删除记录

### 待开发功能
- 📝 编辑宠物信息
- 📝 数据统计图表
- 📝 驱虫提醒
- 📝 图片上传
- 📝 社区分享

## 多人协作

### 使用 GitHub 协作
1. 在 GitHub 上创建仓库
2. 两人各自 clone 项目
3. 开发后 push 合并代码

```bash
git init
git add .
git commit -m "初始化项目"
git remote add origin https://github.com/yourusername/dogwebui.git
git push -u origin main
```

## 注意事项

1. **云开发环境**：两人需要使用同一个云开发环境 ID 才能共享数据
2. **AppID**：需要替换为真实的小程序 AppID
3. **图片资源**：需要自行添加 tabbar 图标（见 images 目录）

## 联系方式

如有问题，请联系小月或小夏~
