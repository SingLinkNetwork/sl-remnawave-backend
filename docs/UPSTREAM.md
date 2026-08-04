# Backend 上游基線

- 官方來源：[remnawave/backend](https://github.com/remnawave/backend)
- 已驗證 `main`：`1a80d12ff73f939604eb004f25ac39f94e29967b`
- 上游版本：`3.2.1`
- 本地同步 remote：`upstream`
- 內部私有 remote：`origin`

這個私有倉庫保留官方完整提交歷史；上游發布 workflow 在私有 mirror 中不會執行
Telegram、Docker Hub、R2 或官方 Panel 發布操作。內部 CI 只做可重現的 lint、Prisma
generate 和 build；上游 3.2.1 的既有 oxfmt drift 不在本次最小同步範圍內。

```bash
git fetch upstream main --tags
git diff --stat HEAD upstream/main
git log -1 --format='%H %s' upstream/main
```

同步時不直接 force-push；先更新 `develop`，通過 CI 和 staging migration，再以 PR
合併到 `main`。
