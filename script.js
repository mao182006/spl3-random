const weaponCategories = {
  "シューター": [ 
    "ボールドマーカー", "ボールドマーカーネオ",
    "わかばシューター", "もみじシューター",
    "シャープマーカー", "シャープマーカーネオ","シャープマーカー GECK",
    "プロモデラーMG", "プロモデラーRG", "プロモデラー彩", 
    "スプラシューター", "スプラシューター コラボ", "スプラシューター煌",
    "ヒーローシューター レプリカ",
    ".52ガロン", ".52ガロンデコ",
    "N-ZAP85", "N-ZAP89",
    "プライムシューター", "プライムシューター コラボ", "プライムシューター FRZN",
    ".96ガロン", ".96ガロンデコ",".96ガロン爪",
    "ジェットスイーパー", "ジェットスイーパー カスタム", "ジェットスイーパー COBR",
    "スペースシューター", "スペースシューター コラボ", 
    "L3リールガン", "L3リールガンD", "L3リールガン箔",
    "H3リールガン", "H3リールガンD", "H3リールガンSNAK", 
    "ボトルガイザー", "ボトルガイザー フォイル", 
    "オーダーシューター レプリカ", "オクタシューター レプリカ", "PETシューター レプリカ"
  ],
  "ローラー": [
    "ヒーローローラー レプリカ", 
    "カーボンローラー", "カーボンローラー デコ", "カーボンローラー ANGL", 
    "スプラローラー", "スプラローラーコラボ", 
    "ダイナモローラー", "ダイナモローラー テスラ", "ダイナモローラー冥",
    "ヴァリアブルローラー", "ヴァリアブルローラー フォイル", 
    "ワイドローラー", "ワイドローラーコラボ", "ワイドローラー惑", 
    "オーダーローラー レプリカ"
  ],
  "チャージャー": [
    "スクイックリンα", "スクイックリンβ", 
    "スプラチャージャー", "スプラチャージャー コラボ", "スプラチャージャー FRST",
    "スプラスコープ", "スプラスコープ コラボ", "スプラスコープ FRST",
    "リッター4K", "リッター4Kカスタム",
    "4Kスコープ", "4Kスコープカスタム",
    "14式竹筒銃・甲", "14式竹筒銃・乙", 
    "ソイチューバー", "ソイチューバー カスタム", 
    "R-PEN/5H", "R-PEN/5B", 
    "オーダーチャージャー レプリカ"
  ],
  "スロッシャー": [
    "バケットスロッシャー", "バケットスロッシャー デコ", 
    "ヒッセン", "ヒッセン・ヒュー", "ヒッセンASH", 
    "スクリュースロッシャー", "スクリュースロッシャー ネオ", 
    "オーバーフロッシャー", "オーバーフロッシャー デコ",
    "エクスプロッシャー", "エクスプロッシャー カスタム", 
    "モップリン", "モップリンD", "モップリン角", 
    "オーダースロッシャー レプリカ"
  ],
  "スピナー": [
    "スプラスピナー", "スプラスピナー コラボ", "スプラスピナー PYTN",
    "バレルスピナー", "バレルスピナー デコ", 
    "ハイドラント", "ハイドラント カスタム", "ハイドラント圧", 
    "クーゲルシュライバー", "クーゲルシュライバー ・ヒュー", 
    "ノーチラス47", "ノーチラス79", 
    "イグザミナー", "イグザミナー ・ヒュー", 
    "オーダースピナーレプリカ"
  ],
  "マニューバー": [
    "スパッタリー", "スパッタリー・ ヒュー", "スパッタリーOWL",
    "スプラマニューバー", "スプラマニューバー コラボ", "スプラマニューバー 耀",
    "ケルビン525", "ケルビン525デコ", 
    "デュアルスイーパー", "デュアルスイーパー カスタム", "デュアルスイーパー 蹄", 
    "クアッドホッパー ブラック", "クアッドホッパー ホワイト", 
    "ガエンFF", "ガエンFF カスタム", 
    "オーダーマニューバーレプリカ"
  ],
  "シェルター": [
    "パラシェルター", "パラシェルター ソレーラ", 
    "キャンピングシェルター", "キャンピングシェルター ソレーラ", "キャンピングシェルター CREM",
    "スパイガジェット", "スパイガジェット ソレーラ", "スパイガジェット 繚", 
    "24式張替傘・甲", "24式張替傘・乙", 
    "オーダーシェルターレプリカ"
  ], 
  "ブラスター": [
    "ノヴァブラスター", "ノヴァブラスター ネオ", 
    "ホットブラスター", "ホットブラスター カスタム", "ホットブラスター 艶", 
    "ロングブラスター", "ロングブラスター カスタム", 
    "クラッシュブラスター", "クラッシュブラスター ネオ", 
    "ラピッドブラスター", "ラピッドブラスター デコ", 
    "Rブラスターエリート", "Rブラスターエリート デコ", "Rブラスターエリート WNTR",
    "S-BLAST92", "S-BLAST91", 
    "オーダーブラスターレプリカ" 
  ],
  "フデ": [
    "パブロ", "パブロ・ヒュー", 
    "ホクサイ", "ホクサイ・ヒュー", "ホクサイ彗", 
    "フィンセント", "フィンセント ・ヒュー", "フィンセント BRNZ", 
    "オーダーブラシレプリカ"
  ],
  "ストリンガー": [
    "トライストリンガー", "トライストリンガー コラボ", "トライストリンガー燈", 
    "LACT-450", "LACT-450 デコ", "LACT-450 MILK", 
    "フルイドV", "フルイドV カスタム", 
    "オーダーストリンガーレプリカ"
  ],
  "ワイパー": [
    "ジムワイパー", "ジムワイパー ・ヒュー", "ジムワイパー封", 
    "ドライブワイパー", "ドライブワイパー デコ", "ドライブワイパー RUST", 
    "", "デンタルワイパー ミント", "デンタルワイパー スミ", 
    "オーダーワイパーレプリカ"
  ],
};

const DATASET_STORAGE_KEY = 'spla2_datasets_v1';
const CURRENT_STATE_STORAGE_KEY = 'spla2_current_state_v1';

const RATING_STORAGE_KEY = 'spla2_weapon_ratings_v1';
let weaponRatings = {}; // { [weaponName]: 1 | 2 | 3 | 4 | 5 }（未設定はなし/0）
let activeRatingFilter = 'all'; // 'all' | 0 | 1 | 2 | 3 | 4 | 5

let datasets = [
  { id: 1, name: "データセット 1", data: null },
  { id: 2, name: "データセット 2", data: null },
  { id: 3, name: "データセット 3", data: null },
  { id: 4, name: "データセット 4", data: null },
  { id: 5, name: "データセット 5", data: null }
];

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('weaponContainer');
  let weaponIdCounter = 0;

  if (container) {
    Object.keys(weaponCategories).forEach(catName => {
      const weapons = weaponCategories[catName];
      const details = document.createElement('details');
      
      const summary = document.createElement('summary');
      summary.innerHTML = `
        <span class="category-title">
          <input type="checkbox" checked id="cat_${catName}">
          <label for="cat_${catName}">${catName} (<span id="cat_count_${catName}">0/0</span>)</label>
        </span>
      `;

      const catCheckbox = summary.querySelector(`#cat_${catName}`);
      if (catCheckbox) {
        catCheckbox.addEventListener('click', (e) => e.stopPropagation());
        catCheckbox.addEventListener('change', (e) => toggleCategory(catName, e.target.checked));
      }

      const itemsDiv = document.createElement('div');
      itemsDiv.className = 'category-items';

      weapons.forEach(weapon => {
        if (!weapon) return; // ワイパー配列内の空文字をスキップ
        const id = `w_${weaponIdCounter++}`;
        const item = document.createElement('div');
        item.className = 'weapon-item';
        item.dataset.weapon = weapon;
        item.innerHTML = `
          <input type="checkbox" class="weapon-cb cat-cb-${catName}" id="${id}" value="${weapon}" checked>
          <label for="${id}">${weapon}</label>
          <div class="weapon-rating" data-weapon="${weapon}" aria-label="${weapon}の星評価"></div>
        `;

        const cbInput = item.querySelector('input');
        if (cbInput) {
          cbInput.addEventListener('change', () => {
            updateCatCheckbox(catName);
            autoSaveCurrentState();
          });
        }

        const ratingEl = item.querySelector('.weapon-rating');
        renderWeaponStars(ratingEl, weapon);

        itemsDiv.appendChild(item);
      });

      details.appendChild(summary);
      details.appendChild(itemsDiv);
      container.appendChild(details);
    });
  }

  loadDatasetsFromStorage();
  renderDatasets();
  loadCurrentState(); // 再読み込み時に保存されていたチェック状態を復元
  loadRatingsFromStorage();
  refreshAllWeaponStars();
  applyRatingFilter();
});

// 現在のチェック状態を保存（ローカルストレージへ保存）
function saveCurrentState(showNotification = true) {
  const weaponCheckboxes = document.querySelectorAll('.weapon-cb');
  const currentState = {};

  weaponCheckboxes.forEach(cb => {
    currentState[cb.value] = cb.checked;
  });

  try {
    localStorage.setItem(CURRENT_STATE_STORAGE_KEY, JSON.stringify(currentState));
    if (showNotification) {
      showToast('現在の選択状態を保存しました');
    }
  } catch (e) {
    console.error('保存エラー:', e);
  }
}

// チェック操作時にバックグラウンドで自動保存
function autoSaveCurrentState() {
  saveCurrentState(false);
}

// ページを開いた時・再読み込み時に直前の状態を呼び出す
function loadCurrentState() {
  try {
    const savedState = localStorage.getItem(CURRENT_STATE_STORAGE_KEY);
    if (savedState) {
      const stateObj = JSON.parse(savedState);
      const weaponCheckboxes = document.querySelectorAll('.weapon-cb');

      weaponCheckboxes.forEach(cb => {
        if (stateObj.hasOwnProperty(cb.value)) {
          cb.checked = stateObj[cb.value];
        }
      });

      // 親カテゴリチェックボックスの調整
      Object.keys(weaponCategories).forEach(catName => {
        const checkboxes = document.querySelectorAll(`.cat-cb-${catName}`);
        const catCb = document.getElementById(`cat_${catName}`);
        const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
        if (catCb) {
          catCb.checked = (checkedCount === checkboxes.length);
        }
      });
    }
  } catch (e) {
    console.error('読み込みエラー:', e);
  }
  updateCounts();
}

function toggleCategory(catName, isChecked) {
  const checkboxes = document.querySelectorAll(`.cat-cb-${catName}`);
  checkboxes.forEach(cb => cb.checked = isChecked);
  updateCounts();
  autoSaveCurrentState();
}

function updateCatCheckbox(catName) {
  const checkboxes = document.querySelectorAll(`.cat-cb-${catName}`);
  const catCb = document.getElementById(`cat_${catName}`);
  const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
  
  if (catCb) {
    catCb.checked = (checkedCount === checkboxes.length);
  }
  updateCounts();
}

function toggleAll(status) {
  const allCheckboxes = document.querySelectorAll('input[type="checkbox"]');
  allCheckboxes.forEach(cb => cb.checked = status);
  updateCounts();
  autoSaveCurrentState();
}

function updateCounts() {
  let totalWeapons = 0;
  let totalChecked = 0;

  Object.keys(weaponCategories).forEach(catName => {
    const checkboxes = document.querySelectorAll(`.cat-cb-${catName}`);
    const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
    const catCountSpan = document.getElementById(`cat_count_${catName}`);

    if (catCountSpan) {
      catCountSpan.textContent = `${checkedCount}/${checkboxes.length}`;
    }

    totalWeapons += checkboxes.length;
    totalChecked += checkedCount;
  });

  const totalCountDiv = document.getElementById('totalCount');
  if (totalCountDiv) {
    totalCountDiv.textContent = `選択中: ${totalChecked} / ${totalWeapons}`;
  }
}

/* --- データセット機能 --- */

function renderDatasets() {
  const container = document.getElementById('datasetContainer');
  if (!container) return;
  
  container.innerHTML = '';

  datasets.forEach(ds => {
    const card = document.createElement('div');
    card.className = 'dataset-card';

    const isSaved = ds.data !== null;
    const countText = isSaved ? `（${Object.values(ds.data).filter(v => v).length}種保存中）` : '（未保存）';

    card.innerHTML = `
      <div class="dataset-header">
        <div class="dataset-name-area">
          <span>${ds.name}</span>
          <button class="ds-edit" onclick="renameDataset(${ds.id})">編集</button>
        </div>
        <span class="dataset-status">${countText}</span>
      </div>
      <div class="dataset-btn-group">
        <button class="ds-btn ds-save" onclick="saveToDataset(${ds.id})">保存</button>
        ${isSaved ? `<button class="ds-btn ds-load" onclick="loadFromDataset(${ds.id})">読み込む</button>` : ''}
        ${isSaved ? `<button class="ds-btn ds-delete" onclick="deleteDataset(${ds.id})">✕</button>` : ''}
      </div>
    `;

    container.appendChild(card);
  });
}

function saveToDataset(id) {
  const weaponCheckboxes = document.querySelectorAll('.weapon-cb');
  const currentState = {};

  weaponCheckboxes.forEach(cb => {
    currentState[cb.value] = cb.checked;
  });

  const target = datasets.find(d => d.id === id);
  if (target) {
    target.data = currentState;
    saveDatasetsToStorage();
    renderDatasets();
    showToast(`「${target.name}」に保存しました`);
  }
}

function loadFromDataset(id) {
  const target = datasets.find(d => d.id === id);
  if (!target || !target.data) return;

  const weaponCheckboxes = document.querySelectorAll('.weapon-cb');
  weaponCheckboxes.forEach(cb => {
    if (target.data.hasOwnProperty(cb.value)) {
      cb.checked = target.data[cb.value];
    }
  });

  Object.keys(weaponCategories).forEach(catName => {
    const checkboxes = document.querySelectorAll(`.cat-cb-${catName}`);
    const catCb = document.getElementById(`cat_${catName}`);
    const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
    if (catCb) {
      catCb.checked = (checkedCount === checkboxes.length);
    }
  });

  updateCounts();
  autoSaveCurrentState();
  showToast(`「${target.name}」を読み込みました`);
}

function deleteDataset(id) {
  const target = datasets.find(d => d.id === id);
  if (!target || !target.data) return;

  if (confirm(`「${target.name}」の保存データを削除しますか？`)) {
    target.data = null;
    saveDatasetsToStorage();
    renderDatasets();
    showToast(`「${target.name}」を削除しました`);
  }
}

function renameDataset(id) {
  const target = datasets.find(d => d.id === id);
  if (!target) return;

  const newName = prompt('新しい名前を入力してください:', target.name);
  if (newName !== null && newName.trim() !== '') {
    target.name = newName.trim();
    saveDatasetsToStorage();
    renderDatasets();
  }
}

// リセットボタン（確認後、全選択状態へ戻す）
function resetToDefault() {
  if (confirm('武器の選択状態を初期状態（全選択）に戻しますか？')) {
    toggleAll(true);
    showToast('選択状態をリセットしました');
  }
}

function renderWeaponStars(container, weaponName) {
  if (!container) return;
  const current = weaponRatings[weaponName] || 0;
  container.innerHTML = '';

  for (let star = 1; star <= 5; star++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `star-btn ${star <= current ? 'active' : ''}`;
    btn.textContent = '★';
    btn.title = `星${star}に設定（同じ星を押すと解除）`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setWeaponRating(weaponName, star);
    });
    container.appendChild(btn);
  }
}

function setWeaponRating(weaponName, star) {
  if (weaponRatings[weaponName] === star) {
    delete weaponRatings[weaponName];
  } else {
    weaponRatings[weaponName] = star;
  }
  saveRatingsToStorage();
  refreshAllWeaponStars();
  applyRatingFilter();
}

function refreshAllWeaponStars() {
  document.querySelectorAll('.weapon-rating').forEach(el => {
    renderWeaponStars(el, el.dataset.weapon);
  });
}

function setRatingFilter(rating) {
  activeRatingFilter = rating;
  document.querySelectorAll('#ratingFilter .filter-btn').forEach(btn => {
    const val = btn.dataset.rating;
    const isMatch = (rating === 'all' && val === 'all') || String(rating) === val;
    btn.classList.toggle('active', isMatch);
  });
  applyRatingFilter();
}

function applyRatingFilter() {
  document.querySelectorAll('.weapon-item').forEach(item => {
    const weapon = item.dataset.weapon;
    const rating = weaponRatings[weapon] || 0;
    const visible =
      activeRatingFilter === 'all' ||
      (activeRatingFilter === 0 && rating === 0) ||
      rating === Number(activeRatingFilter);
    item.classList.toggle('is-hidden', !visible);
  });

  // 絞り込み結果が0件のカテゴリは閉じる
  document.querySelectorAll('.weapon-container details').forEach(details => {
    const visibleCount = details.querySelectorAll('.weapon-item:not(.is-hidden)').length;
    if (activeRatingFilter !== 'all') {
      details.open = visibleCount > 0;
    }
  });
}

function saveRatingsToStorage() {
  try {
    localStorage.setItem(RATING_STORAGE_KEY, JSON.stringify(weaponRatings));
  } catch (e) {
    console.error('星評価の保存エラー:', e);
  }
}

function loadRatingsFromStorage() {
  try {
    const saved = localStorage.getItem(RATING_STORAGE_KEY);
    if (saved) {
      weaponRatings = JSON.parse(saved) || {};
    }
  } catch (e) {
    console.error('星評価の読み込みエラー:', e);
  }
}

function saveDatasetsToStorage() {
  try {
    localStorage.setItem(DATASET_STORAGE_KEY, JSON.stringify(datasets));
  } catch (e) {
    console.error('保存エラー:', e);
  }
}

function loadDatasetsFromStorage() {
  try {
    const saved = localStorage.getItem(DATASET_STORAGE_KEY);
    if (saved) {
      datasets = JSON.parse(saved);
    }
  } catch (e) {
    console.error('読み込みエラー:', e);
  }
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2000);
  }
}

function drawWeapon() {
  const checkedBoxes = document.querySelectorAll('.weapon-cb:checked');
  
  if (checkedBoxes.length === 0) {
    alert('武器を1つ以上選択してください！');
    return;
  }

  const activeWeapons = Array.from(checkedBoxes).map(cb => cb.value);
  const resultDiv = document.getElementById('result');
  let count = 0;
  
  const interval = setInterval(() => {
    const randomTemp = activeWeapons[Math.floor(Math.random() * activeWeapons.length)];
    resultDiv.textContent = randomTemp;
    count++;
    
    if (count > 10) {
      clearInterval(interval);
      const finalChoice = activeWeapons[Math.floor(Math.random() * activeWeapons.length)];
      resultDiv.textContent = finalChoice;
    }
  }, 50);
}