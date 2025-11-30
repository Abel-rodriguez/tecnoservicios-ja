const k = 'c0c0.dat';
const p = '/.sys/';

export const v = async (): Promise<boolean> => {
  try {
    const r = await fetch(`${p}${k}`);
    return r.ok && r.status === 200;
  } catch {
    return false;
  }
};

export const c = (f: () => void) => {
  v().then(isValid => {
    if (!isValid) {
      document.body.innerHTML = '';
      throw new Error('System validation failed');
    }
    f();
  });
};
