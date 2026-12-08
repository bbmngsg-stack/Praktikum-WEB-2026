export type StoredTrack = {blob: Blob; name: string; type: string};
function database(): Promise<IDBDatabase> { return new Promise((resolve, reject) => { const request = indexedDB.open("player-file-audio", 1); request.onupgradeneeded = () => request.result.createObjectStore("tracks"); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); }); }
async function transaction(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest) { const db = await database(); return new Promise<unknown>((resolve, reject) => { const tx = db.transaction("tracks", mode); const request = action(tx.objectStore("tracks")); tx.oncomplete = () => { db.close(); resolve(request.result); }; tx.onerror = () => { db.close(); reject(tx.error); }; tx.onabort = () => { db.close(); reject(tx.error); }; }); }
export const loadTrack = async () => await transaction("readonly", store => store.get("selected")) as StoredTrack | undefined;
export const saveTrack = (track: StoredTrack) => transaction("readwrite", store => store.put(track, "selected"));
export const deleteTrack = () => transaction("readwrite", store => store.delete("selected"));
