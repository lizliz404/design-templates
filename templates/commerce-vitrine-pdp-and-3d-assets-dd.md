---
name: commerce-vitrine-pdp-and-3d-assets-dd
description: >-
  实体消费品独立站 PDP 信息架构、反促销品味护栏、解耦资产中心（assets.json + CRUD/verify CLI）与 Blender→GLB→Three.js PBR 3D 舞台模板及开源数据 OSINT 尽调。Use when building or auditing DTC apparel/jewelry/physical-goods storefronts, PDP density, decoupled 3D/photo/motion asset pipelines, or sourcing real open product/3D datasets.
---

# Commerce Vitrine: PDP 信息架构、克制品味与解耦 3D/真实资产模板（100X Playbook）

> 沉淀自 `lizliz404/runway-commerce-ops`（Vitrine）2026-12-30 实战重构与 OSINT 尽调。适用于所有实体消费品（服饰、珠宝、器物、硬件、家居）独立站与展示模板，**禁止后续项目重复踩坑或重做尽调**。

---

## 1. 核心诊断法则（避开 4 个常见模板死穴）

1. **命名不撞车、不三义混用**：不要把平台名、URL、导航 Tab 用同一个容易撞名的词（例如把带视频的电商展台叫 "Runway"，直接撞车 RunwayML）。用中立、具象、跨品类的词（如 `Vitrine`）。
2. **首屏 0 秒直达活舞台，不设死胡同 Hub**：不要在 `/` 放两张静态卡片让用户选店，更不要把 `llms.txt` / `catalog.json` 这种爬虫端点挂在用户顶栏里。
3. **主矛盾是「信息密度与品味」，不是「有没有详情页」**：
   - 首屏严格限制为 **5 项**：大留白主体、作品名（衬线）、单一干净定价（`tabular-nums`）、尺码/规格选择器、单一主操作按钮。
   - 材质、尺码表、保养、配送全部收进默认折叠的手风琴（参考 The Row / Sophie Buhai / Aesop）。
   - **绝对禁止**：`Save 15%`、`Bundle Privilege`、`Bundle Savings −$XX`、划线原价、亮橙色促销标、假 `Early Access` 会员预售块、3 栏图标信任徽章墙。
4. **反「矫枉过正的反向模板」**：不要为了反黑白奢牌模板把全站调成脏米黄泥底 + 4 种展示体混战。**双字体封顶**（如 `Instrument Serif` + `Inter`），用高对比画廊底色让商品主体自己发光（亮色雪花石膏 `#F7F7F5/#111110`，暗色黑曜石 `#0F0F10/#D4AF6A`）。

---

## 2. 复杂系统级资产解耦契约（Scalable / Editable / Reversible / Observable）

所有视觉资产禁止以“裸二进制堆在 `public/`”形式存在，必须通过集中式清单 `assets.json` + 多态渲染器解耦：

```ts
export type AssetKind = "glb-3d" | "studio-photo" | "stacked-alpha";
export type AssetStatus = "active" | "draft" | "archived";

export interface AssetRecord {
  id: string;
  kind: AssetKind;
  uri: string;
  stillUri?: string;
  status: AssetStatus;
  provenance: {
    generator: "blender-pbr" | "studio-camera" | "ai-diffusion";
    sourceFile?: string; // 如 scripts/blender/build_item.py
    prompt?: string;     // 生成式资产必填，方便 CRUD 复现
    model?: string;
    params?: Record<string, string | number | boolean>;
    createdAt: string;
  };
  metrics: {
    bytes: number;
    sha256: string;
    triangles?: number;
  };
}
```

- **多态渲染路由（`StagePlayer`）**：
  - `glb-3d` → 动态 `import()` 懒加载 Three.js PBR 渲染器（透明画布 + `RoomEnvironment` IBL 自动适配明暗画布 + 阻尼 360° 拖拽 + 禁用滚轮缩放防劫持页面滚动 + WebGL 不可用自动降级 `stillUri`），非 3D 页面 **0 KB 额外首屏 JS**。
  - `studio-photo` → 高清实拍图（软体织物垂坠等品类优先）。
  - `stacked-alpha` → 单活跃 WebGL2 透明视频（`Active Window = 1`）。
- **Blender → GLB 确定性管线**：用版本化 Python 脚本（`blender --background --python ...`）输出 ≤ 500 KB、≤ 15k 三角面的 PBR `.glb`；旧资产切 `status: "archived"` 保留哈希，秒级可回滚。
- **CI 门禁**：提供 `assets-cli.mjs verify`，强校验所有 active 资产存在、字节数一致、SHA-256 一致、媒体目录 0 孤儿文件。

---

## 3. 真实世界开源商品与 3D PBR 数据源（零虚构占位）

| 来源 | 许可 | 内容与规模 | 用途 |
|---|---|---|---|
| **Amazon Berkeley Objects (ABO)**<br>https://registry.opendata.aws/amazon-berkeley-objects/ | CC-BY 4.0 | 147,702 真实商品多语元数据 + 398,212 棚拍图 + 8,222 套 360° 图 + 7,900+ 4K PBR `.glb` | 灌入 PG 18（`pgvector`）作为真实多品类商品与 3D 资产主库 |
| **Khronos `glTF-Sample-Assets`**<br>https://github.com/KhronosGroup/glTF-Sample-Assets | CC-BY / CC0 | `MaterialsVariantsShoe`（`KHR_materials_variants`）、`SheenCloth`、金属/玻璃模型 | 验证 Three.js PBR 实时换材质/配色天花板 |
| **标杆独立站公开 `/products.json`** | 公开只读结构 | 真实品牌 SKU、variants、options、材质与尺寸字段密度（如 Sophie Buhai） | 校准模板 Schema 与信息密度基线（不盗用版权图） |

---

## 4. 个人站集成与卫生纪律（跨仓防烂铁律）

- **URL 所有权 ≠ 仓库所有权**：复杂应用独立建仓，上线走 Cloudflare Worker Route（如 `lizliz.xyz/runway*`），禁止长期把十几 MB 构建快照复制进个人站 `public/`。
- **门禁焊进 CI**：`docs/` 根目录只留活契约（历史审计归 `docs/archive/`）；全可索引路由强检 `canonical` + `og:*` + `og:image` 存在；`public/` 强检外部构建产物拦截。
