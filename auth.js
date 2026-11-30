(() => {
  const config = window.AI_LAB_FIREBASE_CONFIG;
  const configured = ['apiKey', 'authDomain', 'projectId', 'appId']
    .every(key => typeof config?.[key] === 'string' && config[key].trim());
  if (!configured) return;
  const sdkUrl = 'https://www.gstatic.com/firebasejs/13.4.0';
  const userIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg>';
  const closeIcon = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
  const googleIcon = '<svg class="icon" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.23 5.48-4.74 7.18l7.73 6C44.44 38.03 46.98 31.87 46.98 24.55z"/><path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.16 1.46-4.95 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';

  const dialog = document.createElement('dialog');
  dialog.className = 'account-dialog';
  dialog.setAttribute('aria-labelledby', 'account-title');
  dialog.innerHTML = `
    <header class="account-dialog-head">
      <h2 id="account-title">Tài khoản AI Lab</h2>
      <form method="dialog"><button class="icon-button" aria-label="Đóng" autofocus>${closeIcon}</button></form>
    </header>
    <div data-account-guest>
      <p>Đăng nhập bằng Google để dùng hồ sơ học riêng trên trình duyệt này. Bạn có thể học với tư cách khách.</p>
      <button class="button button-secondary" type="button" data-auth-action="signin">${googleIcon}<span>Tiếp tục với Google</span></button>
    </div>
    <div data-account-member hidden>
      <strong data-account-user></strong>
      <p data-account-email></p>
      <p>Tiến độ của tài khoản được lưu trên trình duyệt này. Tiến độ khi học với tư cách khách sẽ hiện lại sau khi bạn đăng xuất.</p>
      <button class="button button-secondary" type="button" data-auth-action="signout">Đăng xuất</button>
    </div>
    <p data-auth-status role="status"></p>
  `;
  document.body.append(dialog);

  const signIn = dialog.querySelector('[data-auth-action="signin"]');
  const signOut = dialog.querySelector('[data-auth-action="signout"]');
  const guest = dialog.querySelector('[data-account-guest]');
  const member = dialog.querySelector('[data-account-member]');
  const status = dialog.querySelector('[data-auth-status]');
  const name = dialog.querySelector('[data-account-user]');
  const email = dialog.querySelector('[data-account-email]');
  const close = dialog.querySelector('form button');
  const errors = {
    'auth/popup-blocked': 'Trình duyệt đang chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên và thử lại.',
    'auth/popup-closed-by-user': 'Cửa sổ Google đã đóng. Bạn có thể thử lại khi sẵn sàng.',
    'auth/cancelled-popup-request': 'Yêu cầu đăng nhập đã hủy. Hãy thử lại.',
    'auth/network-request-failed': 'Kết nối bị gián đoạn. Hãy kiểm tra mạng và thử lại.',
    'auth/web-storage-unsupported': 'Trình duyệt không cho phép lưu phiên đăng nhập. Hãy thử mở trang trong cửa sổ trình duyệt thông thường.',
    'auth/operation-not-supported-in-this-environment': 'Hãy mở AI Lab trong trình duyệt hỗ trợ cửa sổ đăng nhập Google.',
    'auth/account-exists-with-different-credential': 'Địa chỉ email này đã được dùng với một phương thức đăng nhập khác.',
    'auth/operation-not-allowed': 'Dịch vụ đăng nhập Google đang chưa được bật.',
    'auth/unauthorized-domain': 'Địa chỉ web này chưa được cấp quyền đăng nhập Google.',
    'auth/invalid-api-key': 'Cấu hình dịch vụ đăng nhập chưa hợp lệ.',
  };

  let accountButton;
  let user = null;
  let loading = true;
  let busy = false;
  let authSupport;
  let message = 'Đang kết nối dịch vụ đăng nhập…';

  function draw() {
    if (accountButton) {
      const label = user?.displayName || (user ? 'Tài khoản' : 'Đăng nhập');
      accountButton.querySelector('span').textContent = label;
      accountButton.setAttribute('aria-label', user ? `Tài khoản Google, ${label}` : 'Đăng nhập bằng Google');
    }

    const focusedAction = document.activeElement;
    guest.hidden = Boolean(user);
    member.hidden = !user;
    name.textContent = user?.displayName || 'Tài khoản Google';
    email.textContent = user?.email || '';
    email.hidden = !user?.email;
    signIn.disabled = loading || busy || !authSupport;
    signOut.disabled = busy;
    status.textContent = busy ? 'Đang xử lý…' : message;
    status.hidden = !status.textContent;

    if (dialog.open && (focusedAction === signIn && user || focusedAction === signOut && !user)) {
      close.focus();
    }
  }

  function mount(container) {
    container.hidden = false;
    container.innerHTML = `<button class="account-button" type="button" aria-haspopup="dialog" aria-controls="account-dialog">${userIcon}<span></span></button>`;
    accountButton = container.firstElementChild;
    accountButton.addEventListener('click', () => {
      if (!dialog.open) dialog.showModal();
    });
    draw();
  }

  function setUser(value) {
    const changed = loading || user?.uid !== value?.uid;
    loading = false;
    user = value;
    if (changed) window.dispatchEvent(new CustomEvent('ailab-authchange', { detail: { uid: user?.uid ?? null } }));
    draw();
  }

  async function run(action, fallback) {
    if (!authSupport || busy) return;
    busy = true;
    message = '';
    draw();
    try {
      await action();
    } catch (error) {
      message = errors[error?.code] ?? fallback;
    } finally {
      busy = false;
      draw();
    }
  }

  dialog.id = 'account-dialog';
  dialog.addEventListener('close', () => {
    if (document.activeElement === document.body) accountButton?.focus();
  });
  signIn.addEventListener('click', () => run(async () => {
    const { auth, firebaseAuth } = authSupport;
    const provider = new firebaseAuth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await firebaseAuth.signInWithPopup(auth, provider);
  }, 'Chưa thể đăng nhập Google. Vui lòng thử lại.'));
  signOut.addEventListener('click', () => run(
    () => authSupport.firebaseAuth.signOut(authSupport.auth),
    'Chưa thể đăng xuất. Vui lòng thử lại.',
  ));

  window.AI_LAB_AUTH = {
    mount,
    get loading() { return loading; },
    get uid() { return user?.uid; },
  };

  Promise.all([import(`${sdkUrl}/firebase-app.js`), import(`${sdkUrl}/firebase-auth.js`)])
    .then(([firebaseApp, firebaseAuth]) => {
      const auth = firebaseAuth.getAuth(firebaseApp.initializeApp(config));
      authSupport = { auth, firebaseAuth };
      firebaseAuth.onAuthStateChanged(auth, value => {
        message = '';
        setUser(value);
      }, () => {
        authSupport = undefined;
        message = 'Chưa thể kiểm tra phiên đăng nhập. Hãy tải lại trang để thử lại.';
        setUser(null);
      });
    })
    .catch(error => {
      authSupport = undefined;
      message = errors[error?.code] ?? 'Chưa thể kết nối dịch vụ đăng nhập. Hãy tải lại trang để thử lại.';
      setUser(null);
    });
})();
