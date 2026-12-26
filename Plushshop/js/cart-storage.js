const CART_STORAGE_KEY = "buhowant_cart_ids";

// 讀取目前購物車內的商品 ID 陣列
function getCartIds() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

// 儲存商品 ID 陣列
function saveCartIds(ids) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(ids));
  updateNavCartCount();
}

// 判斷某商品是否已在購物車（即已售清狀態）
function isInCart(productId) {
  return getCartIds().includes(productId);
}

// 新增商品到購物車
function addToCart(productId) {
  const ids = getCartIds();
  if (!ids.includes(productId)) {
    ids.push(productId);
    saveCartIds(ids);
  }
}

// 從購物車移除商品（放回貨架）
function removeFromCart(productId) {
  const ids = getCartIds().filter(id => id !== productId);
  saveCartIds(ids);
}

// 清空購物車
function clearCart() {
  saveCartIds([]);
}

// 更新全站導覽列上的購物車數字
function updateNavCartCount() {
  const badge = document.getElementById("nav-cart-count");
  if (badge) {
    badge.textContent = getCartIds().length;
  }
}