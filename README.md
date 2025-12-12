# Simple Cookie Manager

A simple Chrome extension for managing cookies on any website, built with WXT and Svelte.

## Features

- 🍪 **View Cookies**: Display all cookies for the current website
- ➕ **Add Cookies**: Create new cookies with custom properties
- ✏️ **Edit Cookies**: Modify existing cookie values and properties
- 🗑️ **Delete Cookies**: Remove unwanted cookies
- 🔍 **Search & Filter**: Find specific cookies quickly
- 🔄 **Auto-refresh**: Automatically update when switching tabs

## Installation

### Development Setup

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   # or
   bun install
   ```
3. Start development server:
   ```bash
   npm run dev
   # or
   bun run dev
   ```
4. Load the extension in Chrome:
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `.output/chrome-mv3-dev` directory

### Production Build

1. Build the extension:
   ```bash
   npm run build
   # or
   bun run build
   ```
2. The built extension will be in the `.output/chrome-mv3` directory

## Usage

### Using the Popup

1. Click the extension icon in the Chrome toolbar
2. The popup will show all cookies for the current website
3. Use the search bar to filter cookies
4. Click "Tambah Cookie" to add a new cookie
5. Click "Edit" to modify an existing cookie
6. Click "Hapus" to remove a cookie

### Using the Content Script

- A small cookie indicator (🍪) will appear in the bottom-right corner of any website
- Click the indicator to quickly access the cookie manager

## Cookie Properties

When adding or editing cookies, you can set the following properties:

- **Name**: The cookie name (required)
- **Value**: The cookie value (required)
- **Domain**: The domain the cookie is valid for (required)
- **Path**: The path within the domain (default: `/`)
- **Secure**: Only send over HTTPS (default: false)
- **HttpOnly**: Not accessible via JavaScript (default: false)
- **SameSite**: Cross-site request policy (Strict/Lax/None, default: Lax)

## Permissions

This extension requires the following permissions:

- `cookies`: Access and modify cookies
- `activeTab`: Access cookies for the current tab
- `storage`: Store extension settings
- `<all_urls>`: Access cookies from any website

## Development

### Project Structure

```
src/
├── entrypoints/
│   ├── background.ts    # Background script for cookie operations
│   ├── content.ts       # Content script for website integration
│   └── popup/
│       ├── App.svelte   # Main popup component
│       ├── app.css      # Popup styles
│       ├── index.html    # Popup HTML
│       └── main.ts      # Popup entry point
├── lib/                 # Shared components
└── assets/              # Static assets
```

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run zip`: Create ZIP file for Chrome Web Store
- `npm run check`: Run TypeScript and Svelte checks

## Browser Compatibility

This extension is built with WXT and supports:

- ✅ Chrome (Manifest V3)
- ✅ Firefox (Manifest V2/V3)
- ✅ Edge (Manifest V3)

## Contributing

1. Fork this repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License

## Support

If you encounter any issues or have suggestions, please:

1. Check the [Issues](https://github.com/your-username/simple-cookie-manager/issues) page
2. Create a new issue with detailed information
3. Include screenshots if applicable

## Changelog

### v1.0.0
- Initial release
- Basic cookie management features
- Search and filter functionality
- Responsive popup interface
- Content script integration