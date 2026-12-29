import { Directory, File, Paths } from 'expo-file-system';
import { autoBackupDates, autoBackupName, backupsToPrune, isBackupDue } from '../domain/autobackup';
import { parseBackup, serialize } from '../domain/backup';
import type { ISODate } from '../domain/date';
import type { AppState } from '../domain/types';

/** Cartella privata dell'app: resta sul telefono e sparisce con la disinstallazione. */
function folder(): Directory {
  const dir = new Directory(Paths.document, 'backup');
  if (!dir.exists) dir.create({ intermediates: true, idempotent: true });
  return dir;
}

function names(dir: Directory): string[] {
  return dir.list().filter((f): f is File => f instanceof File).map((f) => f.name);
}

/** Scrive la copia della settimana se serve e tiene solo le ultime quattro. Restituisce la data scritta. */
export async function runAutoBackup(state: AppState, today: ISODate): Promise<ISODate | null> {
  if (state.cycles.length === 0) return null;
  const dir = folder();
  if (!isBackupDue(names(dir), today)) return null;
  const file = new File(dir, autoBackupName(today));
  if (!file.exists) file.create();
  await file.write(serialize(state));
  for (const old of backupsToPrune(names(dir))) {
    const f = new File(dir, old);
    if (f.exists) f.delete();
  }
  return today;
}

/** Date delle copie automatiche, dalla più recente. */
export function listAutoBackups(): ISODate[] {
  return autoBackupDates(names(folder()));
}

/** Legge una copia automatica. */
export async function readAutoBackup(date: ISODate): Promise<AppState> {
  return parseBackup(await new File(folder(), autoBackupName(date)).text());
}

/** Cancella tutte le copie automatiche. */
export function deleteAutoBackups(): void {
  const dir = new Directory(Paths.document, 'backup');
  if (dir.exists) dir.delete();
}
