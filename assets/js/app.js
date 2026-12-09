// 渲染逻辑：菜单 -> 列表 -> 详情
(function () {
  const menuEl = document.getElementById("menu");
  const listTitleEl = document.getElementById("list-title");
  const itemListEl = document.getElementById("item-list");
  const detailPaneEl = document.getElementById("detail-pane");

  let currentMenu = SITE.menus[0];
  let currentItem = null;

  function renderMenu() {
    menuEl.innerHTML = "";
    SITE.menus.forEach((m) => {
      const li = document.createElement("li");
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
      <div class="detail-meta">${currentItem.desc}</div>
      <div class="detail-body">${currentItem.body}</div>
    `;
  }

  renderMenu();
  renderList();
  renderDetail();
})();
