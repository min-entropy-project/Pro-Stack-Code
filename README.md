<<<<<<< HEAD
# Next.js 第三方登入完整教學 - 範例程式碼

這個 repository 包含了「第三方登入完整教學」的所有範例程式碼。每個分支對應一個教學章節，讓您可以輕鬆學習和實作。

## 如何使用

### 方法 1: Clone 特定分支

直接 clone 您想要學習的章節：

```bash
# 例如：clone OAuth 概念示範
git clone -b oauth-concepts https://github.com/min-entropy-project/Pro-Stack-Code.git
cd Pro-Stack-Code
npm install
npm run dev
```

### 方法 2: 切換分支學習

Clone 整個 repository 然後切換分支：

```bash
git clone https://github.com/min-entropy-project/Pro-Stack-Code.git
cd Pro-Stack-Code
git checkout oauth-concepts  # 切換到想要學習的章節
npm install
npm run dev
```

## 教學章節與分支對照

| 章節 | 分支名稱 | 說明 |
|------|---------|------|
| 基礎專案 | `main` | 基本的 Next.js 專案架構 |
| OAuth 2.0 概念 | `oauth-concepts` | OAuth 2.0 流程示範 |
| 環境準備 | `environment-setup` | 完整的環境設定 |
| NextAuth 設定 | `nextauth-setup` | NextAuth.js 基礎配置 |
| Google 登入 | `google-login` | Google OAuth 整合 |
| GitHub 登入 | `github-login` | GitHub OAuth 整合 |
| Facebook 登入 | `facebook-login` | Facebook Login 整合 |
| LINE 登入 | `line-login` | LINE Login 整合（含自訂 provider） |
| 登入頁面 | `login-page` | 完整美觀的登入頁面 |
| 進階功能 | `advanced` | 頁面保護、資料庫整合 |
| 疑難排解 | `troubleshooting` | 常見問題解決方案 |
| 最佳實踐 | `best-practices` | 生產環境配置 |

## 環境變數設定

每個分支都包含 `.env.example` 檔案，請複製並填入您的憑證：

```bash
cp .env.example .env.local
```

然後編輯 `.env.local` 填入您的 OAuth 憑證。

## 相關連結

- 📖 [完整教學文檔](https://prod-stack.com/docs/third-party-login)
- 🌐 [NextAuth.js 官方文件](https://next-auth.js.org/)
- 💡 [OAuth 2.0 規範](https://oauth.net/2/)

## 技術棧

- Next.js 16
- React 19
- NextAuth.js (Auth.js)
- TypeScript
- Tailwind CSS
- Prisma (進階章節)

## 授權

MIT License

---

由 [Pro Stack](https://prod-stack.com) 提供
=======
# Pro-Stack-Code
>>>>>>> 61128b7dbb99baa1523bc1541dfd979b7f51759d
