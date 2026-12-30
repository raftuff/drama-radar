/*
 * GA4の計測タグ（全ページ共通）
 * 自分のアクセスを除外: ブラウザごとに一度 ?ga=off を付けて開く（解除は ?ga=on）
 * 本番ホスト以外（localhost など）では計測しない。独自ドメインに移すときは HOST を書き換える。
 */
(function () {
  var HOST = 'raftuff.github.io';
  var ID = 'G-4GY84BFJ0J';
  var KEY = 'ga_off'; // DRAMA RADAR と FICTION RADAR で共有

  if (location.hostname !== HOST) return;

  var off = false;
  var param = null;
  try {
    param = new URLSearchParams(location.search).get('ga');
    if (param === 'off') { off = true; localStorage.setItem(KEY, '1'); }
    if (param === 'on') localStorage.removeItem(KEY);
    if (localStorage.getItem(KEY) === '1') off = true;
  } catch (e) {}

  if (param === 'off' || param === 'on') notice(off);
  if (off) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);

  // ?ga=off / ?ga=on で開いたときだけ、設定結果を画面下に表示する
  function notice(isOff) {
    var show = function () {
      var d = document.createElement('div');
      d.textContent = isOff ? 'このブラウザのアクセスは計測されません' : 'このブラウザのアクセスを計測します';
      d.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;' +
        'padding:12px 20px;border-radius:8px;background:#111;color:#fff;font-size:14px;white-space:nowrap';
      document.body.appendChild(d);
      setTimeout(function () { d.remove(); }, 6000);
    };
    if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  }
})();
