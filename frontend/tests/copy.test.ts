import assert from "node:assert/strict";
import { test } from "node:test";
import { copyDrinkText } from "../src/lib/copy";

test("自填筆記的空白欄位不產生多餘分隔符", () => {
  assert.equal(
    copyDrinkText({
      item: { name: "春烏龍" },
      brand: "",
      size: "",
      selections: [],
      quantity: 1,
      includeBrand: true,
      order: ["signature", "brand", "drink"],
    }),
    "春烏龍｜1 杯",
  );
});

test("署名與店家可以重新排序，價格依勾選顯示", () => {
  assert.equal(
    copyDrinkText({
      item: { name: "春烏龍" },
      brand: "得正",
      size: "大杯",
      selections: [],
      quantity: 2,
      signature: "小潔",
      includeBrand: true,
      includePrice: true,
      price: 35,
      order: ["brand", "drink", "signature"],
    }),
    "得正｜春烏龍｜大杯｜2 杯｜$35｜小潔",
  );
});

test("單杯客製排在杯型前，其餘選項仍依原順序輸出", () => {
  assert.equal(
    copyDrinkText({
      item: { name: "金蜜珍珠鮮奶茶" },
      brand: "拾汣茶屋",
      size: "中杯",
      selections: [
        {
          role: "sweetness",
          name: "甜度",
          choices: [{ id: "sugar", label: "少糖" }],
        },
        {
          role: "temperature",
          name: "冰量",
          choices: [{ id: "ice", label: "少冰" }],
        },
        {
          role: "custom",
          name: "茶底",
          choices: [{ id: "green", label: "綠" }],
        },
        {
          role: "topping",
          name: "配料",
          choices: [{ id: "topping", label: "蔗香粉角" }],
        },
      ],
      quantity: 1,
    }),
    "金蜜珍珠鮮奶茶｜茶底：綠｜中杯｜少糖｜少冰｜加蔗香粉角｜1 杯",
  );
});
