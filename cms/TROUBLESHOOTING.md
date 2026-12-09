# CMS Troubleshooting Guide

## Authentication Not Working

### Issue: "Nothing happens when I enter password"

**Solution:** The CMS has been fixed. Follow these steps:

1. **Clear your browser cache:**
   - Mac + Chrome: Press `Cmd + Shift + R`
   - Mac + Safari: `Cmd + Option + E` or go to Safari → Develop → Empty Caches
   - Mac + Firefox: `Cmd + Shift + Delete`

2. **Close all browser tabs with the CMS**

3. **Reopen the file:** Open `/cms/index.html` in your browser

4. **You should see:** A password modal with "CMS Authentication" heading

5. **Enter password:** Type `password` exactly

6. **Click:** The "Authenticate" button (or press Enter)

7. **What happens:** The modal should disappear and the CMS interface should appear

### If it still doesn't work:

1. **Check browser console (Developer Tools):**
   - Press `F12` on Windows or `Cmd + Option + I` on Mac
   - Click "Console" tab
   - You should see: `✅ Password correct!` message
   - If not, you'll see `❌ Password incorrect` message

2. **Verify you typed the password correctly:**
   - Default password: `password`
   - Case-sensitive (all lowercase)
   - No spaces before or after

3. **Try a different browser:**
   - Chrome → Firefox → Safari
   - Some browsers have cached the old version

4. **If console shows errors:**
   - Screenshot the error
   - Report to developer

## Password Modal Won't Disappear

**Solution:** This is likely a cache issue.

1. Hard refresh: `Cmd + Shift + R` (Mac) or `Ctrl + Shift + R` (Windows)
2. Clear browser cache completely
3. Close and reopen browser
4. Try a different browser

## CMS Interface Loads But Looks Broken

**Possible causes:**
- CSS didn't load completely
- JavaScript had an error
- Browser compatibility issue

**Solutions:**
1. Check browser console (F12) for errors
2. Try a different browser
3. Hard refresh (Cmd+Shift+R)
4. Clear all browser data

## Can't Create Case Studies

**Check:**
1. Are you authenticated? (Password modal gone?)
2. Is the "+ New Case Study" button visible?
3. Check browser console (F12) for JavaScript errors

## Data Not Saving

**Check:**
1. Click "Save Changes" button
2. Wait for green success message
3. Refresh the page (Cmd+R)
4. Click on the case study again
5. Data should still be there

**If not:**
- localStorage might be disabled
- Private/Incognito mode doesn't save data
- Storage quota might be exceeded (unlikely)

**Solution:**
- Use normal browser mode (not Private/Incognito)
- Check if localStorage is enabled in browser settings

## "Invalid password" Alert

**Solutions:**
1. Default password is: `password`
2. Make sure you didn't add spaces
3. Check CAPS LOCK is not on
4. Clear password field and try again

## Can't Find /cms/index.html

**Full file path:**
```
/Users/seanreibling/Documents/Design/Personal/Website/seanreibling.github.io/cms/index.html
```

**How to open:**
1. Open browser
2. Press `Cmd + L` (address bar)
3. Type: `file:///Users/seanreibling/Documents/Design/Personal/Website/seanreibling.github.io/cms/index.html`
4. Press Enter

**Or:**
1. Open Finder
2. Navigate to the cms folder
3. Double-click `index.html`

## Still Having Issues?

1. **Check browser compatibility:**
   - Chrome/Edge: Latest version ✅
   - Firefox: Latest version ✅
   - Safari: Latest version ✅
   - Internet Explorer: ❌ Not supported

2. **Check developer console:**
   - F12 or Cmd+Option+I
   - Look for error messages
   - Red errors indicate problems

3. **Try the simplest approach:**
   - Close ALL browser tabs
   - Restart browser completely
   - Open `/cms/index.html` fresh
   - Enter password
   - Click Authenticate

## What to do if Authentication Works Now

1. ✅ Create a test case study
2. ✅ Fill in the form with test data
3. ✅ Click "Save Changes"
4. ✅ Reload the page (Cmd+R)
5. ✅ Your case study should still be there!

This confirms everything is working!

---

**Version:** Updated December 9, 2024
**Status:** Fixed - authentication should now work
