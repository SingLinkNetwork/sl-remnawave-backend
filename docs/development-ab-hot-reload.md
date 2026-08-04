# Backend 的 Development、Production、A/B 與 HMR

## 3W

### What

- **Development**：Rspack watch 重新編譯 API、processor 與 scheduler；資料庫使用隔離環境。
- **Production**：固定版本 image，migration、healthcheck、backup 與回滾均受控。
- **A/B**：兩個完整的 staging／release 候選，不共用未驗證 schema 的 production DB。

### Why

Backend 不只是前端頁面；CQRS command、BullMQ/queue、scheduler、Prisma migration 與
Valkey 狀態必須一起驗證。僅看到 API 200 或 HMR 刷新，不能證明資料一致性與 worker
正常。

### Where

```text
feature/* → develop → isolated DB/Valkey staging → main + immutable image
                  └─ A/B：candidate migration → health/smoke → release → rollback backup
```

## 驗證閘門

1. Development 使用獨立 PostgreSQL、Valkey、API secret 與測試資料。
2. 先執行 `npm run check`、`npm run build` 與 `npm run migrate:generate`。
3. Production 更新前建立 PostgreSQL backup，執行 migration 並確認 API、processor、
   scheduler、queue 和 metrics health。
4. migration 不可逆時，不直接把 image 降回舊版；使用已驗證 backup 與相容版本恢復。

```bash
npm run check
npm run build
npm run migrate:generate
```
