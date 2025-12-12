export default defineBackground(() => {
  console.log('Simple Cookie Manager Background Script Started!', { id: browser.runtime.id });

  // Handler untuk pesan dari popup
  browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('Received message:', message);

    // Fungsi untuk mendapatkan cookie dari tab aktif
    const getCookies = async () => {
      try {
        // Dapatkan tab aktif
        const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
        
        if (!tab || !tab.url) {
          throw new Error('Tidak ada tab aktif atau URL tidak tersedia');
        }

        // Dapatkan URL untuk pencarian cookie
        const url = new URL(tab.url);
        const domain = url.hostname;

        // Dapatkan semua cookie untuk domain tersebut
        const cookies = await browser.cookies.getAll({
          domain: domain
        });

        return cookies;
      } catch (error) {
        console.error('Error getting cookies:', error);
        throw error;
      }
    };

    // Fungsi untuk menambah atau mengupdate cookie
    const setCookie = async (cookieData: any) => {
      try {
        // Validasi data cookie
        if (!cookieData.name || !cookieData.value || !cookieData.domain) {
          throw new Error('Nama, nilai, dan domain cookie harus diisi');
        }

        // Dapatkan tab aktif untuk URL
        const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
        
        if (!tab || !tab.url) {
          throw new Error('Tidak ada tab aktif atau URL tidak tersedia');
        }

        // Buat URL untuk cookie
        const protocol = cookieData.secure ? 'https' : 'http';
        const cookieUrl = `${protocol}://${cookieData.domain}${cookieData.path || '/'}`;

        // Set cookie
        const result = await browser.cookies.set({
          url: cookieUrl,
          name: cookieData.name,
          value: cookieData.value,
          domain: cookieData.domain,
          path: cookieData.path || '/',
          secure: cookieData.secure || false,
          httpOnly: cookieData.httpOnly || false,
          sameSite: cookieData.sameSite || 'lax',
          expirationDate: cookieData.expirationDate || undefined
        });

        return result;
      } catch (error) {
        console.error('Error setting cookie:', error);
        throw error;
      }
    };

    // Fungsi untuk menghapus cookie
    const deleteCookie = async (name: string, url: string) => {
      try {
        const result = await browser.cookies.remove({
          url: url,
          name: name
        });

        return result;
      } catch (error) {
        console.error('Error deleting cookie:', error);
        throw error;
      }
    };

    // Handler berdasarkan tipe aksi
    const handleAction = async () => {
      try {
        let result;

        switch (message.action) {
          case 'getCookies':
            result = await getCookies();
            break;
          case 'setCookie':
            result = await setCookie(message.cookie);
            break;
          case 'updateCookie':
            result = await setCookie(message.cookie);
            break;
          case 'deleteCookie':
            result = await deleteCookie(message.name, message.url);
            break;
          default:
            throw new Error(`Aksi tidak dikenal: ${message.action}`);
        }

        sendResponse({ success: true, data: result });
      } catch (error) {
        console.error('Error handling action:', error);
        sendResponse({ success: false, error: error.message });
      }
    };

    // Jalankan handler dan kembalikan true untuk async response
    handleAction();
    return true; // Penting: return true untuk menandakan bahwa response akan dikirim secara async
  });

  // Listener untuk tab update (refresh cookie saat tab berubah)
  browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete' && tab.url) {
      console.log('Tab updated:', tabId, tab.url);
      // Bisa kirim notifikasi ke popup untuk refresh cookie
      browser.runtime.sendMessage({
        action: 'tabUpdated',
        url: tab.url
      }).catch(() => {
        // Abaikan error jika popup tidak terbuka
      });
    }
  });

  // Listener untuk tab aktif berubah
  browser.tabs.onActivated.addListener((activeInfo) => {
    console.log('Tab activated:', activeInfo.tabId);
    // Bisa kirim notifikasi ke popup untuk refresh cookie
    browser.runtime.sendMessage({
      action: 'tabActivated',
      tabId: activeInfo.tabId
    }).catch(() => {
      // Abaikan error jika popup tidak terbuka
    });
  });
});
