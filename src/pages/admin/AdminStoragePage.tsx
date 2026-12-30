import { CloudOff, FolderOpen, HardDrive, Link2, Unlink } from 'lucide-react';
import { useState } from 'react';
import { Badge, Button, Card, DemoModeNotice, Modal, Select } from '../../components/common/UIPrimitives';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { productService } from '../../services/productService';
import { storageService } from '../../services/storageService';
import type { DriveFileRecord } from '../../types';
import { formatISTDate } from '../../utils/format';

export function AdminStoragePage() {
  const connection = storageService.getConnectionState();
  const [files, setFiles] = useState<DriveFileRecord[]>(() =>
    storageService.getPlaceholderFiles()
  );
  const products = productService.getAllProducts({ includeDrafts: true });

  const [notice, setNotice] = useState('');
  const [assocModalFile, setAssocModalFile] = useState<DriveFileRecord | null>(null);
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id ?? '');

  const handleUnconnectedAction = (actionName: string) => {
    setNotice(
      `"${actionName}" is disabled in Phase 1. Google Drive API requires secure server-side OAuth 2.0 credentials in Phase 2.`
    );
  };

  const handleAssociate = () => {
    if (!assocModalFile || !selectedProductId) return;
    const prod = products.find((p) => p.id === selectedProductId);
    if (!prod) return;
    const updated = storageService.associateFileWithProduct(
      assocModalFile.id,
      prod.id,
      prod.title
    );
    setFiles(updated);
    setAssocModalFile(null);
  };

  const handleRemoveAssociation = (fileId: string) => {
    setFiles(storageService.removeAssociation(fileId));
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="rose">Not Connected (Phase 1)</Badge>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-[#172033]">
              Google Drive Storage Management
            </h1>
            <p className="text-xs text-[#64748B]">
              Future integration target: Google Drive API via secure server-side OAuth.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              onClick={() => handleUnconnectedAction('Connect Google Drive')}
            >
              <CloudOff className="h-4 w-4 text-rose-500" />
              Connect Google Drive (Not Connected)
            </Button>
            <Button
              variant="outline"
              onClick={() => handleUnconnectedAction('Select Root Folder')}
            >
              <FolderOpen className="h-4 w-4" />
              Select Root Folder
            </Button>
            <Button
              variant="outline"
              onClick={() => handleUnconnectedAction('Browse Drive Files')}
            >
              <HardDrive className="h-4 w-4" />
              Browse Files
            </Button>
          </div>
        </div>

        <DemoModeNotice
          title="Google Drive Integration Not Connected in Phase 1"
          description={connection.phaseNote}
        />

        {notice && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs font-semibold text-amber-800">
            {notice}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <p className="text-xs text-[#64748B]">Connection Status</p>
            <p className="mt-1 font-display text-lg font-extrabold text-rose-600">
              Not Connected
            </p>
          </Card>
          <Card className="p-5">
            <p className="text-xs text-[#64748B]">Root Folder Placeholder</p>
            <p className="mt-1 text-sm font-semibold text-[#172033]">
              {connection.rootFolderLabel}
            </p>
          </Card>
          <Card className="p-5">
            <p className="text-xs text-[#64748B]">Storage Usage Placeholder</p>
            <p className="mt-1 text-sm font-semibold text-[#172033]">
              {connection.storageUsedLabel}
            </p>
          </Card>
        </div>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-display text-base font-bold text-[#172033]">
              Local Placeholder File Records ({files.length})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-[#64748B]">
                <tr>
                  <th className="px-4 py-3">File Name</th>
                  <th className="px-4 py-3">Format</th>
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">Associated Product</th>
                  <th className="px-4 py-3">Last Modified</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {files.map((file) => (
                  <tr key={file.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-medium text-[#172033]">{file.name}</td>
                    <td className="px-4 py-3">
                      <Badge variant="violet">{file.format}</Badge>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748B]">{file.size}</td>
                    <td className="px-4 py-3 text-xs">
                      {file.associatedProductTitle ? (
                        <span className="font-semibold text-[#5B45E8]">
                          {file.associatedProductTitle}
                        </span>
                      ) : (
                        <span className="text-slate-400">Unassigned</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748B]">
                      {formatISTDate(file.lastModified)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setAssocModalFile(file);
                            setSelectedProductId(file.associatedProductId ?? products[0]?.id ?? '');
                          }}
                        >
                          <Link2 className="h-3.5 w-3.5" />
                          Associate
                        </Button>
                        {file.associatedProductId && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleRemoveAssociation(file.id)}
                          >
                            <Unlink className="h-3.5 w-3.5 text-rose-500" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Modal
          open={Boolean(assocModalFile)}
          onClose={() => setAssocModalFile(null)}
          title="Associate Placeholder File with Product"
        >
          <div className="space-y-4">
            <p className="text-xs text-[#64748B]">
              File: <span className="font-semibold text-[#172033]">{assocModalFile?.name}</span>
            </p>
            <Select
              label="Select Product"
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </Select>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setAssocModalFile(null)}>
                Cancel
              </Button>
              <Button onClick={handleAssociate}>Save Local Association</Button>
            </div>
          </div>
        </Modal>
      </div>
    </AdminLayout>
  );
}
