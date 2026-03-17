# 📊 全网实时盯盘台

> 一款支持虚拟币、A股、港股、美股、ETF、基金、贵金属的全资产实时行情监控桌面软件，内置 AI 自动交易引擎。

![Platform](https://img.shields.io/badge/Platform-Windows-blue)
![Electron](https://img.shields.io/badge/Electron-28-47848F?logo=electron)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ 功能特性

### 📈 实时盯盘台
| 板块 | 数据源 | 刷新频率 |
|------|--------|---------|
| 🪙 虚拟币（BTC/ETH/SOL 等） | Binance API | 每10秒 |
| 📈 A股 / 港股 | 新浪财经 | 每5秒 |
| 🇺🇸 美股 / ETF | Alpha Vantage | 每1分钟 |
| 🏦 基金净值 | 天天基金 | 每5分钟 |
| 🥇 贵金属 / 外汇 | Yahoo Finance | 每1分钟 |

- 价格变化时行闪烁红/绿高亮
- 7日走势迷你 K 线图
- 自定义价格警戒线，触达弹出 Windows 系统通知
- 涨跌热力图一览全局
- 支持随时添加任意标的

### 🤖 AI 自动交易引擎
- **模拟盘 / 实盘切换** — 默认模拟盘，真实行情 + 虚拟资金，零风险测试
- **技术指标策略** — MA 均线交叉、RSI 超买超卖、MACD，可自由组合
- **Claude AI 决策** — 将实时价格 + 技术指标发送给 Claude AI，由 AI 给出 BUY/SELL/HOLD 及置信度
- **双重确认机制** — 支持「只用AI」/「只用指标」/「AI + 指标共同确认」三种模式
- **完整风控体系** — 止损/止盈/每日最大亏损上限/单笔仓位限制
- **Binance 实盘下单** — 配置 API Key 后自动签名下单（现货）
- **持仓/成交/信号历史** — 完整交易记录可查

---

## 🖥️ 截图

> 盯盘台主界面 | AI 交易引擎 | 热力图

---

## 🚀 快速开始

### 方式一：直接下载使用（推荐）

前往 [Releases](../../releases) 页面下载最新版 `全网实时盯盘台-Setup.exe`，安装后即可使用，无需任何环境。

### 方式二：本地开发打包

**环境要求：** Node.js 18+

```bash
# 克隆项目
git clone https://github.com/DoverKA/market-watchdog.git
cd market-watchdog

# 安装依赖（国内推荐使用镜像）
npm config set registry https://registry.npmmirror.com
set ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/
npm install

# 本地运行
npm start

# 打包为 Windows 可执行文件
set CSC_IDENTITY_AUTO_DISCOVERY=false
set WIN_CSC_LINK=
npx electron-builder --win --x64 --dir
```

打包完成后在 `dist/win-unpacked/` 找到 `全网实时盯盘台.exe`。

---

## ⚙️ 配置说明

### 美股 / ETF 数据（Alpha Vantage）

1. 访问 [alphavantage.co](https://www.alphavantage.co/support/#api-key) 免费注册获取 API Key
2. 在软件「美股/ETF」页面顶部填入 Key 并保存

### AI 自动交易（Claude API）

1. 访问 [console.anthropic.com](https://console.anthropic.com) 获取 API Key
2. 在「AI 交易引擎」左侧填入 Anthropic API Key

### Binance 实盘交易

1. 登录 Binance → 账户 → API 管理 → 创建 API
2. 开启「现货交易」权限，IP 限制留空
3. 填入 API Key 和 Secret Key，点「测试连接」验证

### VPN / 代理设置

如需访问 Yahoo Finance / Alpha Vantage，修改 `main.js` 中的代理端口：

```js
app.commandLine.appendSwitch('proxy-server', 'http=127.0.0.1:你的端口;https=127.0.0.1:你的端口');
```

常见端口：Clash `7890`、Shadowsocks `1080`、V2Ray `10809`

---

## 📦 项目结构

```
market-watchdog/
├── main.js          # Electron 主进程
├── preload.js       # 安全上下文桥接
├── package.json     # 项目配置
├── src/
│   ├── index.html   # 实时盯盘台主界面
│   └── trading.html # AI 自动交易引擎
└── assets/
    └── icon.png     # 应用图标
```

---

## ⚠️ 风险提示

- 本软件仅供学习和研究使用
- AI 交易决策不保证盈利，市场有风险，投资需谨慎
- **强烈建议先在模拟盘运行至少 2 周，验证策略稳定后再切换实盘**
- 请妥善保管 Binance API Key，不要开启提现权限

---

## 📄 License

MIT © [DoverKA](https://github.com/DoverKA)
