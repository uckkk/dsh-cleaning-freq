import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "清洁频率";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "cleaning_freq",
    description: "清洁频率：按参数精确计算，返回明确建议。",
    parameters: {"item":{"type":"string","description":"物品：床单/毛巾/枕套/马桶/厨房台面/地板/窗帘/空调滤网，默认床单"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const item = a.item || "床单";
  const t = { "床单": "每周-每2周", "毛巾": "每周2-3次（易滋生细菌）", "枕套": "每周", "马桶": "每周1-2次", "厨房台面": "每天", "地板": "每周2-3次", "窗帘": "每季度", "空调滤网": "每月清洗" }[item] || "按需";
  return { output: { item, frequency: t, note: "清洁频率参考：高频接触面勤洗（毛巾/枕套），低频大件定期（窗帘/地毯）。" } };
})(args),
  }));
}

export { apply, inject, name };
