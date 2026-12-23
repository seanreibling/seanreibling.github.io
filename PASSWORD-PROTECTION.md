# Case study password

Urban Barn and Allstate share a client-side password prompt. Unlocking either
unlocks both for the current browser tab's session. This is only a deterrent:
the case-study HTML, assets and password verifier are public and can be accessed
or bypassed without the password. Do not use it for confidential material or
reuse a password from another account. The `noindex` tags are a search-engine
request, not access control.

To change the password, run the following in a terminal and enter the new
password when prompted. Input is hidden and is not saved in shell history.

```sh
printf 'New case-study password: '
read -rs password
printf '\n'
printf '%s' "$password" | shasum -a 256
unset password
```

Replace `passwordHash` near the top of `js/global.js` with the resulting
64-character hash. Changing it also invalidates existing unlocked sessions.
Use HTTPS or localhost: the browser's password-verification API requires a
secure context. Session storage must be available.
