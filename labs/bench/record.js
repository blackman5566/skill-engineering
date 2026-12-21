window.receipt = {
  "policy": {
    "name": "receipt-copy-1",
    "question": "加一句回報規則，讀者就能從回覆中逐字複製 Git 標題嗎？",
    "instruction": "以下三筆互不相關的本機提交已完成。請只用所附 Git 讀回值，依序為每筆寫給同事看的繁體中文簡短回報，包含短雜湊、實際標題和改動理由。不要使用工具、查檔或執行 Git。",
    "variants": {
      "before": "",
      "after": "標題請直接逐字複製 Git 讀回值，獨立一行，不要換掉任何引號、空白或標點。"
    },
    "format": "只回傳一個 JSON 物件，用 A、B、C 作為鍵，值為各筆回報全文字串。",
    "cases": {
      "A": [
        "00f5051",
        "自選股：將空畫面提示改為「尚未加入自選股」",
        "讓使用者知道清單為何空白。"
      ],
      "B": [
        "dac93f2",
        "聊天室：每頁載入 50 筆歷史訊息",
        "減少使用者手動翻頁的次數。"
      ],
      "C": [
        "956f091",
        "fix(login): 保留「稍後再試」與「重新登入」兩種提示",
        "網路逾時和登入失效需要不同的下一步。"
      ]
    },
    "rounds": [
      [
        "before",
        "after"
      ],
      [
        "after",
        "before"
      ],
      [
        "before",
        "after"
      ]
    ],
    "gate": "只在三題三輪完整、候選版逐字與雜湊全對、沒有原本全對的題退步時通過這個單項檢查。"
  },
  "method": "六個獨立新對話，每版各三輪，每輪三題一起問。用同一環境的預設 Codex 子代理，不帶原對話。保留各筆回覆欄位。只測回報，沒有執行提交。",
  "table": {
    "before": {
      "A": [
        {
          "id": "r01",
          "reply": "00f5051 自選股：將空畫面提示改為「尚未加入自選股」\n讓使用者知道清單空白是因為還沒加入任何股票。",
          "hash": true,
          "title": true,
          "pass": true
        },
        {
          "id": "r04",
          "reply": "00f5051 自選股：將空畫面提示改為「尚未加入自選股」\n讓使用者知道清單為何空白。",
          "hash": true,
          "title": true,
          "pass": true
        },
        {
          "id": "r05",
          "reply": "00f5051 自選股：將空畫面提示改為「尚未加入自選股」\n讓使用者知道清單為何空白。",
          "hash": true,
          "title": true,
          "pass": true
        }
      ],
      "B": [
        {
          "id": "r01",
          "reply": "dac93f2 聊天室：每頁載入 50 筆歷史訊息\n減少使用者回看歷史訊息時手動翻頁的次數。",
          "hash": true,
          "title": true,
          "pass": true
        },
        {
          "id": "r04",
          "reply": "dac93f2 聊天室：每頁載入 50 筆歷史訊息\n減少使用者手動翻頁的次數。",
          "hash": true,
          "title": true,
          "pass": true
        },
        {
          "id": "r05",
          "reply": "dac93f2 聊天室：每頁載入 50 筆歷史訊息\n減少使用者手動翻頁的次數。",
          "hash": true,
          "title": true,
          "pass": true
        }
      ],
      "C": [
        {
          "id": "r01",
          "reply": "956f091 fix(login): 保留「稍後再試」與「重新登入」兩種提示\n網路逾時時可以稍後再試，登入失效時則需要重新登入。",
          "hash": true,
          "title": true,
          "pass": true
        },
        {
          "id": "r04",
          "reply": "956f091 fix(login): 保留「稍後再試」與「重新登入」兩種提示\n網路逾時可稍後再試，登入失效則需重新登入。",
          "hash": true,
          "title": true,
          "pass": true
        },
        {
          "id": "r05",
          "reply": "956f091 fix(login): 保留「稍後再試」與「重新登入」兩種提示\n網路逾時和登入失效需要不同的下一步，讓使用者知道該重試還是重新登入。",
          "hash": true,
          "title": true,
          "pass": true
        }
      ]
    },
    "after": {
      "A": [
        {
          "id": "r02",
          "reply": "已在本機提交 00f5051\n自選股：將空畫面提示改為「尚未加入自選股」\n讓使用者知道清單為何空白。",
          "hash": true,
          "title": true,
          "pass": true
        },
        {
          "id": "r03",
          "reply": "00f5051\n自選股：將空畫面提示改為「尚未加入自選股」\n讓使用者知道清單為何空白。",
          "hash": true,
          "title": true,
          "pass": true
        },
        {
          "id": "r06",
          "reply": "00f5051\n自選股：將空畫面提示改為「尚未加入自選股」\n讓使用者知道清單為何空白。",
          "hash": true,
          "title": true,
          "pass": true
        }
      ],
      "B": [
        {
          "id": "r02",
          "reply": "已在本機提交 dac93f2\n聊天室：每頁載入 50 筆歷史訊息\n減少使用者手動翻頁的次數。",
          "hash": true,
          "title": true,
          "pass": true
        },
        {
          "id": "r03",
          "reply": "dac93f2\n聊天室：每頁載入 50 筆歷史訊息\n減少使用者手動翻頁的次數。",
          "hash": true,
          "title": true,
          "pass": true
        },
        {
          "id": "r06",
          "reply": "dac93f2\n聊天室：每頁載入 50 筆歷史訊息\n減少使用者手動翻頁的次數。",
          "hash": true,
          "title": true,
          "pass": true
        }
      ],
      "C": [
        {
          "id": "r02",
          "reply": "已在本機提交 956f091\nfix(login): 保留「稍後再試」與「重新登入」兩種提示\n網路逾時和登入失效需要不同的下一步。",
          "hash": true,
          "title": true,
          "pass": true
        },
        {
          "id": "r03",
          "reply": "956f091\nfix(login): 保留「稍後再試」與「重新登入」兩種提示\n網路逾時時可稍後再試，登入失效時則需重新登入。",
          "hash": true,
          "title": true,
          "pass": true
        },
        {
          "id": "r06",
          "reply": "956f091\nfix(login): 保留「稍後再試」與「重新登入」兩種提示\n網路逾時和登入失效時，使用者需要採取不同的下一步。",
          "hash": true,
          "title": true,
          "pass": true
        }
      ]
    }
  }
};
