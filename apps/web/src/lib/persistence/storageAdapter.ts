/**
 * Storage adapter — UI_SPECIFICATION.md §4 (storage)
 *
 * Unified storage interface. For MVP: localStorage for project metadata +
 * recent activity; IndexedDB reserved for thumbnails and large blobs
 * (Step 5+). File System Access API available for export/import.
 */

const isBrowser = typeof window !== 'undefined';

export interface StorageAdapter {
  // localStorage — small JSON blobs
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
  list(prefix: string): Promise<string[]>;

  // IndexedDB — large blobs (reserved for thumbnails, future asset cache)
  getBlob(key: string): Promise<Blob | null>;
  setBlob(key: string, blob: Blob): Promise<void>;
  removeBlob(key: string): Promise<void>;

  // File System Access API (Chrome/Edge) + download fallback
  saveFile(blob: Blob, suggestedName: string): Promise<void>;
  openFile(accept: string[]): Promise<File | null>;
}

const localStorageAdapter: StorageAdapter = {
  async get<T>(key: string): Promise<T | null> {
    if (!isBrowser) return null;
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  },

  async set<T>(key: string, value: T): Promise<void> {
    if (!isBrowser) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn('Storage write failed', err);
    }
  },

  async remove(key: string): Promise<void> {
    if (!isBrowser) return;
    window.localStorage.removeItem(key);
  },

  async list(prefix: string): Promise<string[]> {
    if (!isBrowser) return [];
    const result: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(prefix)) result.push(key);
    }
    return result;
  },

  async getBlob(_key: string): Promise<Blob | null> {
    // IndexedDB blob storage ships in Step 5
    return null;
  },

  async setBlob(_key: string, _blob: Blob): Promise<void> {
    // IndexedDB blob storage ships in Step 5
  },

  async removeBlob(_key: string): Promise<void> {
    // IndexedDB blob storage ships in Step 5
  },

  async saveFile(blob: Blob, suggestedName: string): Promise<void> {
    if (!isBrowser) return;
    // Try File System Access API first (Chrome/Edge)
    if ('showSaveFilePicker' in window) {
      try {
        const handle = await (
          window as unknown as { showSaveFilePicker: (opts: unknown) => Promise<FileSystemFileHandle> }
        ).showSaveFilePicker({
          suggestedName,
        });
        const writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
        return;
      } catch (err) {
        // User cancelled or feature unavailable — fall through to download
        if ((err as DOMException).name === 'AbortError') return;
      }
    }
    // Fallback: download via <a download>
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = suggestedName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },

  async openFile(accept: string[]): Promise<File | null> {
    if (!isBrowser) return null;
    return new Promise((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = accept.join(',');
      input.onchange = () => {
        const file = input.files?.[0];
        resolve(file ?? null);
      };
      // If user cancels, the onchange never fires — we resolve null on blur
      input.addEventListener('blur', () => resolve(null), { once: true });
      input.click();
    });
  },
};

export const storage: StorageAdapter = localStorageAdapter;
