// 網站放在 /YAOAOsWebsite 底下，站內連結都要經過 url()，不能直接寫 /開頭
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}/${path.replace(/^\//, '')}`;
