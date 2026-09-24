// Hak akses menu CMS per role. Samakan dengan middleware di sekuritas-api/routes/api.php.
//   super_admin : semua menu + hapus produk/artikel/event
//   admin       : semua menu, tanpa hapus
//   admin_ops   : dashboard, KYC, nasabah, produk & NAB, transaksi
//   finance     : dashboard, transaksi, laporan

export const STAFF_ROLES = ['super_admin', 'admin', 'admin_ops', 'finance'] as const

export const ROLE_LABELS: Record<string, string> = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  admin_ops: 'Operasional',
  finance: 'Finance',
}

// Prefix path → role yang boleh membuka. Path yang tidak terdaftar = semua staf.
const MENU_ACCESS: Record<string, string[]> = {
  '/kyc': ['super_admin', 'admin', 'admin_ops'],
  '/users': ['super_admin', 'admin', 'admin_ops'],
  '/products': ['super_admin', 'admin', 'admin_ops'],
  '/articles': ['super_admin', 'admin'],
  '/events': ['super_admin', 'admin'],
  '/reports': ['super_admin', 'admin', 'finance'],
}

export function canAccessPath(path: string, role?: string | null): boolean {
  if (!role || !(STAFF_ROLES as readonly string[]).includes(role)) return false
  const prefix = Object.keys(MENU_ACCESS).find((p) => path === p || path.startsWith(`${p}/`))
  return prefix ? MENU_ACCESS[prefix].includes(role) : true
}

export function usePermissions() {
  const authStore = useAuthStore()
  const role = computed(() => authStore.user?.role ?? null)

  return {
    role,
    roleLabel: computed(() => (role.value ? ROLE_LABELS[role.value] ?? role.value : '')),
    canAccess: (path: string) => canAccessPath(path, role.value),
    canDelete: computed(() => role.value === 'super_admin'),
  }
}
