<script lang="ts">
  import { onMount } from 'svelte';
  import type { Cookie } from 'wxt/browser';

  // State management
  let cookies: Cookie[] = [];
  let filteredCookies: Cookie[] = [];
  let searchTerm = '';
  let isLoading = true;
  let showError = false;
  let errorMessage = '';
  let showAddEditForm = false;
  let currentCookie: Cookie | null = null;
  let newCookie = {
    name: '',
    value: '',
    domain: '',
    path: '/',
    secure: false,
    httpOnly: false,
    sameSite: 'lax' as 'strict' | 'lax' | 'none',
    expirationDate: 0
  };

  // Fungsi untuk mengambil cookie dari background script
  const fetchCookies = async () => {
    try {
      isLoading = true;
      const response = await browser.runtime.sendMessage({ action: 'getCookies' });
      
      if (response.success) {
        cookies = response.data || [];
        filteredCookies = [...cookies];
      } else {
        throw new Error(response.error || 'Gagal mengambil cookie');
      }
    } catch (error) {
      showError = true;
      errorMessage = 'Gagal mengambil cookie: ' + error.message;
    } finally {
      isLoading = false;
    }
  };

  // Filter cookie berdasarkan pencarian
  const filterCookies = () => {
    if (!searchTerm) {
      filteredCookies = [...cookies];
    } else {
      filteredCookies = cookies.filter(cookie => 
        cookie.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cookie.value.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cookie.domain.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
  };

  // Handler untuk pencarian
  const handleSearch = (e: Event) => {
    searchTerm = (e.target as HTMLInputElement).value;
    filterCookies();
  };

  // Handler untuk menampilkan form tambah cookie
  const showAddForm = () => {
    currentCookie = null;
    newCookie = {
      name: '',
      value: '',
      domain: '',
      path: '/',
      secure: false,
      httpOnly: false,
      sameSite: 'lax',
      expirationDate: 0
    };
    showAddEditForm = true;
  };

  // Handler untuk menampilkan form edit cookie
  const showEditForm = (cookie: Cookie) => {
    currentCookie = cookie;
    newCookie = {
      name: cookie.name,
      value: cookie.value,
      domain: cookie.domain,
      path: cookie.path,
      secure: cookie.secure,
      httpOnly: cookie.httpOnly,
      sameSite: cookie.sameSite || 'lax',
      expirationDate: cookie.expirationDate
    };
    showAddEditForm = true;
  };

  // Handler untuk menyimpan cookie (tambah atau edit)
  const saveCookie = async () => {
    try {
      if (currentCookie) {
        // Edit cookie
        const response = await browser.runtime.sendMessage({
          action: 'updateCookie',
          cookie: newCookie
        });
        
        if (!response.success) {
          throw new Error(response.error || 'Gagal mengupdate cookie');
        }
      } else {
        // Tambah cookie baru
        const response = await browser.runtime.sendMessage({
          action: 'setCookie',
          cookie: newCookie
        });
        
        if (!response.success) {
          throw new Error(response.error || 'Gagal menambah cookie');
        }
      }
      showAddEditForm = false;
      fetchCookies(); // Refresh daftar cookie
    } catch (error) {
      showError = true;
      errorMessage = 'Gagal menyimpan cookie: ' + error.message;
    }
  };

  // Handler untuk menghapus cookie
  const deleteCookie = async (cookie: Cookie) => {
    if (confirm(`Apakah Anda yakin ingin menghapus cookie "${cookie.name}"?`)) {
      try {
        const protocol = cookie.secure ? 'https' : 'http';
        const url = `${protocol}://${cookie.domain}${cookie.path}`;
        
        const response = await browser.runtime.sendMessage({
          action: 'deleteCookie',
          name: cookie.name,
          url: url
        });
        
        if (!response.success) {
          throw new Error(response.error || 'Gagal menghapus cookie');
        }
        
        fetchCookies(); // Refresh daftar cookie
      } catch (error) {
        showError = true;
        errorMessage = 'Gagal menghapus cookie: ' + error.message;
      }
    }
  };

  // Handler untuk refresh
  const refreshCookies = () => {
    fetchCookies();
  };

  // Handler untuk menutup form
  const closeForm = () => {
    showAddEditForm = false;
  };

  // Handler untuk input form
  const handleInputChange = (field: string, value: any) => {
    newCookie = { ...newCookie, [field]: value };
  };

  onMount(() => {
    fetchCookies();
  });
</script>

<main>
  <header>
    <h1>Simple Cookie Manager</h1>
    <div class="header-actions">
      <button on:click={refreshCookies} class="btn btn-secondary">Refresh</button>
      <button on:click={showAddForm} class="btn btn-primary">Tambah Cookie</button>
    </div>
  </header>

  {#if showError}
    <div class="error-message">
      {errorMessage}
      <button on:click={() => showError = false} class="btn btn-sm">×</button>
    </div>
  {/if}

  <div class="search-bar">
    <input 
      type="text" 
      placeholder="Cari cookie (nama, nilai, domain)" 
      bind:value={searchTerm}
      on:input={handleSearch}
    />
  </div>

  {#if showAddEditForm}
    <div class="form-overlay">
      <div class="form-container">
        <h2>{currentCookie ? 'Edit Cookie' : 'Tambah Cookie Baru'}</h2>
        
        <div class="form-group">
          <label for="cookieName">Nama Cookie:</label>
          <input 
            id="cookieName"
            type="text" 
            bind:value={newCookie.name}
            placeholder="Nama cookie"
          />
        </div>
        
        <div class="form-group">
          <label for="cookieValue">Nilai Cookie:</label>
          <input 
            id="cookieValue"
            type="text" 
            bind:value={newCookie.value}
            placeholder="Nilai cookie"
          />
        </div>
        
        <div class="form-group">
          <label for="cookieDomain">Domain:</label>
          <input 
            id="cookieDomain"
            type="text" 
            bind:value={newCookie.domain}
            placeholder="Domain (misalnya: .example.com)"
          />
        </div>
        
        <div class="form-group">
          <label for="cookiePath">Path:</label>
          <input 
            id="cookiePath"
            type="text" 
            bind:value={newCookie.path}
            placeholder="Path (misalnya: /)"
          />
        </div>
        
        <div class="form-group">
          <label>
            <input 
              type="checkbox" 
              bind:checked={newCookie.secure}
            /> Secure (hanya HTTPS)
          </label>
        </div>
        
        <div class="form-group">
          <label>
            <input 
              type="checkbox" 
              bind:checked={newCookie.httpOnly}
            /> HttpOnly
          </label>
        </div>
        
        <div class="form-group">
          <label for="sameSite">SameSite:</label>
          <select bind:value={newCookie.sameSite}>
            <option value="strict">Strict</option>
            <option value="lax">Lax</option>
            <option value="none">None</option>
          </select>
        </div>
        
        <div class="form-actions">
          <button on:click={saveCookie} class="btn btn-primary">
            {currentCookie ? 'Simpan Perubahan' : 'Tambah Cookie'}
          </button>
          <button on:click={closeForm} class="btn btn-secondary">Batal</button>
        </div>
      </div>
    </div>
  {/if}

  <div class="cookies-container">
    {#if isLoading}
      <div class="loading">Memuat cookie...</div>
    {:else}
      <div class="cookies-list">
        {#if filteredCookies.length === 0}
          <div class="no-cookies">Tidak ada cookie ditemukan</div>
        {:else}
          <div class="cookie-header">
            <span>Nama</span>
            <span>Nilai</span>
            <span>Domain</span>
            <span>Path</span>
            <span>Aksi</span>
          </div>
          
          {#each filteredCookies as cookie (cookie.name + cookie.domain)}
            <div class="cookie-item">
              <div class="cookie-name">{cookie.name}</div>
              <div class="cookie-value" title={cookie.value}>{cookie.value.substring(0, 30)}{cookie.value.length > 30 ? '...' : ''}</div>
              <div class="cookie-domain">{cookie.domain}</div>
              <div class="cookie-path">{cookie.path}</div>
              <div class="cookie-actions">
                <button on:click={() => showEditForm(cookie)} class="btn btn-sm btn-edit">Edit</button>
                <button on:click={() => deleteCookie(cookie)} class="btn btn-sm btn-delete">Hapus</button>
              </div>
            </div>
          {/each}
        {/if}
      </div>
    {/if}
  </div>
</main>

<style>
  main {
    min-width: 600px;
    min-height: 500px;
    padding: 20px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }

  header h1 {
    margin: 0;
    font-size: 1.5em;
    color: #333;
  }

  .header-actions {
    display: flex;
    gap: 10px;
  }

  .btn {
    padding: 8px 16px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    transition: background-color 0.2s;
  }

  .btn-primary {
    background-color: #007bff;
    color: white;
  }

  .btn-primary:hover {
    background-color: #0056b3;
  }

  .btn-secondary {
    background-color: #6c757d;
    color: white;
  }

  .btn-secondary:hover {
    background-color: #545b62;
  }

  .btn-sm {
    padding: 4px 8px;
    font-size: 12px;
  }

  .btn-edit {
    background-color: #28a745;
    color: white;
  }

  .btn-edit:hover {
    background-color: #1e7e34;
  }

  .btn-delete {
    background-color: #dc3545;
    color: white;
  }

  .btn-delete:hover {
    background-color: #c82333;
  }

  .search-bar {
    margin-bottom: 20px;
  }

  .search-bar input {
    width: 100%;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
  }

  .error-message {
    background-color: #f8d7da;
    color: #721c24;
    padding: 10px;
    border-radius: 4px;
    margin-bottom: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .form-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }

  .form-container {
    background: white;
    padding: 20px;
    border-radius: 8px;
    width: 90%;
    max-width: 500px;
    max-height: 90vh;
    overflow-y: auto;
  }

  .form-group {
    margin-bottom: 15px;
  }

  .form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
  }

  .form-group input,
  .form-group select {
    width: 100%;
    padding: 8px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
  }

  .form-group input[type="checkbox"] {
    width: auto;
  }

  .form-actions {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
    margin-top: 20px;
  }

  .loading {
    text-align: center;
    padding: 20px;
    color: #666;
  }

  .no-cookies {
    text-align: center;
    padding: 40px;
    color: #666;
    font-style: italic;
  }

  .cookie-header {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr auto;
    padding: 10px;
    background-color: #f8f9fa;
    font-weight: bold;
    border-bottom: 1px solid #ddd;
  }

  .cookies-list {
    border: 1px solid #ddd;
    border-radius: 4px;
    max-height: 300px;
    overflow-y: auto;
  }

  .cookie-item {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr auto;
    padding: 10px;
    border-bottom: 1px solid #eee;
    align-items: center;
  }

  .cookie-item:last-child {
    border-bottom: none;
  }

  .cookie-name {
    word-break: break-all;
    font-weight: bold;
  }

  .cookie-value {
    word-break: break-all;
    font-family: monospace;
    font-size: 0.9em;
  }

  .cookie-domain {
    word-break: break-all;
  }

  .cookie-path {
    word-break: break-all;
  }

  .cookie-actions {
    display: flex;
    gap: 5px;
  }
</style>