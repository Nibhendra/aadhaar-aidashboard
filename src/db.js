
import Dexie from 'dexie';

export const db = new Dexie('AadhaarDB');

db.version(1).stores({
    enrolments: '++id, state, date, district' // Primary key and indexed props
});
