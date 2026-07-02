'use strict'
// ここに JavaScript のコードを書きましょう

const ls = JSON.parse(localStorage.getItem("contents")) ||  [];
console.log(ls);

const STORAGE_KEY = 'contents';


function renderArrayToTable(arr) {
  const tbody = document.querySelector('#tbody tbody');
  tbody.innerHTML = ''; // 既存行をクリア

  if (!Array.isArray(arr) || arr.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 3;
    td.textContent = 'データがありません';
    td.style.textAlign = 'center';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  const frag = document.createDocumentFragment();

  arr.forEach((item, index) => {
    // item がオブジェクトでない場合はスキップまたは変換
    if (!item || typeof item !== 'object') return;

    const tr = document.createElement('tr');

    const tdEturan = document.createElement('td');
    tdEturan.
    tr.appendChild(tdEturan);
    
    // 日付 (nanniti)
    const tdDate = document.createElement('td');
    tdDate.textContent = item.nanniti ?? ''; // null/undefined 対策
    tr.appendChild(tdDate);

    // 題目 (odai)
    const tdOdai = document.createElement('td');
    tdOdai.textContent = item.odai ?? '';
    tr.appendChild(tdOdai);

    // 回答欄 (kaitouran)
    // const tdKaito = document.createElement('td');
    // tdKaito.textContent = item.kaitouran ?? '';
    // tr.appendChild(tdKaito);

    frag.appendChild(tr);
  });

  tbody.appendChild(frag);
}

// localStorage から読み出して描画する（存在しなければ空配列）
function renderFromLocalStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    renderArrayToTable([]);
    return;
  }
  try {
    const arr = JSON.parse(raw);
    renderArrayToTable(Array.isArray(arr) ? arr : []);
  } catch (e) {
    console.error('localStorage JSON parse error:', e);
    renderArrayToTable([]);
  }
}

// 例：ページ読み込み時に localStorage から描画
document.addEventListener('DOMContentLoaded', () => {
  renderFromLocalStorage();
});

console.log(window.location.search);
// document.querySelector('#iinkai').textContent = '風紀';
// console.log(document.querySelector('#iinkai'

function name(id){
if (id.includes('huki')){
    document.querySelector('#iinkai').textContent = '風紀'
}else if(id.includes('4S')){
    document.querySelector('#iinkai').textContent = '4S'
}else if(id.includes('anzenn')){
    document.querySelector('#iinkai').textContent = '安全'
}else if(id.includes('hokenn')){
    document.querySelector('#iinkai').textContent = '保健'
}else if(id.includes('shakou')){
    document.querySelector('#iinkai').textContent = '社会貢献'
}else if(id.includes('kikaku')){
    document.querySelector('#iinkai').textContent = '企画'
}else if(id.includes('danki')){
    document.querySelector('#iinkai').textContent = '団規応援'
}else{
    document.querySelector('#iinkai').textContent = '教育'
}
}

console.log(name(window.location.search))