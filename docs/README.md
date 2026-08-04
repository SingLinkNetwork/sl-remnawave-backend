# SingLink Backend 私有開發文檔

本倉庫以官方 `remnawave/backend` 完整 Git 歷史為基線，與 Panel 私有倉庫分開管理。
只增加企業內部的 docs、CI 與分支規則，不改變 Remnawave API、CQRS、queue、Prisma
或資料模型的產品行為。

## 本地 Development

Backend 的 HMR 是 Rspack watch，不是把 Production 容器熱替換：

```bash
npm ci
npm run migrate:generate
npm run dev
npm run dev:worker
npm run dev:scheduler
```

Development 必須使用隔離 PostgreSQL、Valkey 與測試密鑰。Production 使用固定版本的
容器、先備份再 migration，並在獨立 staging 驗證 API、worker、scheduler、queue 與
資料庫健康後才切換。

## 分支

| 分支                   | 用途                           |
| ---------------------- | ------------------------------ |
| `main`                 | 官方上游同步的 production 基線 |
| `develop`              | 內部整合與 staging             |
| `agent/*`、`feature/*` | PR 變更                        |

## 相關文檔

- [上游基線](UPSTREAM.md)
- [Development／Production／A-B／HMR](development-ab-hot-reload.md)
- 上游資料庫與啟動流程：[DEVELOPMENT.md](../DEVELOPMENT.md)
