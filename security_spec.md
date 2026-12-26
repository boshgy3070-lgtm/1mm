# Security Specification — رحلة المهارات الرقمية (متوسطة ديجمة)

## 1. Data Invariants
1. Every submission must belong to an allowed class (`1م / أ` or `1م / ب`) and start with `status == 'in_progress'`.
2. Terminal State Lock: Once a submission's `status` becomes `'completed'`, non-admin clients cannot update or delete it under any circumstance.
3. Identity & Class Integrity: Students cannot rename themselves or transfer classes (`className`) after creation; only the authenticated teacher (`isAdmin()`) can transfer a student between `1م / أ` and `1م / ب`, delete a student with all her answers, or remove duplicate groups.
4. No Raw Answer Scraping: Only the authenticated teacher (`isAdmin()`) may execute `list` queries on `/submissions`. Public views (students and guests) may only read `/leaderboard`, which holds non-PII summary fields.
5. Relational Sync: Every write to `/leaderboard/{entryId}` must match the corresponding `/submissions/{entryId}` document atomically after the batch commits (`getAfter`).
6. Strict Boundaries: Every string field enforces `.size()`, every document ID enforces `^[a-zA-Z0-9_\-]+$`, and every timestamp matches `request.time`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Shadow Field Injection** on `/submissions` create with `isAdmin: true`. → `PERMISSION_DENIED` (`hasOnly`).
2. **Completed Answer Tampering**: Update `/submissions/{id}` when `existing().status == 'completed'` as a non-admin. → `PERMISSION_DENIED` (terminal state lock).
3. **Unauthorized Class Transfer**: Student updates `className` from `'1م / أ'` to `'1م / ب'`. → `PERMISSION_DENIED` (`className` immutable for non-admin).
4. **Unauthorized Deletion**: Non-admin attempts `delete` on `/submissions/{id}` or `/leaderboard/{id}`. → `PERMISSION_DENIED`.
5. **Unauthenticated List Scraping**: Non-admin runs `list` on `/submissions`. → `PERMISSION_DENIED`.
6. **Score Desync on Leaderboard**: Client writes `score: 85` to `/leaderboard/{id}` while `/submissions/{id}` has `score: 10`. → `PERMISSION_DENIED` (`getAfter` sync check).
7. **ID Poisoning**: Create submission with 300-character ID or invalid symbols. → `PERMISSION_DENIED` (`isValidId`).
8. **Value Poisoning**: `studentName` set to 500-character string or empty string. → `PERMISSION_DENIED` (size guard).
9. **Invalid Class Injection**: `className: '1م / ج'`. → `PERMISSION_DENIED` (enum check).
10. **Timestamp Spoofing**: Client sets `createdAt` or `updatedAt` to a past date. → `PERMISSION_DENIED` (`== request.time`).
11. **Unverified Admin Email Spoof**: Auth token contains `email: 'asab333asab@gmail.com'` with `email_verified: false`. → `PERMISSION_DENIED`.
12. **Unauthorized Settings Hijack**: Non-admin updates `/settings/school` teacher name. → `PERMISSION_DENIED` (`isAdmin()`).
