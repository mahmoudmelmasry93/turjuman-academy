/* Visual only: colours the dot of the i in the name "Rattil". The text itself is unchanged. */
(function () {
  var SKIP = 'script,style,textarea,option,title,[contenteditable],.rw';
  var cx = document.createElement('canvas').getContext('2d');
  function place(el) {
    var s = getComputedStyle(el);
    cx.font = s.fontStyle + ' ' + s.fontWeight + ' 100px ' + s.fontFamily;
    var x = cx.measureText('\u0131'), i = cx.measureText('i');
    var fa = x.fontBoundingBoxAscent, fd = x.fontBoundingBoxDescent;
    if (!fa) return;
    var cut = x.actualBoundingBoxAscent + (i.actualBoundingBoxAscent - x.actualBoundingBoxAscent) * 0.2;
    el.style.setProperty('--dot', ((fa - cut) / (fa + fd) * 100).toFixed(1) + '%');
  }
  function wrap(node) {
    var p = node.parentElement;
    if (!p || p.closest(SKIP) || node.nodeValue.indexOf('Rattil') < 0) return;
    var frag = document.createDocumentFragment();
    node.nodeValue.split('Rattil').forEach(function (part, n) {
      if (n) {
        var w = document.createElement('span'), d = document.createElement('span');
        w.className = 'rw'; d.className = 'idot'; d.textContent = 'i';
        w.append('Ratt', d, 'l'); frag.append(w);
      }
      if (part) frag.append(part);
    });
    var added = Array.prototype.filter.call(frag.childNodes, function (c) { return c.className === 'rw'; });
    node.replaceWith(frag);
    added.forEach(function (w) { place(w.querySelector('.idot')); });
  }
  function scan(root) {
    if (root.nodeType === 3) return wrap(root);
    if (root.nodeType !== 1) return;
    var t = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
    while (t.nextNode()) list.push(t.currentNode);
    list.forEach(wrap);
  }
  scan(document.body);
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === 'characterData') wrap(m.target);
      else m.addedNodes.forEach(scan);
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  if (document.fonts) {
    var again = function () { document.querySelectorAll('.idot').forEach(place); };
    document.fonts.ready.then(again);
    document.fonts.addEventListener('loadingdone', again);
  }
})();
