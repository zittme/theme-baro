(function () {
	function ready(fn) { if (document.readyState !== 'loading') { fn(); } else { document.addEventListener('DOMContentLoaded', fn); } }
	ready(function () {
		var root = document.documentElement;
		document.querySelectorAll('[data-bl-mode]').forEach(function (modeBtn) {
			modeBtn.addEventListener('click', function () {
				var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
				root.setAttribute('data-theme', next);
				document.body.classList.remove('color_scheme_light', 'color_scheme_dark');
				document.body.classList.add('color_scheme_' + next);
				try { localStorage.setItem('baro-theme', next); } catch (e) {}
			});
		});

		var drawer = document.getElementById('blDrawer');
		var drawerBtn = document.querySelector('[data-bl-drawer-open]');
		if (drawer && drawerBtn) {
			var setDrawer = function (open) {
				drawer.hidden = !open;
				drawerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
				document.body.classList.toggle('bl-drawer-on', open);
				if (open) { var x = drawer.querySelector('.bl-drawer-x'); if (x) { x.focus(); } } else { drawerBtn.focus(); }
			};
			drawerBtn.addEventListener('click', function () { setDrawer(true); });
			drawer.querySelectorAll('[data-bl-drawer-close]').forEach(function (el) { el.addEventListener('click', function () { setDrawer(false); }); });
			document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) { setDrawer(false); } });
		}

		var mega = document.getElementById('blMega');
		var megaBtn = document.querySelector('[data-bl-mega]');
		function setMega(open) {
			if (!mega) { return; }
			mega.hidden = !open;
			if (megaBtn) { megaBtn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
		}
		if (megaBtn) {
			megaBtn.addEventListener('click', function () { setMega(mega.hidden); });
		}
		var megaTab = document.querySelector('[data-bl-mega-tab]');
		if (megaTab && mega) {
			megaTab.addEventListener('click', function (e) { e.preventDefault(); setMega(mega.hidden); });
		}
		if (mega) {
			mega.querySelectorAll('[data-bl-cat]').forEach(function (a) {
				var show = function () {
					var idx = a.getAttribute('data-bl-cat');
					mega.querySelectorAll('[data-bl-cat]').forEach(function (b) { b.classList.toggle('is-on', b === a); });
					mega.querySelectorAll('[data-bl-pane]').forEach(function (p) { p.hidden = p.getAttribute('data-bl-pane') !== idx; });
				};
				a.addEventListener('mouseenter', show);
				a.addEventListener('focus', show);
				a.addEventListener('click', function (e) {
					if (window.matchMedia('(max-width: 767px)').matches && !a.classList.contains('is-on')) { e.preventDefault(); show(); }
				});
			});
			document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMega(false); } });
			document.addEventListener('click', function (e) {
				if (!mega.hidden && !e.target.closest('#blMega') && !e.target.closest('[data-bl-mega]') && !e.target.closest('[data-bl-mega-tab]')) { setMega(false); }
			});
		}

		var search = document.querySelector('[data-bl-search]');
		if (search) {
			var input = search.querySelector('input[type="search"]');
			var panel = search.querySelector('.bl-suggest');
			if (input && panel) {
				input.addEventListener('focus', function () { panel.hidden = false; });
				document.addEventListener('click', function (e) { if (!e.target.closest('[data-bl-search]')) { panel.hidden = true; } });
				input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { panel.hidden = true; } });
			}
			var tab = document.querySelector('[data-bl-search-tab]');
			if (tab && input) {
				tab.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo(0, 0); input.focus(); });
			}
		}

		var langBox = document.querySelector('[data-bl-lang]');
		if (langBox) {
			var langBtn = langBox.querySelector('.bl-lang-btn');
			var langList = langBox.querySelector('.bl-lang-list');
			var setLang = function (open) {
				langList.hidden = !open;
				langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
			};
			langBtn.addEventListener('click', function () { setLang(langList.hidden); });
			document.addEventListener('click', function (e) { if (!e.target.closest('[data-bl-lang]')) { setLang(false); } });
			document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !langList.hidden) { setLang(false); langBtn.focus(); } });
		}
		document.querySelectorAll('[data-bl-lang-nav]').forEach(function (sel) {
			sel.addEventListener('change', function () { if (sel.value) { location.href = sel.value; } });
		});

		if (document.querySelector('.b-buybar')) { document.body.classList.add('bl-has-buybar'); }
	});
})();
