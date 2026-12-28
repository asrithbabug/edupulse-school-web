import { data, download } from './client';

export const fileApi = {
  downloadTemplate: (type) => download(`/import/${type}/template`, `${type}_template.csv`),
  exportCsv: (type) => download(`/export/${type}`, `${type}_${new Date().toISOString().slice(0, 10)}.csv`),
  importCsv: (type, file) => { const form = new FormData(); form.append('file', file); return data(`/import/${type}`, { method: 'POST', body: form }); },
};
