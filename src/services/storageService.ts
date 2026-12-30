import type { DriveFileRecord } from '../types';

/**
 * PHASE 1 STORAGE SERVICE PLACEHOLDER (GOOGLE DRIVE API)
 * ----------------------------------------------------
 * Future Phase 2 Integration:
 * - Server-side OAuth 2.0 flow with Google Drive API.
 * - Never expose Google Drive credentials or private download links in the frontend.
 * - Phase 1 strictly marks Google Drive as NOT CONNECTED and manages associations locally.
 */

const DRIVE_FILES_KEY = 'haptech_drive_files_v1';

const initialDrivePlaceholders: DriveFileRecord[] = [
  {
    id: 'drv-1',
    name: 'monthly-budget-planner-inr-edition.pdf',
    format: 'PDF',
    size: '4.2 MB',
    associatedProductId: 'prod-1',
    associatedProductTitle: 'Monthly Budget Planner (INR Edition)',
    lastModified: '2026-12-20T10:15:00+05:30',
    status: 'unconnected_placeholder',
  },
  {
    id: 'drv-2',
    name: 'personal-finance-excel-dashboard.xlsx',
    format: 'XLSX',
    size: '2.9 MB',
    associatedProductId: 'prod-7',
    associatedProductTitle: 'Personal Finance Excel Dashboard',
    lastModified: '2026-12-18T14:30:00+05:30',
    status: 'unconnected_placeholder',
  },
  {
    id: 'drv-3',
    name: 'ats-resume-bundle-25-templates.docx',
    format: 'DOCX',
    size: '6.8 MB',
    associatedProductId: 'prod-24',
    associatedProductTitle: 'ATS Resume Bundle (25+ Modern Templates)',
    lastModified: '2026-12-15T09:40:00+05:30',
    status: 'unconnected_placeholder',
  },
  {
    id: 'drv-4',
    name: 'creator-mega-bundle-2026.zip',
    format: 'ZIP',
    size: '48.2 MB',
    lastModified: '2026-12-22T17:10:00+05:30',
    status: 'unconnected_placeholder',
  },
];

function readDriveRecords(): DriveFileRecord[] {
  try {
    const raw = localStorage.getItem(DRIVE_FILES_KEY);
    if (!raw) {
      localStorage.setItem(DRIVE_FILES_KEY, JSON.stringify(initialDrivePlaceholders));
      return initialDrivePlaceholders;
    }
    return JSON.parse(raw) as DriveFileRecord[];
  } catch {
    return initialDrivePlaceholders;
  }
}

export const storageService = {
  getConnectionState() {
    return {
      connected: false as const,
      provider: 'Google Drive API',
      rootFolderLabel: 'Not Connected (Requires Phase 2 Server OAuth)',
      storageUsedLabel: '0 MB / Not Connected',
      phaseNote:
        'Google Drive OAuth and signed file delivery must run server-side in Phase 2. Phase 1 only stores local placeholder metadata.',
    };
  },

  getPlaceholderFiles(): DriveFileRecord[] {
    return readDriveRecords();
  },

  associateFileWithProduct(fileId: string, productId: string, productTitle: string): DriveFileRecord[] {
    const records = readDriveRecords();
    const next = records.map((r) =>
      r.id === fileId
        ? { ...r, associatedProductId: productId, associatedProductTitle: productTitle }
        : r
    );
    localStorage.setItem(DRIVE_FILES_KEY, JSON.stringify(next));
    return next;
  },

  removeAssociation(fileId: string): DriveFileRecord[] {
    const records = readDriveRecords();
    const next = records.map((r) =>
      r.id === fileId
        ? { ...r, associatedProductId: undefined, associatedProductTitle: undefined }
        : r
    );
    localStorage.setItem(DRIVE_FILES_KEY, JSON.stringify(next));
    return next;
  },
};
