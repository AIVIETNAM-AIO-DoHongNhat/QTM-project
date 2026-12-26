export type Level = 1 | 2 | 3
export const levelText: Record<Level, string> = { 1: 'chỉ đọc', 2: 'đọc và sửa', 3: 'toàn quyền' }

/** Qua mạng áp cả hai lớp, lấy mức chặt hơn. Đăng nhập trực tiếp chỉ áp NTFS. */
export const effective = (share: Level, ntfs: Level) => ({
  network: Math.min(share, ntfs) as Level,
  local: ntfs,
})
