/* Student Hub central data-API helper.
   Contract: the file identifier travels in the query string (?file=<url-encoded id>);
   the JSON body carries { data: <payload> } for saves, or an action payload for workflow
   actions (approve / request-changes / reject on the content file).
   Every calendar and Studio persistence call goes through this helper so the client-side
   contract cannot drift from api/data.js again. */
(function (global) {
  'use strict';
  function urlFor(f) { return '/api/data?file=' + encodeURIComponent(String(f == null ? '' : f)); }
  function parse(r) {
    return r.json().then(function (j) { return { ok: r.ok, code: r.status, j: j }; })
      .catch(function () { return { ok: r.ok, code: r.status, j: null }; });
  }
  function get(f, opt) {
    opt = opt || {};
    opt.headers = Object.assign({ 'Accept': 'application/json' }, opt.headers || {});
    return fetch(urlFor(f), opt).then(parse);
  }
  function post(f, payload, opt) {
    opt = opt || {};
    opt.method = 'POST';
    opt.headers = Object.assign({ 'Content-Type': 'application/json' }, opt.headers || {});
    opt.body = JSON.stringify(payload == null ? {} : payload);
    return fetch(urlFor(f), opt).then(parse);
  }
  global.SHData = {
    urlFor: urlFor,
    get: get,
    post: post,
    save: function (f, data) { return post(f, { data: data }); },
    action: function (f, payload) { return post(f, payload); }
  };
})(window);
