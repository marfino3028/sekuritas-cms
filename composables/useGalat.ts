// Galat API ditampilkan apa adanya. Sebelumnya beberapa halaman menampilkan data karangan atau
// menandai "berhasil" saat server menolak, sehingga layar tidak sama dengan isi database.
export function pesanGalat(e: any, bawaan: string): string {
  const status = e?.response?.status ?? e?.statusCode
  if (status === 401) {
    useAuthStore().clearAuth()
    navigateTo('/login')
    return 'Sesi masuk sudah habis. Silakan masuk lagi.'
  }
  const rinci = e?.data?.errors ? (Object.values(e.data.errors)[0] as string[])?.[0] : ''
  return rinci || e?.data?.message || bawaan
}
