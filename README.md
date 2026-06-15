# 題庫測驗網

線上題庫測驗、AI 詳解錯題、家教媒合、師資戰力榜、微課程與二手書商城的高保真前端原型。純前端（React + Tailwind，透過 CDN 載入，免建置）。

## 線上預覽

啟用 GitHub Pages 後，網站會是響應式（RWD）的，桌機、平板、手機皆會自動切換版面。

各頁面皆可直接分享連結，例如：

- 首頁：`/#/home`
- 測驗作答：`/#/quiz`
- AI 詳解·錯題：`/#/ai-explain`
- 家教媒合：`/#/tutor`
- 師資戰力榜：`/#/teacher`
- 微課程商城：`/#/courses`
- 二手商城：`/#/marketplace`
- 排行·對戰：`/#/social`
- 付費方案：`/#/pricing`
- 購物車：`/#/cart`

## 部署到 GitHub Pages

1. 將此專案推送到 GitHub repository。
2. 到 repository 的 **Settings → Pages**。
3. **Source** 選擇 `Deploy from a branch`，Branch 選擇 `main`（或預設分支）、資料夾選擇 `/ (root)`，儲存。
4. 等待數分鐘後，網站會發布在 `https://<你的帳號>.github.io/<repository名稱>/`，即可分享給他人連結瀏覽。

## 本機預覽

純靜態檔案，使用任何本機伺服器開啟 `index.html` 即可，例如：

```bash
npx serve .
# 或
python3 -m http.server
```

## 專案結構

- `index.html` — 進入頁面，載入 React／Tailwind 與下方腳本
- `app-hifi/` — 高保真原型原始碼（UI 元件、各功能頁面、路由 shell）
- `screens/`、`styles/`、`題庫測驗網-線框原型.html` — 早期線框原型，保留供參考
