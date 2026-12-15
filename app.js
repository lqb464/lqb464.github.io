(function () {
  'use strict';

  var DATA = window.PORTFOLIO_DATA || {};
  var PROFILE = DATA.profile || {};
  var PROJECTS = DATA.projects || [];
  var DOC_TECH = DATA.docTech || [];
  var FIELD_NOTES = DATA.fieldNotes || [];

  /* ------------------------------------------------------------------------
     Inline SVG Icon Registry
     ------------------------------------------------------------------------ */
  var ICONS = {
    terminal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    search: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    home: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    folder: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    book: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    file: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    sliders: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/></svg>',
    cpu: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/></svg>',
    workflow: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M6 9v3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9"/><line x1="12" y1="14" x2="12" y2="15"/></svg>',
    database: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    github: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    mail: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    mapPin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    phone: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    arrowRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    arrowLeft: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    gradCap: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    checkCircle: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    award: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    chevronDown: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    chevronRight: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    external: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    copy: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    hash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>',
    compass: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || '';
  }

  /* ------------------------------------------------------------------------
     State & DOM References
     ------------------------------------------------------------------------ */
  var state = {
    query: '',
    isDocTechOpen: false,
    expandedDocCat: null,
    activeProjectFilter: 'All',
    activeResumeId: (PROFILE.resumes && PROFILE.resumes[0] && PROFILE.resumes[0].id) || 'data-scientist',
    tocCleanup: null
  };

  var elApp = document.getElementById('app');
  var elNav = document.getElementById('sidebar-nav');
  var elSidebar = document.getElementById('sidebar');
  var elBackdrop = document.getElementById('sidebar-backdrop');
  var elOpenMenuBtn = document.getElementById('open-menu-btn');
  var elCloseMenuBtn = document.getElementById('close-menu-btn');
  var elSearchInput = document.getElementById('workspace-search');
  var elLightbox = document.getElementById('lightbox');
  var elLightboxImg = document.getElementById('lightbox-img');
  var elLightboxCaption = document.getElementById('lightbox-caption');
  var elLightboxClose = document.getElementById('lightbox-close');

  /* ------------------------------------------------------------------------
     Utilities: Escaping, Inline Code, Lightweight Single-Pass Highlighter
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderInlineCode(text) {
    var parts = String(text).split(/(`[^`]+`)/g);
    return parts
      .map(function (part) {
        if (part.length >= 2 && part.charAt(0) === '`' && part.charAt(part.length - 1) === '`') {
          return '<code class="inline-code">' + escapeHtml(part.slice(1, -1)) + '</code>';
        }
        return escapeHtml(part);
      })
      .join('');
  }

  function highlightCode(rawCode, language) {
    var escaped = escapeHtml(rawCode);
    var lang = (language || 'python').toLowerCase();

    var tokenRegex;
    var keywords;

    if (lang === 'sql') {
      keywords = new Set([
        'SELECT', 'FROM', 'WHERE', 'WITH', 'AS', 'AND', 'OR', 'NOT', 'IS', 'NULL',
        'GROUP', 'BY', 'ORDER', 'HAVING', 'JOIN', 'LEFT', 'INNER', 'ON', 'COUNT',
        'SUM', 'MAX', 'MIN', 'DISTINCT', 'DATE_DIFF', 'TIMESTAMP', 'CASE', 'WHEN', 'THEN', 'END'
      ]);
      tokenRegex = /(--[^\n]*)|(&#39;[^&#]*?&#39;|&quot;[^&]*?&quot;)|\b([A-Za-z_][A-Za-z0-9_]*)\b|\b(\d+(?:\.\d+)?)\b/g;
    } else if (lang === 'bash' || lang === 'yaml') {
      keywords = new Set([
        'sha256sum', 'docker', 'pytest', 'git', 'true', 'false', 'experiment',
        'dataset', 'training', 'tracking', 'name', 'seed', 'epochs', 'batch_size', 'lr'
      ]);
      tokenRegex = /(#[^\n]*)|(&#39;[^&#]*?&#39;|&quot;[^&]*?&quot;)|\b([A-Za-z_][A-Za-z0-9_-]*)\b|\b(\d+(?:\.\d+)?)\b/g;
    } else {
      keywords = new Set([
        'import', 'from', 'as', 'def', 'return', 'if', 'else', 'elif', 'for', 'in',
        'not', 'and', 'or', 'raise', 'assert', 'class', 'with', 'try', 'except',
        'True', 'False', 'None'
      ]);
      tokenRegex = /(#[^\n]*)|(&#39;[^&#]*?&#39;|&quot;[^&]*?&quot;)|(@[A-Za-z_][A-Za-z0-9_.]*)|\b([A-Za-z_][A-Za-z0-9_]*)\b|\b(\d+(?:\.\d+)?)\b/g;
    }

    return escaped.replace(tokenRegex, function () {
      var full = arguments[0];
      if (lang === 'python') {
        var cmPy = arguments[1];
        var strPy = arguments[2];
        var decPy = arguments[3];
        var wordPy = arguments[4];
        var numPy = arguments[5];
        if (cmPy) return '<span class="tok-cm">' + cmPy + '</span>';
        if (strPy) return '<span class="tok-str">' + strPy + '</span>';
        if (decPy) return '<span class="tok-fn">' + decPy + '</span>';
        if (numPy) return '<span class="tok-num">' + numPy + '</span>';
        if (wordPy && keywords.has(wordPy)) return '<span class="tok-kw">' + wordPy + '</span>';
        return full;
      }

      var cm = arguments[1];
      var str = arguments[2];
      var word = arguments[3];
      var num = arguments[4];
      if (cm) return '<span class="tok-cm">' + cm + '</span>';
      if (str) return '<span class="tok-str">' + str + '</span>';
      if (num) return '<span class="tok-num">' + num + '</span>';
      if (word && (keywords.has(word) || (lang === 'sql' && keywords.has(word.toUpperCase())))) {
        return '<span class="tok-kw">' + word + '</span>';
      }
      return full;
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Drawer & Lightbox
     ------------------------------------------------------------------------ */
  function setMenuOpen(open) {
    elSidebar.classList.toggle('is-open', open);
    elBackdrop.hidden = !open;
    if (elOpenMenuBtn) {
      elOpenMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
  }

  function openLightbox(src, alt) {
    elLightboxImg.src = src;
    elLightboxImg.alt = alt || '';
    elLightboxCaption.textContent = alt || '';
    elLightbox.hidden = false;
  }

  function closeLightbox() {
    elLightbox.hidden = true;
    elLightboxImg.src = '';
  }

  /* ------------------------------------------------------------------------
     Shared Block Renderer (used in ProjectDetail & DocTech)
     ------------------------------------------------------------------------ */
  var codeStore = [];

  function renderBlock(block) {
    if (!block) return '';

    if (block.type === 'text') {
      return (
        '<div class="block-text">' +
        (block.content || [])
          .map(function (p) {
            return '<p>' + renderInlineCode(p) + '</p>';
          })
          .join('') +
        '</div>'
      );
    }

    if (block.type === 'points') {
      return (
        '<section class="block-points">' +
        '<h3 class="block-subhead">:: ' +
        escapeHtml(block.title) +
        '</h3>' +
        '<ul class="points-list">' +
        (block.items || [])
          .map(function (item) {
            return '<li><span class="point-chevron">&rsaquo;</span><span>' + renderInlineCode(item) + '</span></li>';
          })
          .join('') +
        '</ul>' +
        '</section>'
      );
    }

    if (block.type === 'flow') {
      var steps = block.steps || [];
      return (
        '<section>' +
        '<h3 class="block-subhead">:: ' +
        escapeHtml(block.title) +
        '</h3>' +
        '<ol class="flow-list">' +
        steps
          .map(function (step, idx) {
            var num = String(idx + 1).padStart(2, '0');
            var line = idx < steps.length - 1 ? '<span class="flow-line"></span>' : '';
            return (
              '<li class="flow-item">' +
              '<div class="flow-rail"><span class="flow-badge">' +
              num +
              '</span>' +
              line +
              '</div>' +
              '<p class="flow-step-text">' +
              renderInlineCode(step) +
              '</p>' +
              '</li>'
            );
          })
          .join('') +
        '</ol>' +
        '</section>'
      );
    }

    if (block.type === 'table') {
      return (
        '<section>' +
        '<h3 class="block-subhead">:: ' +
        escapeHtml(block.title) +
        '</h3>' +
        '<div class="table-scroll"><table class="data-table">' +
        '<thead><tr>' +
        (block.headers || [])
          .map(function (h) {
            return '<th>' + escapeHtml(h) + '</th>';
          })
          .join('') +
        '</tr></thead>' +
        '<tbody>' +
        (block.rows || [])
          .map(function (row) {
            return (
              '<tr>' +
              row
                .map(function (cell) {
                  return '<td>' + renderInlineCode(cell) + '</td>';
                })
                .join('') +
              '</tr>'
            );
          })
          .join('') +
        '</tbody></table></div>' +
        '</section>'
      );
    }

    if (block.type === 'image') {
      return (
        '<button type="button" class="block-image-btn" data-zoom-src="' +
        escapeHtml(block.src) +
        '" data-zoom-alt="' +
        escapeHtml(block.alt || '') +
        '">' +
        '<img src="' +
        escapeHtml(block.src) +
        '" alt="' +
        escapeHtml(block.alt || '') +
        '" loading="lazy" />' +
        '</button>'
      );
    }

    if (block.type === 'code') {
      var codeIdx = codeStore.length;
      codeStore.push(block.content || '');
      var lines = (block.content || '').split('\n');
      var lineNumbersHtml = lines
        .map(function (_, i) {
          return '<span>' + String(i + 1).padStart(2, '0') + '</span>';
        })
        .join('');
      var titleLabel = block.title
        ? '<span class="code-title"><span class="slash">//</span>' +
          escapeHtml(block.title.toLowerCase().replace(/\s+/g, '_')) +
          '</span>'
        : '<span></span>';

      return (
        '<section class="code-block">' +
        '<div class="code-header">' +
        titleLabel +
        '<button type="button" class="copy-btn" data-copy-idx="' +
        codeIdx +
        '">' +
        icon('copy') +
        ' <span>copy</span></button>' +
        '</div>' +
        '<div class="code-grid">' +
        '<div class="code-lines" aria-hidden="true">' +
        lineNumbersHtml +
        '</div>' +
        '<pre class="code-pre"><code>' +
        highlightCode(block.content || '', block.language || 'python') +
        '</code></pre>' +
        '</div>' +
        '</section>'
      );
    }

    return '';
  }

  /* ------------------------------------------------------------------------
     Hash Router Parsing
     ------------------------------------------------------------------------ */
  function parseRoute() {
    var raw = window.location.hash.replace(/^#/, '') || '/';
    var parts = raw.split('?');
    var path = parts[0] || '/';
    if (path.charAt(0) !== '/') path = '/' + path;
    var params = new URLSearchParams(parts[1] || '');
    return { path: path, params: params, full: path + (parts[1] ? '?' + parts[1] : '') };
  }

  /* ------------------------------------------------------------------------
     Sidebar Navigation Renderer
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    var route = parseRoute();
    var normalized = state.query.trim().toLowerCase();
    var isDocTechRoute = route.path === '/doc-tech';

    if (isDocTechRoute && !normalized) {
      state.isDocTechOpen = true;
      var activeTopicId = route.params.get('topic');
      if (activeTopicId) {
        var foundCat = DOC_TECH.find(function (c) {
          return c.topics.some(function (t) {
            return t.id === activeTopicId;
          });
        });
        if (foundCat) state.expandedDocCat = foundCat.id;
      }
    }

    var groups = [
      {
        label: 'Portfolio',
        iconName: 'home',
        items: [
          { label: 'About', to: '/?section=about' },
          { label: 'Education', to: '/?section=education' },
          { label: 'Recognition', to: '/?section=recognition' },
          { label: 'Skills', to: '/?section=skills' },
          { label: 'Focus', to: '/?section=focus' },
          { label: 'Selected Work', to: '/?section=projects' },
          { label: 'Field Notes', to: '/?section=beyond-data' },
          { label: 'Contact', to: '/?section=contact' }
        ]
      },
      {
        label: 'Projects',
        iconName: 'folder',
        items: [{ label: 'All Projects', to: '/projects' }].concat(
          PROJECTS.map(function (p) {
            return { label: p.shortTitle || p.title, to: '/projects/' + p.slug };
          })
        )
      },
      {
        label: 'Knowledge',
        iconName: 'book',
        hasDocTech: true,
        items: [{ label: 'Beyond Data', to: '/blog' }]
      },
      {
        label: 'Resume',
        iconName: 'file',
        items: [{ label: 'CV Hub (3 Roles)', to: '/resume' }]
      }
    ];

    function isLinkActive(to) {
      var seg = to.split('?');
      var toPath = seg[0];
      var toSearch = seg[1] || '';
      if (toSearch) {
        return route.path === toPath && (route.params.toString() === toSearch || (!route.params.toString() && toSearch === 'section=about'));
      }
      return route.path === toPath;
    }

    var html = '';

    groups.forEach(function (group) {
      var filteredItems = group.items.filter(function (item) {
        if (!normalized) return true;
        return (group.label + ' ' + item.label).toLowerCase().indexOf(normalized) !== -1;
      });

      var matchingDocCats = [];
      if (group.hasDocTech) {
        matchingDocCats = DOC_TECH.map(function (cat) {
          var topics = cat.topics.filter(function (t) {
            if (!normalized) return true;
            return ('doc-tech ' + cat.title + ' ' + t.title).toLowerCase().indexOf(normalized) !== -1;
          });
          return { cat: cat, topics: topics };
        }).filter(function (entry) {
          return entry.topics.length > 0;
        });
      }

      if (filteredItems.length === 0 && matchingDocCats.length === 0) return;

      html += '<div class="nav-group">';
      html += '<div class="nav-group-label"><span class="nav-group-icon">' + icon(group.iconName) + '</span>' + escapeHtml(group.label) + '</div>';
      html += '<div class="nav-list">';

      filteredItems.forEach(function (item) {
        var active = isLinkActive(item.to);
        html +=
          '<a href="#' +
          escapeHtml(item.to) +
          '" class="nav-link' +
          (active ? ' is-active' : '') +
          '" data-nav-link="1">' +
          '<span><span class="nav-marker">' +
          (active ? '&gt;' : '&middot;') +
          '</span>' +
          escapeHtml(item.label) +
          '</span></a>';
      });

      if (group.hasDocTech && (matchingDocCats.length > 0 || !normalized)) {
        var showAccordion = state.isDocTechOpen || Boolean(normalized);
        html += '<div>';
        html +=
          '<button type="button" class="nav-accordion-btn' +
          (isDocTechRoute ? ' is-active' : '') +
          '" id="toggle-doctech-btn" aria-expanded="' +
          (showAccordion ? 'true' : 'false') +
          '">' +
          '<span><span class="nav-marker">' +
          (isDocTechRoute ? '&gt;' : '&middot;') +
          '</span>Doc-Tech</span>' +
          icon(showAccordion ? 'chevronDown' : 'chevronRight') +
          '</button>';

        if (showAccordion) {
          html += '<div class="doctech-sublist">';
          matchingDocCats.forEach(function (entry) {
            var cat = entry.cat;
            var isCatOpen = state.expandedDocCat === cat.id || Boolean(normalized);
            html += '<div>';
            html +=
              '<button type="button" class="doctech-cat-btn" data-doc-cat="' +
              escapeHtml(cat.id) +
              '" aria-expanded="' +
              (isCatOpen ? 'true' : 'false') +
              '">' +
              '<span class="doctech-cat-title"><span class="doctech-cat-icon">' +
              icon(cat.icon || 'book') +
              '</span>' +
              escapeHtml(cat.title) +
              '</span>' +
              icon(isCatOpen ? 'chevronDown' : 'chevronRight') +
              '</button>';

            if (isCatOpen) {
              html += '<div class="doctech-topics">';
              entry.topics.forEach(function (topic) {
                var target = '/doc-tech?topic=' + topic.id;
                var activeTopic =
                  isDocTechRoute &&
                  (route.params.get('topic') === topic.id ||
                    (!route.params.get('topic') && DOC_TECH[0] && DOC_TECH[0].topics[0].id === topic.id));
                html +=
                  '<a href="#' +
                  escapeHtml(target) +
                  '" class="doctech-topic-link' +
                  (activeTopic ? ' is-active' : '') +
                  '" data-nav-link="1">' +
                  '<span class="nav-marker">' +
                  (activeTopic ? '&gt;' : '&middot;') +
                  '</span>' +
                  escapeHtml(topic.title) +
                  '</a>';
              });
              html += '</div>';
            }
            html += '</div>';
          });
          html += '</div>';
        }

        html += '</div>';
      }

      html += '</div></div>';
    });

    if (!html) {
      html = '<p class="status-line">no_workspace_match;</p>';
    }

    elNav.innerHTML = html;

    var toggleBtn = document.getElementById('toggle-doctech-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        state.isDocTechOpen = !state.isDocTechOpen;
        renderSidebar();
      });
    }

    elNav.querySelectorAll('[data-doc-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var catId = btn.getAttribute('data-doc-cat');
        state.expandedDocCat = state.expandedDocCat === catId ? null : catId;
        renderSidebar();
      });
    });

    elNav.querySelectorAll('[data-nav-link]').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Page View Renderers
     ------------------------------------------------------------------------ */
  function renderHome(params) {
    var edu = PROFILE.education || {};
    var previewNote = FIELD_NOTES[0];

    var journeyHtml = (PROFILE.journey || [])
      .map(function (item) {
        return (
          '<div class="journey-step">' +
          '<div class="journey-step-num">' +
          escapeHtml(item.step) +
          '</div>' +
          '<div class="journey-step-label">' +
          escapeHtml(item.label) +
          '</div>' +
          '<p class="journey-step-detail">' +
          escapeHtml(item.detail) +
          '</p>' +
          '</div>'
        );
      })
      .join('');

    var certsHtml = (edu.certificates || [])
      .map(function (cert) {
        return (
          '<div class="cert-item">' +
          '<span class="cert-icon">' +
          icon('checkCircle') +
          '</span>' +
          '<div>' +
          '<p class="cert-title">' +
          escapeHtml(cert.title) +
          ' <span style="font-weight:400;color:var(--text-muted)">(' +
          escapeHtml(cert.issuer) +
          ')</span></p>' +
          '<p class="cert-detail">' +
          escapeHtml(cert.detail) +
          '</p>' +
          '<a class="inline-link" href="' +
          escapeHtml(cert.url) +
          '" target="_blank" rel="noopener noreferrer">View PDF ' +
          icon('external') +
          '</a>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    var recognitionHtml = (PROFILE.recognition || [])
      .map(function (item) {
        return (
          '<div class="recognition-item">' +
          '<span class="recognition-icon">' +
          icon('award') +
          '</span>' +
          '<div>' +
          '<p class="recognition-kicker">' +
          escapeHtml(item.result) +
          ' &middot; ' +
          escapeHtml(item.date) +
          '</p>' +
          '<h3 class="recognition-title">' +
          escapeHtml(item.title) +
          '</h3>' +
          '<p class="recognition-detail">' +
          escapeHtml(item.detail) +
          '</p>' +
          '<a class="inline-link" href="' +
          escapeHtml(item.url) +
          '" target="_blank" rel="noopener noreferrer">Certificate ' +
          icon('external') +
          '</a>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    var skillsHtml = (PROFILE.skills || [])
      .map(function (group) {
        return (
          '<div class="skill-row">' +
          '<div class="skill-group-label">' +
          icon('database') +
          '<span>' +
          escapeHtml(group.label) +
          '</span></div>' +
          '<div class="tag-list">' +
          (group.items || [])
            .map(function (s) {
              return '<span class="tag">' + escapeHtml(s) + '</span>';
            })
            .join('') +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    var focusHtml = (PROFILE.focusAreas || [])
      .map(function (area) {
        return (
          '<article class="focus-card">' +
          '<h3>' +
          escapeHtml(area.title) +
          '</h3>' +
          '<p>' +
          escapeHtml(area.summary) +
          '</p>' +
          '<ul>' +
          (area.items || [])
            .map(function (it) {
              return '<li>' + escapeHtml(it) + '</li>';
            })
            .join('') +
          '</ul>' +
          '</article>'
        );
      })
      .join('');

    var selectedWorkHtml = PROJECTS.slice(0, 4)
      .map(function (project) {
        return (
          '<article class="work-item">' +
          '<p class="work-meta">' +
          escapeHtml(project.type) +
          ' &middot; ' +
          escapeHtml(project.period) +
          '</p>' +
          '<h3 class="work-title">' +
          escapeHtml(project.title) +
          '</h3>' +
          '<p class="work-summary">' +
          escapeHtml(project.summary) +
          '</p>' +
          '<div class="work-proofs">' +
          (project.highlights || [])
            .map(function (h) {
              return '<span>' + escapeHtml(h) + '</span>';
            })
            .join('') +
          '</div>' +
          '<div class="work-links">' +
          '<a class="detail-link" href="#/projects/' +
          escapeHtml(project.slug) +
          '">Read case study ' +
          icon('arrowRight') +
          '</a>' +
          '<a class="repo-link" href="' +
          escapeHtml(project.githubUrl) +
          '" target="_blank" rel="noopener noreferrer">GitHub</a>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    var beyondPreviewHtml = previewNote
      ? '<div class="beyond-preview-grid">' +
        '<img src="' +
        escapeHtml(previewNote.image) +
        '" alt="' +
        escapeHtml(previewNote.imageAlt) +
        '" loading="lazy" />' +
        '<div>' +
        '<h3 style="margin:0;font-size:15px;color:var(--text-primary)">' +
        escapeHtml(previewNote.title) +
        '</h3>' +
        '<p style="margin:10px 0 14px;font-size:12.5px;color:var(--text-secondary)">' +
        escapeHtml(previewNote.paragraphs[0]) +
        '</p>' +
        '<a class="inline-link" href="#/blog">View field notes ' +
        icon('arrowRight') +
        '</a>' +
        '</div>' +
        '</div>'
      : '';

    elApp.innerHTML =
      '<div class="page-container">' +
      '<section id="about" class="hero-section reveal">' +
      '<div>' +
      '<p class="prompt-line"><span class="prompt-user">' +
      escapeHtml(PROFILE.handle) +
      '@portfolio</span><span>:</span><span>~</span><span>$ whoami</span><span class="prompt-cursor" aria-hidden="true"></span></p>' +
      '<div class="template-banner">SAMPLE TEMPLATE &middot; ' +
      escapeHtml(PROFILE.motto) +
      '</div>' +
      '<h1 class="portfolio-title">' +
      escapeHtml(PROFILE.name) +
      '</h1>' +
      '<p class="hero-role">' +
      escapeHtml(PROFILE.role) +
      '</p>' +
      '<div class="hero-bio">' +
      (PROFILE.bio || [])
        .map(function (p) {
          return '<p>' + escapeHtml(p) + '</p>';
        })
        .join('') +
      '</div>' +
      '<div class="hero-meta-links">' +
      '<span class="meta-item">' +
      icon('mapPin') +
      ' ' +
      escapeHtml(PROFILE.location) +
      '</span>' +
      '<a class="meta-item" href="' +
      escapeHtml(PROFILE.github) +
      '" target="_blank" rel="noopener noreferrer">' +
      icon('github') +
      ' GitHub</a>' +
      '<a class="meta-item" href="mailto:' +
      escapeHtml(PROFILE.email) +
      '">' +
      icon('mail') +
      ' ' +
      escapeHtml(PROFILE.email) +
      '</a>' +
      '<span class="meta-item">' +
      icon('phone') +
      ' ' +
      escapeHtml(PROFILE.phone) +
      '</span>' +
      '</div>' +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary" href="#/projects">View projects ' +
      icon('arrowRight') +
      '</a>' +
      '<a class="btn btn-secondary" href="#/resume">CV Hub (3 Roles)</a>' +
      '<a class="btn btn-secondary" href="#/doc-tech">Doc-Tech Notes</a>' +
      '</div>' +
      '</div>' +
      '<div class="hero-avatar-wrap">' +
      '<img class="hero-avatar" src="' +
      escapeHtml(PROFILE.avatar) +
      '" alt="' +
      escapeHtml(PROFILE.name) +
      ' placeholder monogram" />' +
      '</div>' +
      '</section>' +
      '<div class="journey-strip reveal">' +
      journeyHtml +
      '</div>' +
      '<section id="education" class="editorial-section reveal">' +
      '<div><p class="section-eyebrow">Education</p></div>' +
      '<div>' +
      '<h2 class="section-heading">Academic foundation &amp; credentials</h2>' +
      '<div class="section-body">' +
      '<div class="edu-card">' +
      '<span class="edu-icon">' +
      icon('gradCap') +
      '</span>' +
      '<div>' +
      '<h3 class="edu-title">' +
      escapeHtml(edu.school) +
      '</h3>' +
      '<p class="edu-sub">' +
      escapeHtml(edu.degree) +
      ' &middot; ' +
      escapeHtml(edu.period) +
      ' &middot; GPA: ' +
      escapeHtml(edu.gpa) +
      '</p>' +
      '<p class="edu-coursework"><strong>Core Coursework:</strong> ' +
      escapeHtml((edu.coursework || []).join(', ')) +
      '.</p>' +
      '</div>' +
      '</div>' +
      '<div class="cert-grid">' +
      certsHtml +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section id="recognition" class="editorial-section reveal">' +
      '<div><p class="section-eyebrow">Recognition</p></div>' +
      '<div>' +
      '<h2 class="section-heading">Awards, honors &amp; certificates</h2>' +
      '<div class="section-body recognition-list">' +
      recognitionHtml +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section id="skills" class="editorial-section reveal">' +
      '<div><p class="section-eyebrow">Skills</p></div>' +
      '<div>' +
      '<h2 class="section-heading">Practical stack</h2>' +
      '<div class="section-body skills-groups">' +
      skillsHtml +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section id="focus" class="editorial-section reveal">' +
      '<div><p class="section-eyebrow">Focus</p></div>' +
      '<div>' +
      '<h2 class="section-heading">What I build across the ML lifecycle</h2>' +
      '<div class="section-body focus-grid">' +
      focusHtml +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section id="projects" class="editorial-section reveal">' +
      '<div><p class="section-eyebrow">Projects</p></div>' +
      '<div>' +
      '<h2 class="section-heading">Selected work</h2>' +
      '<div class="section-body work-list">' +
      selectedWorkHtml +
      '</div>' +
      '<div style="margin-top:22px"><a class="inline-link" href="#/projects">Explore all ' +
      PROJECTS.length +
      ' projects ' +
      icon('arrowRight') +
      '</a></div>' +
      '</div>' +
      '</section>' +
      '<section id="beyond-data" class="editorial-section reveal">' +
      '<div><p class="section-eyebrow">Field notes</p></div>' +
      '<div>' +
      '<h2 class="section-heading">Beyond Data</h2>' +
      '<div class="section-body">' +
      beyondPreviewHtml +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section id="contact" class="editorial-section reveal">' +
      '<div><p class="section-eyebrow">Contact</p></div>' +
      '<div>' +
      '<h2 class="section-heading">Open to internships, applied AI/ML projects &amp; technical conversations.</h2>' +
      '<p style="margin:12px 0 0;font-size:12.5px;color:var(--text-muted)">' +
      escapeHtml(PROFILE.email) +
      ' &middot; ' +
      escapeHtml(PROFILE.phone) +
      ' &middot; ' +
      escapeHtml(PROFILE.location) +
      '</p>' +
      '<div class="hero-actions" style="margin-top:18px">' +
      '<a class="btn btn-primary" href="mailto:' +
      escapeHtml(PROFILE.email) +
      '">' +
      icon('mail') +
      ' Email me</a>' +
      '<a class="btn btn-secondary" href="' +
      escapeHtml(PROFILE.github) +
      '" target="_blank" rel="noopener noreferrer">' +
      icon('github') +
      ' GitHub</a>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '</div>';

    var section = params.get('section');
    if (section) {
      window.setTimeout(function () {
        var targetEl = document.getElementById(section);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 45);
    }

    var homeSections = ['about', 'education', 'recognition', 'skills', 'focus', 'projects', 'beyond-data', 'contact'];
    function updateHomeSectionSpy() {
      var offset = 140;
      var activeSection = homeSections[0];
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        activeSection = homeSections[homeSections.length - 1];
      } else {
        homeSections.forEach(function (secId) {
          var secEl = document.getElementById(secId);
          if (secEl && secEl.getBoundingClientRect().top - offset <= 0) {
            activeSection = secId;
          }
        });
      }
      elNav.querySelectorAll('a.nav-link[href^="#/?section="]').forEach(function (link) {
        var href = link.getAttribute('href') || '';
        var linkSection = href.split('section=')[1] || '';
        var isMatch = linkSection === activeSection;
        link.classList.toggle('is-active', isMatch);
        var marker = link.querySelector('.nav-marker');
        if (marker) marker.textContent = isMatch ? '>' : '·';
      });
    }

    window.addEventListener('scroll', updateHomeSectionSpy, { passive: true });
    if (!section) updateHomeSectionSpy();
    state.tocCleanup = function () {
      window.removeEventListener('scroll', updateHomeSectionSpy);
    };
  }

  function renderProjects() {
    var categories = ['All'];
    PROJECTS.forEach(function (p) {
      if (p.category && categories.indexOf(p.category) === -1) categories.push(p.category);
    });

    var visible = PROJECTS.filter(function (p) {
      return state.activeProjectFilter === 'All' || p.category === state.activeProjectFilter;
    });

    var filterHtml = categories
      .map(function (cat) {
        var active = state.activeProjectFilter === cat;
        return (
          '<button type="button" class="filter-pill' +
          (active ? ' is-active' : '') +
          '" data-proj-filter="' +
          escapeHtml(cat) +
          '">' +
          escapeHtml(cat) +
          '</button>'
        );
      })
      .join('');

    var cardsHtml = visible
      .map(function (project) {
        return (
          '<article class="project-card">' +
          '<a href="#/projects/' +
          escapeHtml(project.slug) +
          '" class="project-card-cover" aria-label="Read case study: ' +
          escapeHtml(project.title) +
          '">' +
          '<img src="' +
          escapeHtml(project.cover) +
          '" alt="' +
          escapeHtml(project.title) +
          '" loading="lazy" />' +
          '</a>' +
          '<div class="project-card-body">' +
          '<p class="project-card-type">' +
          escapeHtml(project.type) +
          ' &middot; ' +
          escapeHtml(project.period) +
          '</p>' +
          '<h2 class="project-card-title"><a href="#/projects/' +
          escapeHtml(project.slug) +
          '">' +
          escapeHtml(project.title) +
          '</a></h2>' +
          '<p class="project-card-desc">' +
          escapeHtml(project.summary) +
          '</p>' +
          '<div class="project-highlights">' +
          (project.highlights || [])
            .map(function (h) {
              return '<span>' + escapeHtml(h) + '</span>';
            })
            .join('') +
          '</div>' +
          '<div class="project-tech">' +
          (project.tech || [])
            .map(function (t) {
              return '<span class="tech-chip">' + escapeHtml(t) + '</span>';
            })
            .join('') +
          '</div>' +
          '<div class="project-card-footer">' +
          '<a href="#/projects/' +
          escapeHtml(project.slug) +
          '" class="card-cta">Read case study ' +
          icon('arrowRight') +
          '</a>' +
          '<a href="' +
          escapeHtml(project.githubUrl) +
          '" target="_blank" rel="noopener noreferrer" class="card-github-btn" aria-label="' +
          escapeHtml(project.title) +
          ' GitHub repository">' +
          icon('github') +
          '</a>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    elApp.innerHTML =
      '<div class="page-container wide">' +
      '<header class="page-header">' +
      '<p class="prompt-line"><span class="prompt-user">' +
      escapeHtml(PROFILE.handle) +
      '@portfolio</span><span>:</span><span>~/projects</span><span>$ ls --selected</span></p>' +
      '<h1 class="page-h1"><span class="hash-mark">#</span>Selected Projects</h1>' +
      '<p class="page-lead">// Data Science, Deep Learning, and MLOps systems built with an emphasis on leakage-aware validation, reproducibility, and measurable operational outcomes.</p>' +
      '<div class="filter-bar">' +
      filterHtml +
      '</div>' +
      '</header>' +
      '<div class="projects-grid">' +
      cardsHtml +
      '</div>' +
      '</div>';

    elApp.querySelectorAll('[data-proj-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeProjectFilter = btn.getAttribute('data-proj-filter');
        renderProjects();
      });
    });
  }

  function renderProjectDetail(slug) {
    var project = PROJECTS.find(function (p) {
      return p.slug === slug;
    });

    if (!project) {
      window.location.hash = '#/projects';
      return;
    }

    var sections = project.sections || [];
    var sectionsHtml = sections
      .map(function (sec) {
        return (
          '<section class="case-study-section">' +
          '<h2 class="case-study-h2" id="' +
          escapeHtml(sec.id) +
          '">' +
          escapeHtml(sec.heading) +
          '</h2>' +
          '<div class="blocks-stack">' +
          (sec.blocks || []).map(renderBlock).join('') +
          '</div>' +
          '</section>'
        );
      })
      .join('');

    var tocHtml = sections
      .map(function (sec) {
        return (
          '<li><button type="button" class="toc-btn" data-toc-target="' +
          escapeHtml(sec.id) +
          '">' +
          escapeHtml(sec.heading) +
          '</button></li>'
        );
      })
      .join('');

    elApp.innerHTML =
      '<div class="page-container wide">' +
      '<a href="#/projects" class="back-link">' +
      icon('arrowLeft') +
      ' Back to Projects</a>' +
      '<div class="detail-layout">' +
      '<div>' +
      '<a href="' +
      escapeHtml(project.githubUrl) +
      '" target="_blank" rel="noopener noreferrer" class="github-repo-card">' +
      '<div class="repo-card-title"><span class="repo-card-prefix">GitHub / </span>' +
      escapeHtml(project.repoName) +
      '</div>' +
      '<p class="repo-card-desc">' +
      escapeHtml(project.summary) +
      '</p>' +
      '<div class="repo-card-meta">' +
      (project.tech || [])
        .map(function (t) {
          return '<span>' + escapeHtml(t) + '</span>';
        })
        .join('') +
      '</div>' +
      '</a>' +
      '<h1 class="case-study-h1">' +
      escapeHtml(project.title) +
      '</h1>' +
      '<p class="work-meta" style="margin-bottom:18px">' +
      escapeHtml(project.type) +
      ' &middot; ' +
      escapeHtml(project.period) +
      '</p>' +
      sectionsHtml +
      '</div>' +
      '<aside class="toc-box" aria-label="Table of Contents">' +
      '<h3 class="toc-title">Table of Contents</h3>' +
      '<ul class="toc-list">' +
      tocHtml +
      '</ul>' +
      '</aside>' +
      '</div>' +
      '</div>';

    elApp.querySelectorAll('[data-toc-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(btn.getAttribute('data-toc-target'));
        if (target) {
          var y = target.getBoundingClientRect().top + window.pageYOffset - 72;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      });
    });

    function updateTocScroll() {
      var offset = 130;
      var activeId = sections[0] ? sections[0].id : '';
      sections.forEach(function (sec) {
        var el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top - offset < 0) {
          activeId = sec.id;
        }
      });
      elApp.querySelectorAll('[data-toc-target]').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-toc-target') === activeId);
      });
    }

    window.addEventListener('scroll', updateTocScroll, { passive: true });
    updateTocScroll();
    state.tocCleanup = function () {
      window.removeEventListener('scroll', updateTocScroll);
    };
  }

  function renderDocTech(params) {
    var flatTopics = [];
    DOC_TECH.forEach(function (cat) {
      cat.topics.forEach(function (t) {
        flatTopics.push({ cat: cat, topic: t });
      });
    });

    if (flatTopics.length === 0) {
      elApp.innerHTML = '<div class="page-container"><p>No Doc-Tech notes found.</p></div>';
      return;
    }

    var requestedId = params.get('topic');
    var currentIndex = flatTopics.findIndex(function (entry) {
      return entry.topic.id === requestedId;
    });
    if (currentIndex === -1) currentIndex = 0;

    var current = flatTopics[currentIndex];
    var activeCat = current.cat;
    var activeTopic = current.topic;
    var prevEntry = currentIndex > 0 ? flatTopics[currentIndex - 1] : null;
    var nextEntry = currentIndex < flatTopics.length - 1 ? flatTopics[currentIndex + 1] : null;

    var selectHtml = DOC_TECH.map(function (cat) {
      return (
        '<optgroup label="' +
        escapeHtml(cat.title) +
        '">' +
        cat.topics
          .map(function (t) {
            var selected = t.id === activeTopic.id ? ' selected' : '';
            return '<option value="' + escapeHtml(t.id) + '"' + selected + '>' + escapeHtml(t.title) + '</option>';
          })
          .join('') +
        '</optgroup>'
      );
    }).join('');

    var asciiArt = [
      '████████╗███████╗ ██████╗██╗  ██╗    ██████╗  ██████╗  ██████╗',
      '╚══██╔══╝██╔════╝██╔════╝██║  ██║    ██╔══██╗██╔═══██╗██╔════╝',
      '   ██║   █████╗  ██║     ███████║    ██║  ██║██║   ██║██║     ',
      '   ██║   ██╔══╝  ██║     ██╔══██║    ██║  ██║██║   ██║██║     ',
      '   ██║   ███████╗╚██████╗██║  ██║    ██████╔╝╚██████╔╝╚██████╗',
      '   ╚═╝   ╚══════╝ ╚═════╝╚═╝  ╚═╝    ╚═════╝  ╚═════╝  ╚═════╝'
    ].join('\n');

    elApp.innerHTML =
      '<div class="page-container">' +
      '<header style="border-bottom:1px solid var(--border-subtle);padding-bottom:26px">' +
      '<p class="prompt-line">' +
      '<span class="prompt-user">' +
      escapeHtml(PROFILE.handle) +
      '@tech-doc</span>' +
      '<span>:</span>' +
      '<span>~/' +
      escapeHtml(activeCat.id) +
      '</span>' +
      '<span class="prompt-user">$</span>' +
      '<span>open ' +
      escapeHtml(activeTopic.id) +
      '.md</span>' +
      '<span class="prompt-cursor" aria-hidden="true"></span>' +
      '</p>' +
      '<pre class="ascii-banner" aria-hidden="true">' +
      escapeHtml(asciiArt) +
      '</pre>' +
      '<div class="doctech-mobile-select">' +
      '<label for="doctech-select" style="display:block;font-size:10px;color:var(--text-dim);margin-bottom:6px">select_note:</label>' +
      '<select id="doctech-select">' +
      selectHtml +
      '</select>' +
      '</div>' +
      '<div class="doctech-meta-row">' +
      '<span class="doctech-cat-badge">' +
      escapeHtml(activeCat.title) +
      '</span>' +
      '<span>source: ' +
      escapeHtml(activeCat.source) +
      '</span>' +
      '<span>' +
      activeCat.topics.length +
      ' notes</span>' +
      '</div>' +
      '</header>' +
      '<article class="doctech-article">' +
      '<div class="doctech-topic-header">' +
      '<span class="doctech-hash">' +
      icon('hash') +
      '</span>' +
      '<div>' +
      '<h1 class="doctech-topic-title">' +
      escapeHtml(activeTopic.title) +
      '</h1>' +
      '<p class="doctech-topic-summary">// ' +
      escapeHtml(activeTopic.summary) +
      '</p>' +
      '</div>' +
      '</div>' +
      '<div class="blocks-stack" style="margin-top:28px">' +
      (activeTopic.details || []).map(renderBlock).join('') +
      '</div>' +
      '<div class="doctech-eof">' +
      '<span>eof &middot; ' +
      escapeHtml(activeCat.source) +
      '</span>' +
      '<div class="pager-links">' +
      (prevEntry ? '<a href="#/doc-tech?topic=' + escapeHtml(prevEntry.topic.id) + '">&larr; ' + escapeHtml(prevEntry.topic.title) + '</a>' : '') +
      (nextEntry ? '<a href="#/doc-tech?topic=' + escapeHtml(nextEntry.topic.id) + '">' + escapeHtml(nextEntry.topic.title) + ' &rarr;</a>' : '') +
      '</div>' +
      '</div>' +
      '</article>' +
      '</div>';

    var selectEl = document.getElementById('doctech-select');
    if (selectEl) {
      selectEl.addEventListener('change', function () {
        window.location.hash = '#/doc-tech?topic=' + encodeURIComponent(selectEl.value);
      });
    }
  }

  function renderBlog() {
    var notesHtml = FIELD_NOTES.map(function (note) {
      return (
        '<article id="' +
        escapeHtml(note.id) +
        '" class="field-note-article reveal">' +
        '<div class="page-container">' +
        '<div class="field-note-grid">' +
        '<div>' +
        '<span style="color:var(--accent-primary)">' +
        icon('compass') +
        '</span>' +
        '<p class="section-eyebrow" style="margin-top:12px">' +
        escapeHtml(note.eyebrow) +
        '</p>' +
        '<p style="margin:6px 0 0;font-size:11px;color:var(--text-dim)">' +
        escapeHtml(note.tag) +
        '</p>' +
        '</div>' +
        '<div>' +
        '<h2 class="section-heading">' +
        escapeHtml(note.title) +
        '</h2>' +
        '<div style="margin-top:18px;font-size:13px;line-height:1.8;color:var(--text-secondary)">' +
        (note.paragraphs || [])
          .map(function (p) {
            return '<p style="margin:0 0 14px">' + escapeHtml(p) + '</p>';
          })
          .join('') +
        '</div>' +
        '</div>' +
        '</div>' +
        '<figure class="field-note-figure">' +
        '<img src="' +
        escapeHtml(note.image) +
        '" alt="' +
        escapeHtml(note.imageAlt) +
        '" data-zoom-src="' +
        escapeHtml(note.image) +
        '" data-zoom-alt="' +
        escapeHtml(note.caption) +
        '" loading="lazy" />' +
        '<figcaption>' +
        escapeHtml(note.caption) +
        '</figcaption>' +
        '</figure>' +
        '</div>' +
        '</article>'
      );
    }).join('');

    elApp.innerHTML =
      '<div class="page-container" style="padding-bottom:24px">' +
      '<p class="prompt-line"><span class="prompt-user">' +
      escapeHtml(PROFILE.handle) +
      '@portfolio</span><span>:</span><span>~/beyond-data</span><span>$ open field-notes.md</span></p>' +
      '<div style="margin-top:26px">' +
      '<p class="section-eyebrow">Field notes / outside the terminal</p>' +
      '<h1 class="portfolio-title">Beyond Data</h1>' +
      '<p class="page-lead">A lightweight template space for competitions, volunteer experiences, and reflections outside code and benchmarks.</p>' +
      '</div>' +
      '</div>' +
      notesHtml;
  }

  function renderResume() {
    var resumes = PROFILE.resumes || [];
    var active =
      resumes.find(function (r) {
        return r.id === state.activeResumeId;
      }) || resumes[0];

    var tabsHtml = resumes
      .map(function (r) {
        var isSel = active && r.id === active.id;
        return (
          '<button type="button" class="cv-tab' +
          (isSel ? ' is-active' : '') +
          '" data-cv-tab="' +
          escapeHtml(r.id) +
          '">' +
          escapeHtml(r.role) +
          '</button>'
        );
      })
      .join('');

    var panelHtml = active
      ? '<div class="cv-panel">' +
        '<div class="cv-panel-header">' +
        '<div>' +
        '<p class="section-eyebrow" style="margin-bottom:6px">Tailored Track</p>' +
        '<h2 style="margin:0;font-size:20px;color:var(--text-primary)">' +
        escapeHtml(PROFILE.name) +
        ' — ' +
        escapeHtml(active.role) +
        '</h2>' +
        '<p style="margin:6px 0 0;font-size:12px;color:var(--accent-secondary)">' +
        escapeHtml(active.tagline) +
        '</p>' +
        '</div>' +
        '<div class="hero-actions" style="margin-top:0">' +
        '<a class="btn btn-primary" href="' +
        escapeHtml(active.localFile) +
        '" target="_blank" rel="noopener noreferrer">Open HTML CV ' +
        icon('external') +
        '</a>' +
        '<a class="btn btn-secondary" href="' +
        escapeHtml(active.githubUrl) +
        '" target="_blank" rel="noopener noreferrer">' +
        icon('github') +
        ' GitHub Source</a>' +
        '</div>' +
        '</div>' +
        '<div class="cv-section-block">' +
        '<h3>Professional Summary</h3>' +
        '<p style="margin:0;font-size:13px;line-height:1.75;color:var(--text-secondary)">' +
        escapeHtml(active.summary) +
        '</p>' +
        '</div>' +
        '<div class="cv-section-block">' +
        '<h3>Core Skill Highlights</h3>' +
        '<ul class="points-list">' +
        (active.coreSkills || [])
          .map(function (s) {
            return '<li><span class="point-chevron">&rsaquo;</span><span>' + escapeHtml(s) + '</span></li>';
          })
          .join('') +
        '</ul>' +
        '</div>' +
        '<div class="cv-section-block">' +
        '<h3>Featured Projects in this CV</h3>' +
        '<div class="work-list" style="gap:16px">' +
        (active.selectedProjects || [])
          .map(function (proj) {
            return (
              '<div class="work-item">' +
              '<p class="work-meta">' +
              escapeHtml(proj.period) +
              '</p>' +
              '<h4 class="work-title" style="font-size:14.5px">' +
              escapeHtml(proj.name) +
              '</h4>' +
              '<p class="work-proofs" style="margin-top:6px"><span>' +
              escapeHtml(proj.metric) +
              '</span></p>' +
              '<div class="work-links" style="margin-top:8px"><a class="detail-link" href="#/projects/' +
              escapeHtml(proj.slug) +
              '">Read case study ' +
              icon('arrowRight') +
              '</a></div>' +
              '</div>'
            );
          })
          .join('') +
        '</div>' +
        '</div>' +
        '</div>'
      : '';

    elApp.innerHTML =
      '<div class="page-container">' +
      '<header class="page-header">' +
      '<p class="prompt-line"><span class="prompt-user">' +
      escapeHtml(PROFILE.handle) +
      '@portfolio</span><span>:</span><span>~/resume</span><span>$ ls -l ./CV/*.html</span></p>' +
      '<h1 class="page-h1"><span class="hash-mark">#</span>Resume &amp; CV Hub</h1>' +
      '<p class="page-lead">// Switch between the three tailored CV versions already stored in the repository (Data Scientist, ML Engineer, AI Engineer) or open their printable HTML files directly.</p>' +
      '</header>' +
      '<div class="cv-tabs" role="tablist">' +
      tabsHtml +
      '</div>' +
      panelHtml +
      '</div>';

    elApp.querySelectorAll('[data-cv-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeResumeId = btn.getAttribute('data-cv-tab');
        renderResume();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Post-Render Wiring: Copy Buttons, Zoom Lightbox, Scroll Reveal
     ------------------------------------------------------------------------ */
  function bindViewInteractions() {
    elApp.querySelectorAll('[data-copy-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-copy-idx'));
        var text = codeStore[idx] || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            btn.classList.add('is-copied');
            btn.querySelector('span').textContent = 'copied';
            window.setTimeout(function () {
              btn.classList.remove('is-copied');
              btn.querySelector('span').textContent = 'copy';
            }, 1500);
          });
        }
      });
    });

    elApp.querySelectorAll('[data-zoom-src]').forEach(function (el) {
      el.addEventListener('click', function () {
        openLightbox(el.getAttribute('data-zoom-src'), el.getAttribute('data-zoom-alt'));
      });
    });

    var revealEls = elApp.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  }

  /* ------------------------------------------------------------------------
     Router Dispatcher
     ------------------------------------------------------------------------ */
  function renderRoute() {
    if (typeof state.tocCleanup === 'function') {
      state.tocCleanup();
      state.tocCleanup = null;
    }

    codeStore = [];
    var route = parseRoute();
    renderSidebar();

    if (route.path === '/' || route.path === '') {
      renderHome(route.params);
    } else if (route.path === '/projects') {
      renderProjects();
    } else if (route.path.indexOf('/projects/') === 0) {
      var slug = route.path.slice('/projects/'.length);
      renderProjectDetail(slug);
    } else if (route.path === '/doc-tech') {
      renderDocTech(route.params);
    } else if (route.path === '/blog') {
      renderBlog();
    } else if (route.path === '/resume') {
      renderResume();
    } else {
      window.location.hash = '#/';
      return;
    }

    if (!route.params.get('section')) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    bindViewInteractions();
  }

  /* ------------------------------------------------------------------------
     Shell Initialization & Global Keyboard Shortcuts
     ------------------------------------------------------------------------ */
  function initShellChrome() {
    document.querySelectorAll('.brand-icon').forEach(function (el) {
      el.innerHTML = icon('terminal');
    });
    var searchIconEl = document.getElementById('sidebar-search-icon');
    if (searchIconEl) searchIconEl.innerHTML = icon('search');
    if (elOpenMenuBtn) elOpenMenuBtn.innerHTML = icon('menu');
    if (elCloseMenuBtn) elCloseMenuBtn.innerHTML = icon('x');

    var socialsEl = document.getElementById('sidebar-socials');
    if (socialsEl) {
      socialsEl.innerHTML =
        '<a class="social-link" href="' +
        escapeHtml(PROFILE.github || 'https://github.com/lqb464') +
        '" target="_blank" rel="noopener noreferrer" aria-label="GitHub">' +
        icon('github') +
        '</a>' +
        '<a class="social-link" href="mailto:' +
        escapeHtml(PROFILE.email || 'lqb464@gmail.com') +
        '" aria-label="Email">' +
        icon('mail') +
        '</a>';
    }

    var statusEl = document.getElementById('sidebar-status-text');
    if (statusEl && PROFILE.statusText) {
      statusEl.textContent = PROFILE.statusText;
    }

    if (elOpenMenuBtn) {
      elOpenMenuBtn.addEventListener('click', function () {
        setMenuOpen(true);
      });
    }
    if (elCloseMenuBtn) {
      elCloseMenuBtn.addEventListener('click', function () {
        setMenuOpen(false);
      });
    }
    if (elBackdrop) {
      elBackdrop.addEventListener('click', function () {
        setMenuOpen(false);
      });
    }

    if (elSearchInput) {
      elSearchInput.addEventListener('input', function (e) {
        state.query = e.target.value || '';
        renderSidebar();
      });
    }

    if (elLightboxClose) {
      elLightboxClose.addEventListener('click', closeLightbox);
    }
    if (elLightbox) {
      elLightbox.addEventListener('click', function (e) {
        if (e.target === elLightbox) closeLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!elLightbox.hidden) {
          closeLightbox();
          return;
        }
        if (elSidebar.classList.contains('is-open')) {
          setMenuOpen(false);
          return;
        }
        if (document.activeElement === elSearchInput && state.query) {
          state.query = '';
          elSearchInput.value = '';
          renderSidebar();
        }
      }

      if (
        e.key === '/' &&
        document.activeElement !== elSearchInput &&
        !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement && document.activeElement.tagName) || '')
      ) {
        e.preventDefault();
        if (elSearchInput) elSearchInput.focus();
      }
    });
  }

  initShellChrome();
  window.addEventListener('hashchange', renderRoute);
  renderRoute();
})();
