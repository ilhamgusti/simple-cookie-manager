# Testing Guide for Simple Cookie Manager

## Manual Testing Steps

### 1. Installation Testing
1. Run `npm run dev` or `npm run build`
2. Load extension in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select `.output/chrome-mv3-dev` (for dev) or `.output/chrome-mv3` (for build)
3. Verify extension icon appears in toolbar
4. Verify extension appears in extensions list

### 2. Basic Functionality Testing
1. Navigate to any website (e.g., google.com)
2. Click extension icon
3. Verify popup opens and shows loading state
4. Verify cookies from current website are displayed
5. Verify search bar works (type in search box)
6. Verify "Refresh" button works
7. Verify "Tambah Cookie" button opens form

### 3. Cookie Management Testing

#### Add Cookie Test
1. Click "Tambah Cookie" button
2. Fill in form:
   - Name: `test_cookie`
   - Value: `test_value`
   - Domain: `.example.com` (or current domain)
   - Path: `/`
   - Secure: unchecked
   - HttpOnly: unchecked
   - SameSite: `Lax`
3. Click "Tambah Cookie" button
4. Verify cookie appears in list
5. Verify success message (if any)

#### Edit Cookie Test
1. Click "Edit" button on any cookie
2. Modify cookie value
3. Click "Simpan Perubahan" button
4. Verify cookie value is updated in list

#### Delete Cookie Test
1. Click "Hapus" button on any cookie
2. Verify confirmation dialog appears
3. Click "OK" to confirm
4. Verify cookie is removed from list

### 4. Content Script Testing
1. Navigate to any website
2. Verify cookie indicator (🍪) appears in bottom-right corner
3. Click the indicator
4. Verify popup opens (or extension becomes active)

### 5. Error Handling Testing
1. Try to add cookie without required fields
2. Verify error message appears
3. Try to add cookie with invalid domain
4. Verify error handling works

### 6. Cross-Domain Testing
1. Test on multiple websites (google.com, github.com, etc.)
2. Verify cookies are specific to each domain
3. Verify switching tabs updates cookie list

### 7. Performance Testing
1. Test with websites that have many cookies
2. Verify popup loads quickly
3. Verify search functionality is responsive

## Expected Behavior

### Popup Interface
- Clean, responsive interface
- All buttons and forms work correctly
- Search filters cookies in real-time
- Loading states are shown appropriately
- Error messages are clear and helpful

### Cookie Operations
- Add: Creates new cookie with specified properties
- Edit: Updates existing cookie properties
- Delete: Removes cookie after confirmation
- List: Shows all cookies for current domain

### Browser Integration
- Extension icon works consistently
- Content script indicator appears on all pages
- Tab switching updates cookie list automatically

## Common Issues and Solutions

### Extension doesn't load
- Check if manifest permissions are correct
- Verify build completed successfully
- Check Chrome developer console for errors

### Cookies not showing
- Verify permissions include `cookies` and `activeTab`
- Check if website has any cookies
- Verify domain matching logic

### Form submission fails
- Check all required fields are filled
- Verify domain format is correct
- Check background script console for errors

## Browser Console Testing

### Background Script Console
1. Go to `chrome://extensions/`
2. Find "Simple Cookie Manager"
3. Click "Service worker" or "background page"
4. Check console for any errors

### Popup Console
1. Open extension popup
2. Right-click and select "Inspect"
3. Check console for JavaScript errors
4. Verify network requests are successful

### Content Script Console
1. Open any website
2. Open browser console (F12)
3. Look for content script messages
4. Verify indicator appears correctly

## Automated Testing (Future)

Consider adding these automated tests:
- Unit tests for background script functions
- Component tests for Svelte components
- E2E tests with Playwright or Cypress
- Performance benchmarks
- Cross-browser compatibility tests

## Reporting Issues

When reporting issues, include:
1. Browser version and OS
2. Extension version
3. Steps to reproduce
4. Expected vs actual behavior
5. Console errors (if any)
6. Screenshots (if applicable)