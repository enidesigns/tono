// Asks Tono's server for copy. The prompt and the AI model live on the server, in api/generate.js.
const API = {
  async generateAll(product, tone, types, context = {}) {
    let res;
    try {
      res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product, tone, types, context })
      });
    } catch {
      throw Object.assign(new Error('No connection'), { code: 'OFFLINE' });
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.copy) throw Object.assign(new Error('Request failed'), { code: data.code || 'SERVER_ERROR' });
    return data;
  },

  async regenerateCard(type, product, tone, context = {}) {
    const data = await this.generateAll(product, tone, [type], context);
    return data.copy[type];
  }
};
