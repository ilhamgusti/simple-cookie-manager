export default defineContentScript({
  matches: ['<all_urls>'],
  main() {
    console.log('Simple Cookie Manager Content Script Loaded');
    
    // Tambahkan indikator visual bahwa cookie manager aktif
    const indicator = document.createElement('div');
    indicator.id = 'simple-cookie-manager-indicator';
    indicator.style.position = 'fixed';
    indicator.style.bottom = '10px';
    indicator.style.right = '10px';
    indicator.style.width = '40px';
    indicator.style.height = '40px';
    indicator.style.backgroundColor = 'rgba(0, 123, 255, 0.8)';
    indicator.style.borderRadius = '50%';
    indicator.style.display = 'flex';
    indicator.style.alignItems = 'center';
    indicator.style.justifyContent = 'center';
    indicator.style.color = 'white';
    indicator.style.fontSize = '20px';
    indicator.style.cursor = 'pointer';
    indicator.style.zIndex = '10000';
    indicator.style.opacity = '0.7';
    indicator.style.transition = 'opacity 0.3s';
    indicator.innerHTML = '🍪';
    indicator.title = 'Cookie Manager - Klik untuk membuka';
    
    // Tambahkan hover effect
    indicator.addEventListener('mouseenter', () => {
      indicator.style.opacity = '1';
    });
    
    indicator.addEventListener('mouseleave', () => {
      indicator.style.opacity = '0.7';
    });
    
    // Klik untuk membuka popup
    indicator.addEventListener('click', () => {
      browser.runtime.sendMessage({ action: 'openPopup' }).catch(() => {
        // Fallback: buka popup dengan cara lain
        console.log('Could not open popup via message');
      });
    });
    
    // Tambahkan ke halaman
    document.body.appendChild(indicator);
    
    // Kirim notifikasi ke background script bahwa content script dimuat
    browser.runtime.sendMessage({
      action: 'contentScriptLoaded',
      url: window.location.href
    }).catch(() => {
      // Abaikan error jika background script tidak merespons
    });
  },
});
