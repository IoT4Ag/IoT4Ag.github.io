/** Client-side learner progress, persisted in localStorage. */
const KEY = 'iot4ag:completed';
const EVENT = 'iot4ag:progress';

export function getCompleted(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[]);
  } catch {
    return new Set();
  }
}

export function setCompleted(id: string, done: boolean): Set<string> {
  const set = getCompleted();
  if (done) set.add(id);
  else set.delete(id);
  localStorage.setItem(KEY, JSON.stringify([...set]));
  window.dispatchEvent(new CustomEvent(EVENT));
  return set;
}

export function onProgress(cb: (set: Set<string>) => void): void {
  cb(getCompleted());
  window.addEventListener(EVENT, () => cb(getCompleted()));
  window.addEventListener('storage', (e) => e.key === KEY && cb(getCompleted()));
}

export function getChecklist(id: string): Set<number> {
  try {
    return new Set(JSON.parse(localStorage.getItem(`iot4ag:check:${id}`) ?? '[]') as number[]);
  } catch {
    return new Set();
  }
}

export function setChecklist(id: string, items: Set<number>): void {
  localStorage.setItem(`iot4ag:check:${id}`, JSON.stringify([...items]));
}
