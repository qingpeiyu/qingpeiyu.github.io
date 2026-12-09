// 渲染逻辑：菜单 -> 列表 -> 详情
(function () {
  const menuEl = document.getElementById("menu");
  const listTitleEl = document.getElementById("list-title");
  const itemListEl = document.getElementById("item-list");
  const detailPaneEl = document.getElementById("detail-pane");

  // 菜单 = 简介/项目 + 印象笔记迁移的笔记本 + 链接
  function fmtDate(ts) {
    const d = new Date(ts * 1000);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}/${p(d.getMonth() + 1)}/${p(d.getDate())}`;
  }

  // 笔记本按名称中的编号从小到大排序，无编号的排后面
  function notebookOrder(name) {
    const m = name.match(/【(\d+)】/) || name.match(/^(\d+)/);
    return m ? parseInt(m[1], 10) : Number.MAX_SAFE_INTEGER;
  }

  const noteMenus = (typeof NOTES_DATA !== "undefined" ? NOTES_DATA : [])
    .slice()
    .sort((a, b) => {
      const oa = notebookOrder(a.name);
      const ob = notebookOrder(b.name);
      return oa === ob ? 0 : oa - ob;
    })
    .map((nb, i) => ({
      id: "nb-" + i,
      icon: "📓",
      label: nb.name,
      items: nb.notes.map((n) => ({
        title: n.title,
        desc: `${fmtDate(n.created)} ${n.desc}`,
        body: n.html,
        date: n.created,
      })),
    })
  );

  // 12 个笔记本归入可折叠的「技术笔记」分组
  const notesGroup = {
    id: "notes-group",
    icon: "📓",
    label: "技术笔记",
    children: noteMenus,
  };

  const menus = [
    ...SITE.menus.slice(0, 2),      // 简介、项目
    notesGroup,                      // 技术笔记（折叠）
    ...SITE.menus.slice(2),          // 链接
  ];

  let currentMenu = menus[0];
  let currentItem = null;
  let notesExpanded = false;

  function renderMenu() {
    menuEl.innerHTML = "";
    menus.forEach((m) => {
      const li = document.createElement("li");

      // 可折叠分组
      if (m.children) {
        const activeInGroup = m.children.some((c) => c.id === currentMenu.id);
        li.classList.add("menu-group");
        if (notesExpanded) li.classList.add("expanded");
        if (activeInGroup) li.classList.add("active");
        li.innerHTML = `
          <span class="icon">${m.icon}</span>
          <span class="label">${m.label}</span>
          <span class="arrow">${notesExpanded ? "▾" : "▸"}</span>
        `;
        li.addEventListener("click", () => {
          notesExpanded = !notesExpanded;
          renderMenu();
        });
        menuEl.appendChild(li);

        // 展开时渲染子项
        if (notesExpanded) {
          m.children.forEach((c) => {
            const sub = document.createElement("li");
            sub.classList.add("sub-item");
            if (c.id === currentMenu.id) sub.classList.add("active");
            sub.innerHTML = `<span class="label">${c.label}</span>`;
            sub.addEventListener("click", () => {
              currentMenu = c;
              currentItem = null;
              renderMenu();
              renderList();
              renderDetail();
            });
            menuEl.appendChild(sub);
          });
        }
        return;
      }

      // 普通菜单项
      if (m.id === currentMenu.id) li.classList.add("active");
      li.innerHTML = `<span class="icon">${m.icon}</span><span class="label">${m.label}</span>`;
      li.addEventListener("click", () => {
        currentMenu = m;
        currentItem = null;
        renderMenu();
        renderList();
        renderDetail();
      });
      menuEl.appendChild(li);
    });
  }

  function renderList() {
    listTitleEl.textContent = `${currentMenu.icon} ${currentMenu.label}`;
    itemListEl.innerHTML = "";
    currentMenu.items.forEach((item) => {
      const li = document.createElement("li");
      if (currentItem && item.title === currentItem.title) li.classList.add("active");
      li.innerHTML = `
        <div class="item-title">${item.title}</div>
        <div class="item-desc">${item.desc}</div>
      `;
      li.addEventListener("click", () => {
        currentItem = item;
        renderList();
        renderDetail();
      });
      itemListEl.appendChild(li);
    });
  }

  function renderDetail() {
    if (!currentItem) {
      detailPaneEl.innerHTML = `
        <div class="placeholder">
          <div style="font-size:40px">📄</div>
          <div>从左侧列表选择一项查看详情</div>
        </div>
      `;
      return;
    }
    detailPaneEl.innerHTML = `
      <h1 class="detail-title">${currentItem.title}</h1>
      <div class="detail-meta">${currentItem.date ? fmtDate(currentItem.date) : currentItem.desc}</div>
      <div class="detail-body">${currentItem.body}</div>
    `;
  }

  renderMenu();
  renderList();
  renderDetail();
})();
