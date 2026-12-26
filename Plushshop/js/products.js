/**
 * 單一資料來源：
 * 日後要修改商品名稱、價格、底色，或是把 emoji 換成圖片路徑，
 * 都只需要修改這一個檔案，全站 5 個頁面會自動同步！
 */
const CATEGORY_NAMES = {
  bear: "小熊攤",
  bunny: "小兔攤",
  dog: "小狗攤"
};

const PRODUCTS = [
  // ===== 小熊布偶 (6 款) =====
  { id: "bear-1", category: "bear", name: "焦糖牛奶熊", price: 350, icon: "🧸", bg: "#f9e3c6", image: "" },
  { id: "bear-2", category: "bear", name: "蜂蜜鬆餅熊", price: 380, icon: "🐻", bg: "#fcebc7", image: "" },
  { id: "bear-3", category: "bear", name: "北極棉花熊", price: 400, icon: "🐻‍❄️", bg: "#e8f3f8", image: "" },
  { id: "bear-4", category: "bear", name: "可可曲奇熊", price: 360, icon: "🧸", bg: "#e8d2be", image: "" },
  { id: "bear-5", category: "bear", name: "草莓果醬熊", price: 390, icon: "🐻", bg: "#fce0e4", image: "" },
  { id: "bear-6", category: "bear", name: "抹茶奶蓋熊", price: 420, icon: "🧸", bg: "#dfeed9", image: "" },

  // ===== 小兔布偶 (6 款) =====
  { id: "bunny-1", category: "bunny", name: "蜜桃長耳兔", price: 340, icon: "🐰", bg: "#fde2e4", image: "" },
  { id: "bunny-2", category: "bunny", name: "奶油垂耳兔", price: 360, icon: "🐇", bg: "#fff0d6", image: "" },
  { id: "bunny-3", category: "bunny", name: "櫻花麻糬兔", price: 380, icon: "🐰", bg: "#fae0f0", image: "" },
  { id: "bunny-4", category: "bunny", name: "芋泥泡泡兔", price: 370, icon: "🐇", bg: "#e9dff5", image: "" },
  { id: "bunny-5", category: "bunny", name: "薄荷蘇打兔", price: 350, icon: "🐰", bg: "#dcf5ec", image: "" },
  { id: "bunny-6", category: "bunny", name: "星星睡衣兔", price: 410, icon: "🐇", bg: "#dde9f7", image: "" },

  // ===== 小狗布偶 (6 款) =====
  { id: "dog-1", category: "dog", name: "焦糖柴犬君", price: 360, icon: "🐶", bg: "#fae3c6", image: "" },
  { id: "dog-2", category: "dog", name: "吐司柯基犬", price: 390, icon: "🐕", bg: "#fbe8c4", image: "" },
  { id: "dog-3", category: "dog", name: "奶蓋貴賓犬", price: 370, icon: "🐩", bg: "#f5e1ea", image: "" },
  { id: "dog-4", category: "dog", name: "雲朵比熊犬", price: 380, icon: "🐶", bg: "#e5f2f7", image: "" },
  { id: "dog-5", category: "dog", name: "巧克臘腸狗", price: 350, icon: "🐕", bg: "#ead5c3", image: "" },
  { id: "dog-6", category: "dog", name: "布丁米格魯", price: 400, icon: "🐶", bg: "#f6ebca", image: "" }
];

// 透過 ID 快速查詢單一商品
function getProductById(id) {
  return PRODUCTS.find(item => item.id === id);
}

// 取得某分類的商品
function getProductsByCategory(category) {
  return PRODUCTS.filter(item => item.category === category);
}