# Rollback procedure
- **Preview (student-hub-2.0)**: `git revert <commit>` on the branch, push; Vercel redeploys the preview automatically. Or `git reset --hard <good-sha> && git push --force-with-lease`.
- **Production (main)**: production runs commit 8e02ac3 and has NOT been touched. If a promotion later goes wrong: `git checkout main && git revert <merge-commit> && git push` — no force-push needed.
- **Data**: every write cycle on this branch took a backup first (`sh/bk/<file>-<timestamp>` in central storage). Restores are done by posting the backup payload back through the same API; backups were only deleted after the restore was verified against a pre-test snapshot.
- **Secrets**: none were rotated or introduced; the Web3Forms fallback keeps working if `WEB3FORMS_KEY` is never set.
