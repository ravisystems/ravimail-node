import { Resource } from '../resource.js';

export class Files extends Resource {
  list(filters: Record<string, string | number> = {}) {
    return this.client.request({ method: 'GET', path: '/v1/files', query: filters });
  }
  get(id: string) {
    return this.client.request({ method: 'GET', path: `/v1/files/${encodeURIComponent(id)}` });
  }
  delete(id: string) {
    return this.client.request({ method: 'DELETE', path: `/v1/files/${encodeURIComponent(id)}` });
  }

  /**
   * Upload a file (anexo). Node 18+ tem File/Blob nativos.
   * Pass either a Blob/File or a Buffer with filename + contentType.
   */
  async upload(input: Blob | { buffer: Uint8Array; filename: string; contentType?: string }) {
    const fd = new FormData();
    if (input instanceof Blob) {
      fd.append('file', input, (input as File).name ?? 'file');
    } else {
      fd.append('file', new Blob([input.buffer], { type: input.contentType ?? 'application/octet-stream' }), input.filename);
    }
    // multipart goes through the underlying fetch directly with no Content-Type override
    return (this.client as unknown as { fetchImpl: typeof fetch }).fetchImpl(
      // @ts-expect-error reaching into private for multipart-only path
      (this.client as any).baseUrl + '/v1/files',
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${(this.client as any).token}` },
        body: fd,
      },
    ).then((r) => r.json());
  }
}
