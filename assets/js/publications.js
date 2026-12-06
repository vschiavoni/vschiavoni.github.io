(function () {
  'use strict';
  var search = document.getElementById('publication-search');
  var results = document.getElementById('publication-results');
  if (!search || !results) return;

  var lists = Array.prototype.slice.call(results.querySelectorAll('.publication-list'));
  var entries = [];
  lists.forEach(function (list) {
    var items = Array.prototype.slice.call(list.children);
    items.forEach(function (item, index) {
      if (list.hasAttribute('reversed')) item.value = items.length - index;
      var text = Array.prototype.filter.call(item.childNodes, function (node) {
        return node.nodeName !== 'DETAILS';
      }).map(function (node) {
        return node.textContent;
      }).join('');
      entries.push({ element: item, text: text.toLocaleLowerCase() });
    });
  });

  search.addEventListener('input', function () {
    var query = search.value.trim().toLocaleLowerCase();
    var visible = 0;
    entries.forEach(function (entry) {
      var matches = !query || entry.text.indexOf(query) !== -1;
      entry.element.hidden = !matches;
      if (matches) visible += 1;
    });
    document.getElementById('publication-status').textContent = query
      ? visible + ' of ' + entries.length + ' publications match.'
      : entries.length + ' publications.';
  });

  function selectCitation(code, status) {
    var selection = window.getSelection();
    if (!selection) {
      status.textContent = 'Select the BibTeX text and copy it manually.';
      return;
    }
    var range = document.createRange();
    range.selectNodeContents(code);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'BibTeX selected. Use your copy shortcut.';
  }

  results.querySelectorAll('[data-copy-bibtex]').forEach(function (button) {
    button.hidden = false;
  });
  results.addEventListener('click', function (event) {
    var button = event.target.closest('[data-copy-bibtex]');
    if (!button) return;
    var citation = button.closest('.publication-bibtex');
    var code = citation.querySelector('code');
    var status = citation.querySelector('[role="status"]');

    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      selectCitation(code, status);
      return;
    }

    navigator.clipboard.writeText(code.textContent).then(function () {
      status.textContent = 'Copied!';
    }, function () {
      selectCitation(code, status);
    });
  });
})();
