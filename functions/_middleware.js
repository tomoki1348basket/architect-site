// ===== 検索エンジンへの掲載スイッチ =====
// true  : Google等の検索結果に出さない(現在)
// false : 検索結果に出す(公開する時期が来たらここを false にする)
const NOINDEX = true;

// 旧ドメイン(tomo-architect.com)へのアクセスを新ドメインへ301転送する
const OLD_HOSTS = ['tomo-architect.com', 'www.tomo-architect.com'];
const NEW_ORIGIN = 'https://uyama-architecture.com';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (OLD_HOSTS.includes(url.hostname)) {
    return Response.redirect(NEW_ORIGIN + url.pathname + url.search, 301);
  }
  const res = await context.next();
  if (!NOINDEX) return res;
  const out = new Response(res.body, res);
  out.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return out;
}
