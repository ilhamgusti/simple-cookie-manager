import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  srcDir: 'src',
  modules: ['@wxt-dev/module-svelte'],
  manifest: {
    name: 'Simple Cookie Manager',
    description: 'Manage cookies for the current website',
    permissions: [
      'cookies',           // Mengakses API cookies
      'activeTab',         // Mengakses tab aktif
      'storage'            // Menyimpan pengaturan lokal
    ],
    host_permissions: [
      '<all_urls>'         // Izin untuk mengakses cookie dari semua situs
    ],
    icons: {
      16: 'icon/16.png',
      32: 'icon/32.png',
      48: 'icon/48.png',
      96: 'icon/96.png',
      128: 'icon/128.png'
    }
  }
});
