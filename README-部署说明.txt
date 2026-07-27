Vercel 部署版（npm）

1. 将本文件夹中的全部文件上传到 GitHub 仓库根目录。
2. GitHub 首页应直接看到 app、lib、package.json、next.config.mjs。
3. 在 Vercel 导入该仓库。
4. Framework Preset 选择 Next.js。
5. Root Directory、Build Command、Output Directory、Install Command 全部保持默认/留空。
6. 点击 Deploy。

此版本已移除 pnpm-lock.yaml，Vercel 会改用 npm，避免 pnpm 10 忽略 sharp 构建脚本的问题。
