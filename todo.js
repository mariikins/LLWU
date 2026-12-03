// ===== LLWU TO DO =====
// A personal checklist. Tasks are saved in this browser (localStorage).
// Use Export / Import to back them up or move them to another computer.

const TODO_KEY = "llwu-todo";
const TODO_TAGS = ["Research", "Making", "Writing", "Website", "Other"];
let todoFilter = "open", todoTag = "All";

function loadTodos() { try { return JSON.parse(localStorage.getItem(TODO_KEY)) || []; } catch { return []; } }
function saveTodos(t) { try { localStorage.setItem(TODO_KEY, JSON.stringify(t)); } catch {} }

const todoDue = (d) => {
  if (!d) return "";
  const days = Math.round((new Date(d + "T00:00") - new Date(new Date().toDateString())) / 86400000);
  const label = new Date(d + "T00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const cls = days < 0 ? "late" : days <= 2 ? "soon" : "";
  const rel = days < 0 ? `${-days}d late` : days === 0 ? "today" : days === 1 ? "tomorrow" : `in ${days}d`;
  return `<span class="todo-due ${cls}">${label} · ${rel}</span>`;
};

function renderTodo() {
  const el = $("#view-todo");
  if (!el) return;
  el.innerHTML = `
    <header class="view-head">
      <h1>To Do</h1>
      <p class="muted">Write tasks, check them off. Saved in this browser; export to keep a backup.</p>
    </header>
    <form class="todo-form" id="todoForm">
      <input id="todoText" placeholder="Add a task…" autocomplete="off" required />
      <select id="todoTag">${TODO_TAGS.map((t) => `<option>${t}</option>`).join("")}</select>
      <input id="todoDate" type="date" title="Due date (optional)" />
      <button type="submit" class="btn">Add</button>
    </form>
    <div class="todo-bar">
      <div class="filters" id="todoFilters" style="margin:0"></div>
      <div class="filters" id="todoTags" style="margin:0"></div>
    </div>
    <div class="todo-progress"><span id="todoCount"></span><div class="todo-meter"><i id="todoMeter"></i></div></div>
    <ul class="todo-list" id="todoList"></ul>
    <div class="row todo-tools">
      <button type="button" class="btn ghost" id="todoClear">Clear done</button>
      <button type="button" class="btn ghost" id="todoExport">Export</button>
      <label class="btn ghost" style="cursor:pointer">Import<input type="file" id="todoImport" accept="application/json" hidden /></label>
    </div>`;

  $("#todoForm").onsubmit = (e) => {
    e.preventDefault();
    const text = $("#todoText").value.trim();
    if (!text) return;
    const t = loadTodos();
    t.push({ id: Date.now(), text, tag: $("#todoTag").value, due: $("#todoDate").value || "", done: false, created: Date.now() });
    saveTodos(t);
    $("#todoText").value = ""; $("#todoDate").value = "";
    if (todoFilter === "done") todoFilter = "open";
    drawTodo();
    $("#todoText").focus();
  };
  $("#todoClear").onclick = () => { saveTodos(loadTodos().filter((x) => !x.done)); drawTodo(); };
  $("#todoExport").onclick = () => {
    const blob = new Blob([JSON.stringify(loadTodos(), null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "llwu-todo.json";
    a.click();
  };
  $("#todoImport").onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const incoming = JSON.parse(await f.text());
      if (!Array.isArray(incoming)) throw 0;
      const cur = loadTodos();
      const ids = new Set(cur.map((x) => x.id));
      saveTodos(cur.concat(incoming.filter((x) => x && x.text && !ids.has(x.id))));
      drawTodo();
    } catch { alert("That file isn't a to-do export."); }
    e.target.value = "";
  };
  drawTodo();
}

function drawTodo() {
  const all = loadTodos();
  const done = all.filter((t) => t.done).length;
  $("#todoCount").textContent = all.length ? `${done} of ${all.length} done` : "No tasks yet";
  $("#todoMeter").style.width = all.length ? (done / all.length) * 100 + "%" : "0";

  $("#todoFilters").innerHTML = [["open", "To do"], ["done", "Done"], ["all", "All"]]
    .map(([k, l]) => `<button class="chip ${k === todoFilter ? "on" : ""}" data-f="${k}">${l} <span class="muted">${k === "open" ? all.length - done : k === "done" ? done : all.length}</span></button>`).join("");
  $("#todoTags").innerHTML = ["All", ...TODO_TAGS]
    .map((t) => `<button class="chip ${t === todoTag ? "on" : ""}" data-t="${t}">${t}</button>`).join("");
  $$("#todoFilters .chip").forEach((c) => (c.onclick = () => { todoFilter = c.dataset.f; drawTodo(); }));
  $$("#todoTags .chip").forEach((c) => (c.onclick = () => { todoTag = c.dataset.t; drawTodo(); }));

  const list = all
    .filter((t) => (todoFilter === "all" || (todoFilter === "done") === t.done) && (todoTag === "All" || t.tag === todoTag))
    .sort((a, b) => a.done - b.done || (a.due || "9999").localeCompare(b.due || "9999") || a.created - b.created);

  $("#todoList").innerHTML = list.length
    ? list.map((t) => `<li class="todo-item ${t.done ? "done" : ""}" data-id="${t.id}">
        <label class="todo-check"><input type="checkbox" ${t.done ? "checked" : ""} /><span></span></label>
        <div class="todo-body">
          <div class="todo-text" title="Double-click to edit">${esc(t.text)}</div>
          <div class="todo-meta"><span>${esc(t.tag)}</span>${todoDue(t.due)}</div>
        </div>
        <button class="del" title="Delete">×</button>
      </li>`).join("")
    : `<li class="muted todo-empty">${todoFilter === "done" ? "Nothing checked off yet." : "Nothing here. Add a task above."}</li>`;

  $$("#todoList .todo-item").forEach((li) => {
    const id = +li.dataset.id;
    const update = (fn) => { const t = loadTodos(); const x = t.find((y) => y.id === id); if (x) fn(x, t); saveTodos(t); drawTodo(); };
    li.querySelector("input").onchange = () => update((x) => { x.done = !x.done; x.doneAt = x.done ? Date.now() : null; });
    li.querySelector(".del").onclick = () => update((x, t) => t.splice(t.indexOf(x), 1));
    const txt = li.querySelector(".todo-text");
    txt.ondblclick = () => {
      txt.contentEditable = "true"; txt.focus();
      document.getSelection().selectAllChildren(txt);
      const finish = () => { txt.contentEditable = "false"; const v = txt.textContent.trim(); if (v) update((x) => { x.text = v; }); else drawTodo(); };
      txt.onblur = finish;
      txt.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); txt.blur(); } if (e.key === "Escape") { txt.textContent = ""; txt.blur(); } };
    };
  });
}

renderTodo();
