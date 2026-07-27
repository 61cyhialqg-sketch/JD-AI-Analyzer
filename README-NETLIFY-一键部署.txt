Netlify 部署说明

1. 把本文件夹中的全部内容上传到一个新的 GitHub 仓库。
   GitHub 仓库首页必须直接看到：app、lib、package.json、netlify.toml。
2. 打开 https://app.netlify.com/ 并登录。
3. 选择 Add new project / Import an existing project。
4. 连接 GitHub，选择刚刚的仓库。
5. Netlify 会读取 netlify.toml：
   Build command: npm run build
   Publish directory: .next
6. 点击 Deploy。

前端上线后，分析按钮仍需连接后端。
在 Netlify 项目设置中新增环境变量：
NEXT_PUBLIC_API_BASE_URL=https://你的后端公网地址
然后重新部署。
