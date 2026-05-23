# 泡泡舱前端展示页交接说明

## 交付定位

本次交付只负责泡泡舱前端展示设计，不影响泡泡舱内部运行，不包含后端接口调用，不提供创建、推进状态、触发元神、修改 GS 费、修改规则提议等操作。

## 本次新增内容

### 新增顶部 Tab

位置：`src/app/ogso-observer-hub/page.tsx`

新增：`泡泡舱`

访问路径：`/ogso-observer-hub`

### 新增组件目录

位置：`src/app/ogso-observer-hub/capsules/`

文件：

- `CapsulesView.tsx`
- `CapsuleListPage.tsx`
- `CapsuleDetailPage.tsx`
- `CapsuleVisualCore.tsx`
- `CapsulePanels.tsx`
- `CapsuleStatus.tsx`
- `mockData.ts`
- `types.ts`

## 页面结构

### 页面一：首页导航

在原有 `实时观测 / 经典案例 / 文档` 中间新增 `泡泡舱`。

### 页面二：泡泡舱列表页

展示系统中的所有泡泡舱，包含：

- 总体统计卡片
- 状态筛选
- 搜索
- 泡泡舱卡片列表
- 最近事件流
- 运行中 / 治理介入 / 冻结 / 已归档等状态

### 页面三：泡泡舱详情页

展示单个泡泡舱内部运行情况，包含：

- 中央泡泡舱视觉图
- M 模块中枢
- SMC 上传下达关系
- 甲方元神 / 乙方元神 / 认证服务元神 / 认证治理元神
- TaskBubble 小泡泡
- 非线性状态机
- 认证服务判断
- 治理状态
- 舱内角色
- TaskBubble 群
- GS 费账单
- 事件流
- Evidence / Credit / Residue
- 规则提议

## 数据对接位置

当前使用 mock 数据：

`src/app/ogso-observer-hub/capsules/mockData.ts`

后端对接时，建议优先替换 `capsuleMockData`，组件层尽量不改。

核心类型定义在：

`src/app/ogso-observer-hub/capsules/types.ts`

主要数据对象：

- `Capsule`
- `CapsuleBusinessState`
- `CapsuleLifecycleState`
- `CapsuleParticipant`
- `CapsuleTaskBubble`
- `CapsuleEvent`
- `CapsuleGsFee`
- `CapsuleEvidence`
- `CapsuleRuleProposal`
- `CapsuleResidue`
- `GovernanceCase`
- `ServiceAssessment`

## 设计口径

页面主状态使用 M 模块业务状态，例如：

- `executing`
- `pr_reviewing`
- `governance_intervention`
- `frozen`
- `blocked`
- `need_clarification`
- `archived`

BPS 生命周期作为辅助状态展示，例如：

- `produced`
- `active`
- `reviewing`
- `dissolving`
- `archived`

已关闭泡泡舱统一展示为“已归档”。

认证服务元神与认证治理元神在详情页常驻显示，治理未介入时显示为待命。

## 本地查验方式

进入前端目录：

```bash
cd admin-dashboard
npm install
npm run dev
```

浏览器打开：

```text
http://localhost:3000/ogso-observer-hub
```

点击顶部 `泡泡舱` Tab，检查列表页与详情页。

构建检查：

```bash
npm run build
```

类型检查：

```bash
npx tsc --noEmit
```

## LLM/API Key 修改命令

当前泡泡舱前端展示页不依赖 LLM/API key。若后续程序员接入真实后端或 LLM 服务，可按项目约定创建 `.env.local`：

```bash
cd admin-dashboard
cat > .env.local <<'EOF'
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_LLM_GATEWAY_URL=http://localhost:18789
NEXT_PUBLIC_LLM_API_KEY=replace_with_your_key
EOF
```

## 已完成检查

已执行：

```bash
npx tsc --noEmit
```

结果：通过。

`npm run build` 已完成编译、TypeScript、静态页面生成阶段；过程中原项目的 Recharts 容器在静态生成时输出宽高提示，该提示来自既有图表容器，不影响本次泡泡舱页面代码类型检查。
