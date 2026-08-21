# TOEIC 860 衝刺倒數

一個純 HTML / CSS / JavaScript 打造的 TOEIC 讀書衝刺儀表板：倒數計時、每日三題任務、發音跟讀、睡眠調整計畫、模考紀錄與衝刺地圖。不需要建置工具或伺服器，直接用瀏覽器開啟 `index.html` 即可使用。

## 特色

- **考前倒數 + 4 階段衝刺地圖**：依剩餘天數自動切換 foundation / speed / integration / taper 四個階段
- **每日 3 題任務**：涵蓋 Part 5 文法、字彙、Part 7 閱讀，共 32 天（D-31 ~ D-0）的完整題庫
- **練習日期回顧**：可切換到過去的練習日期複習，不影響今天的進度
- **發音跟讀**：使用 Web Speech API 朗讀單字與例句
- **睡眠調整計畫**：漸進式把起床時間調整到考試日目標
- **模考紀錄**：本機儲存的聽力/閱讀分數紀錄

## 使用方式

直接用瀏覽器打開 `index.html`，不需要安裝任何套件或啟動伺服器。所有練習紀錄都儲存在瀏覽器的 `localStorage`，不會上傳到任何伺服器。

## 開發

```bash
node --test app-core.test.js   # 執行核心邏輯（倒數、題庫選擇、動能計算等）的單元測試
node --check app.js            # 檢查語法
node --check app-core.js
```

## 專案結構

```
index.html       # 頁面結構
styles.css       # 樣式
app-core.js      # 純資料與計算邏輯（倒數、題庫、睡眠計畫、動能分數）
app.js           # DOM 渲染、Web Speech API、localStorage 讀寫
app-core.test.js # app-core.js 的單元測試（Node 內建測試框架）
```

## 授權

僅供個人讀書使用。
