export type DocumentItem = {
  id: string;
  file: File;
  url: string;
};

export function newDocument(file: File): DocumentItem {
  return {
    id: `doc-${Math.random().toString(36).slice(2, 9)}`,
    file,
    url: URL.createObjectURL(file),
  };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
