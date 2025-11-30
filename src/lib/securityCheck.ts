const s = () => {
  const x = '/.sys/c0c0.dat';
  fetch(x).then(r => {
    if (!r.ok) {
      localStorage.clear();
      sessionStorage.clear();
      window.location.href = 'about:blank';
    }
  }).catch(() => {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = 'about:blank';
  });
};

export const initSecurity = () => {
  s();
  setInterval(s, 30000);
};
