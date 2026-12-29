import { Directory, File, Paths } from 'expo-file-system';
import * as Notifications from 'expo-notifications';
import { openDb } from '../db/expo';
import { AUTO_PREFIX } from '../domain/autobackup';
import { deleteAutoBackups } from './autobackup';

/**
 * Ciò che resta dopo aver svuotato lo stato: copie automatiche, file esportati rimasti nella cache,
 * notifiche programmate o già mostrate, pagine libere del database.
 * Il widget si aggiorna da solo con il salvataggio (vedi sync.ts).
 */
export async function eraseTraces(): Promise<void> {
  deleteAutoBackups();
  for (const f of new Directory(Paths.cache).list()) {
    if (f instanceof File && isExport(f.name)) f.delete();
  }
  // copia lasciata dal selettore dei file quando si importa un backup
  const picked = new Directory(Paths.cache, 'DocumentPicker');
  if (picked.exists) picked.delete();
  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.dismissAllNotificationsAsync();
  const db = await openDb();
  await db.exec('VACUUM; PRAGMA wal_checkpoint(TRUNCATE);');
}

/** I file scritti da «Esporta un backup». */
function isExport(name: string): boolean {
  return name.startsWith('lunaria-') && !name.startsWith(AUTO_PREFIX) && name.endsWith('.json');
}
