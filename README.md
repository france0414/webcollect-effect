# webcollect-effect

WebCollect 前端互動效果對照網站（SEO 優先版）。

## 結構

- `index.html`：對照表首頁
- `styles.css`：樣式
- `app.js`：效果資料與篩選邏輯
- `cases/`：未來公開案例區（每個案一個 markdown）

## 本機預覽

```bash
python3 -m http.server 6048
```

打開 <http://localhost:6048>

## Vercel 部署

1. Import GitHub repo
2. Framework Preset: `Other`
3. Root Directory: `/`（預設）
4. Deploy

## 維護規則（SEO 優先）

- 核心內容必須先在 HTML 中可見可索引
- 動畫只優先使用 `transform/opacity`
- 所有 heavy effect 都要有 `prefers-reduced-motion` 降階
- 效果不得遮蔽主 CTA 與主文案
