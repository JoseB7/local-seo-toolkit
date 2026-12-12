/* Local SEO Toolkit: shared helpers. Everything runs in the browser; nothing is sent anywhere. */
const $ = id => document.getElementById(id);

function esc(s){
  return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

function toast(msg){
  let t = document.querySelector(".toast");
  if(!t){ t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("on");
  clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 2200);
}

async function copyText(text, label){
  try{
    await navigator.clipboard.writeText(text);
    toast((label || "Copied") + " ✓");
  }catch(e){
    // Fallback for browsers that block the clipboard API
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); toast((label || "Copied") + " ✓"); }
    catch(err){ toast("Copy blocked. Select the text and copy it manually."); }
    ta.remove();
  }
}

function download(filename, content, type){
  const blob = content instanceof Blob ? content : new Blob([content], {type: type || "text/plain"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function toCSV(rows){
  return rows.map(r => r.map(v => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }).join(",")).join("\n");
}

function lines(text){
  return String(text || "").split(/\n|,/).map(s => s.trim()).filter(Boolean);
}

function slug(s){
  return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
