import {SUPABASE_URL as U, SUPABASE_ANON_KEY as K} from './config.js';
let sess = null;
try { sess = JSON.parse(localStorage.getItem('rb_sess') || 'null'); } catch (e) {}
export const configured = () => !/YOUR/.test(U + K);
export const user = () => (sess ? sess.uid : null);
const save = j => { sess = {access_token: j.access_token, refresh_token: j.refresh_token, exp: Date.now() + j.expires_in * 1000, uid: j.user.id}; try { localStorage.setItem('rb_sess', JSON.stringify(sess)); } catch (e) {} };
async function api(path, opt = {}) {
  const h = {apikey: K, 'Content-Type': 'application/json', Authorization: 'Bearer ' + (sess ? sess.access_token : K)};
  const r = await fetch(U + path, {...opt, headers: {...h, ...(opt.headers || {})}});
  const t = await r.text(); let j; try { j = JSON.parse(t); } catch (e) { j = t; }
  if (!r.ok) throw new Error((j && (j.msg || j.message || j.error_description || j.error)) || 'Request failed (' + r.status + ')');
  return j;
}
async function fresh() {
  if (sess && Date.now() > sess.exp - 60000) {
    try { save(await api('/auth/v1/token?grant_type=refresh_token', {method: 'POST', body: JSON.stringify({refresh_token: sess.refresh_token}), headers: {Authorization: 'Bearer ' + K}})); }
    catch (e) { signOut(); throw new Error('Session expired. Please sign in again.'); }
  }
}
export async function signUp(email, password, username) {
  const j = await api('/auth/v1/signup', {method: 'POST', body: JSON.stringify({email, password, data: {username}})});
  if (j.access_token) save(j); return j;
}
export async function signIn(email, password) { save(await api('/auth/v1/token?grant_type=password', {method: 'POST', body: JSON.stringify({email, password})})); }
export function signOut() { sess = null; try { localStorage.removeItem('rb_sess'); } catch (e) {} }
export async function rpc(name, args) { await fresh(); return api('/rest/v1/rpc/' + name, {method: 'POST', body: JSON.stringify(args || {})}); }
export async function get(path) { await fresh(); return api(path); }
