<template>
  <div class="space-y-6">
    <div>
      <h2 class="text-xl font-bold text-gray-900">Laporan</h2>
      <p class="text-sm text-gray-500 mt-0.5">Pilih laporan, atur filter, cek pratinjau, lalu unduh sebagai Excel atau CSV.</p>
    </div>

    <!-- Pilih laporan -->
    <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
      <button v-for="r in reports" :key="r.id"
        class="text-left rounded-xl border p-4 transition-all bg-white"
        :class="active.id === r.id ? 'border-transparent ring-2 shadow-sm' : 'border-gray-100 hover:border-gray-300'"
        :style="active.id === r.id ? 'box-shadow: 0 0 0 2px #1D5191' : ''"
        @click="select(r)">
        <p class="text-sm font-semibold text-gray-900">{{ r.title }}</p>
        <p class="text-xs text-gray-500 mt-1 leading-snug">{{ r.description }}</p>
      </button>
    </div>

    <!-- Filter -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <div class="flex flex-wrap items-end gap-3">
        <label v-if="active.dated" class="text-xs text-gray-500">
          Dari tanggal
          <input v-model="filters.date_from" type="date" class="input-field mt-1 w-40" />
        </label>
        <label v-if="active.dated" class="text-xs text-gray-500">
          Sampai tanggal
          <input v-model="filters.date_to" type="date" class="input-field mt-1 w-40" />
        </label>
        <label v-for="f in active.filters" :key="f.key" class="text-xs text-gray-500">
          {{ f.label }}
          <select v-model="filters[f.key]" class="input-field mt-1 w-48">
            <option value="">Semua</option>
            <option v-for="o in optionsFor(f)" :key="o.value" :value="o.value">{{ o.label }}</option>
          </select>
        </label>
        <button class="px-4 py-2.5 rounded-lg text-sm font-semibold border border-gray-200 text-gray-700 hover:bg-gray-50" @click="resetFilters">Reset</button>
        <div class="flex-1"></div>
        <button :disabled="downloading !== ''" class="btn-primary" @click="download('xlsx')">
          {{ downloading === 'xlsx' ? 'Mengunduh…' : 'Unduh Excel' }}
        </button>
        <button :disabled="downloading !== ''" class="px-4 py-2.5 rounded-lg text-sm font-semibold border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-60" @click="download('csv')">
          {{ downloading === 'csv' ? 'Mengunduh…' : 'Unduh CSV' }}
        </button>
      </div>
      <p v-if="error" class="mt-3 text-sm text-red-600">{{ error }}</p>
    </div>

    <!-- Pratinjau -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div class="px-5 py-3.5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2">
        <p class="text-sm font-semibold text-gray-900">Pratinjau {{ active.title }}</p>
        <p class="text-xs text-gray-500">
          {{ preview.total }} baris<span v-if="preview.total > preview.rows.length"> (menampilkan {{ preview.rows.length }} teratas)</span>
          <template v-if="summaryText"> · {{ summaryText }}</template>
        </p>
      </div>
      <div v-if="loading" class="p-8 text-center text-sm text-gray-400">Memuat…</div>
      <div v-else-if="!preview.rows.length" class="p-10 text-center text-sm text-gray-400">Tidak ada data untuk filter ini.</div>
      <div v-else class="overflow-x-auto">
        <table class="w-full text-xs">
          <thead>
            <tr class="bg-gray-50">
              <th v-for="h in preview.headers" :key="h" class="text-left px-4 py-2.5 font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{{ h }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr v-for="(row, i) in preview.rows" :key="i" class="hover:bg-gray-50">
              <td v-for="(cell, j) in row" :key="j" class="px-4 py-2 text-gray-700 whitespace-nowrap" :class="typeof cell === 'number' ? 'text-right tabular-nums' : ''">
                {{ fmt(cell) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const config = useRuntimeConfig()
const authStore = useAuthStore()

type Filter = { key: string; label: string; options?: { value: string; label: string }[]; products?: boolean }
type Report = { id: string; title: string; description: string; dated: boolean; filters: Filter[] }

const productFilter: Filter = { key: 'fund_id', label: 'Produk', products: true }
const reports: Report[] = [
  {
    id: 'transactions', title: 'Transaksi', description: 'Pembelian & penjualan per tanggal.', dated: true,
    filters: [
      { key: 'status', label: 'Status', options: [
        { value: 'pending', label: 'Menunggu Bayar' }, { value: 'paid', label: 'Dibayar (siap S-INVEST)' },
        { value: 'completed', label: 'Selesai' }, { value: 'failed', label: 'Gagal' }] },
      { key: 'type', label: 'Jenis', options: [{ value: 'subscription', label: 'Pembelian' }, { value: 'redemption', label: 'Penjualan' }] },
      productFilter,
    ],
  },
  {
    id: 'kyc', title: 'KYC', description: 'Pengajuan, status verifikasi, SID & IFUA.', dated: true,
    filters: [{ key: 'status', label: 'Status KYC', options: [
      { value: 'pending', label: 'Menunggu Review' }, { value: 'approved', label: 'Disetujui' }, { value: 'rejected', label: 'Ditolak' }] }],
  },
  { id: 'aum', title: 'AUM', description: 'Dana kelolaan & jumlah investor per produk.', dated: false, filters: [productFilter] },
  {
    id: 'users', title: 'Nasabah', description: 'Data nasabah, status KYC/SID, nilai portofolio.', dated: true,
    filters: [{ key: 'kyc_status', label: 'Status KYC', options: [
      { value: 'none', label: 'Belum KYC' }, { value: 'pending', label: 'Menunggu Review' },
      { value: 'approved', label: 'Disetujui' }, { value: 'rejected', label: 'Ditolak' }] }],
  },
  { id: 'nav', title: 'NAB', description: 'Riwayat NAB/unit harian per produk.', dated: true, filters: [productFilter] },
]

const iso = (d: Date) => d.toISOString().split('T')[0]
const now = new Date()
const defaultRange = () => ({ date_from: iso(new Date(now.getFullYear(), now.getMonth(), 1)), date_to: iso(now) })

const active = ref<Report>(reports[0])
const filters = reactive<Record<string, string>>({ ...defaultRange() })
const preview = ref<{ headers: string[]; rows: any[][]; total: number; summary: Record<string, number> }>({ headers: [], rows: [], total: 0, summary: {} })
const loading = ref(false)
const downloading = ref('')
const error = ref('')
const products = ref<{ value: string; label: string }[]>([])

const headers = () => ({ Authorization: `Bearer ${authStore.token}` })
const query = (format: string) => {
  const p = new URLSearchParams({ format })
  const keys = [...(active.value.dated ? ['date_from', 'date_to'] : []), ...active.value.filters.map((f) => f.key)]
  keys.forEach((k) => filters[k] && p.set(k, filters[k]))
  return `${config.public.apiBase}/reports/${active.value.id}?${p}`
}

const optionsFor = (f: Filter) => (f.products ? products.value : f.options ?? [])
const fmt = (v: any) => (typeof v === 'number' ? v.toLocaleString('id-ID', { maximumFractionDigits: 4 }) : v ?? '-')
const summaryText = computed(() => {
  const s = preview.value.summary || {}
  if (s.total_nominal !== undefined) return `Total nominal Rp ${Math.round(s.total_nominal).toLocaleString('id-ID')}`
  if (s.total_aum_platform !== undefined) return `AUM platform Rp ${Math.round(s.total_aum_platform).toLocaleString('id-ID')}`
  return ''
})

async function loadPreview() {
  loading.value = true
  error.value = ''
  try {
    const res = await $fetch<any>(query('json'), { headers: headers() })
    preview.value = { headers: res.headers, rows: res.rows, total: res.total, summary: res.summary ?? {} }
  } catch (e: any) {
    preview.value = { headers: [], rows: [], total: 0, summary: {} }
    error.value = e?.data?.message || 'Gagal memuat pratinjau laporan.'
  } finally {
    loading.value = false
  }
}

async function download(format: 'xlsx' | 'csv') {
  downloading.value = format
  error.value = ''
  try {
    const res = await fetch(query(format), { headers: headers() })
    if (!res.ok) throw new Error((await res.json().catch(() => ({})))?.message || 'Gagal mengunduh laporan.')
    const name = /filename="?([^";]+)"?/.exec(res.headers.get('Content-Disposition') || '')?.[1] || `laporan-${active.value.id}.${format}`
    const url = URL.createObjectURL(await res.blob())
    const a = document.createElement('a')
    a.href = url
    a.download = name
    document.body.appendChild(a) // perlu di DOM agar jalan di browser ponsel
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  } catch (e: any) {
    error.value = e?.message || 'Gagal mengunduh laporan.'
  } finally {
    downloading.value = ''
  }
}

function resetFilters() {
  Object.keys(filters).forEach((k) => delete filters[k])
  Object.assign(filters, defaultRange())
}

function select(r: Report) {
  active.value = r
}

// Pratinjau diperbarui otomatis saat laporan atau filter berubah
watch([active, () => ({ ...filters })], loadPreview, { deep: true })

onMounted(async () => {
  loadPreview()
  try {
    // Daftar produk dari API publik (role finance tidak punya akses menu Products)
    const base = String(config.public.apiBase).replace(/\/cms\/?$/, '')
    const res = await $fetch<any>(`${base}/products`, { params: { per_page: 100 } })
    products.value = (res?.data?.data ?? res?.data ?? []).map((p: any) => ({ value: String(p.id), label: p.name }))
  } catch {
    products.value = []
  }
})
</script>
