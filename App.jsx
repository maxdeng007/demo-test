// React is loaded globally via CDN

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 font-sans text-gray-800">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-700 opacity-90"></div>
        <div className="absolute inset-0">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,0 L100,0 L100,30 Q90,20 80,30 Q70,40 60,30 Q50,20 40,30 Q30,40 20,30 Q10,20 0,30 Z" fill="white" opacity="0.1" />
          </svg>
        </div>
        <div className="relative py-12 px-4 max-w-6xl mx-auto text-center z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">GOAL AQR另類趨勢離岸基金</h1>
          <p className="mt-2 text-xl opacity-90 text-blue-100">全球多元化投資 | 高夏普比率 | 抗市場波動策略</p>
          <div className="mt-6 flex justify-center space-x-4">
            <span className="px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm text-white backdrop-filter backdrop-blur-sm">成立日期: 2018年1月1日</span>
            <span className="px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm text-white backdrop-filter backdrop-blur-sm">管理規模: 約12億美元</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Overview Section */}
        <section className="grid md:grid-cols-3 gap-8 p-8 bg-white rounded-xl shadow-md border-b border-gray-100">
          <div className="md:col-span-1">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">產品概覽</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              GOAL AQR另類趨勢離岸基金通過AQR Capital Management的量化趨勢跟蹤策略，
              投資於多種另類資產，包括信用、利率、貨幣、商品及數位資產等，
              旨在實現長期風險調整後的優異回報。
            </p>
          </div>
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
            <DataCard title="歷史年化淨收益" value="15.5%" highlight />
            <DataCard title="最大回撤" value="-15.4%" />
            <DataCard title="與傳統市場相關性" value="低至零" />
            <DataCard title="目標夏普比率" value="0.7 - 0.9" highlight />
            <DataCard title="年化波動率" value="14%" highlight />
            <DataCard title="槓桿使用比例" value="NAV 的 30%-40%" />
          </div>
        </section>

        {/* Investment Strategy Summary */}
        <section className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">投資策略總結</h2>
          <ul className="space-y-3 list-disc pl-5 text-sm text-gray-700">
            <li>主動管理的趨勢跟踪策略，在資訊反應前捕捉價格趨勢</li>
            <li>目標夏普比率 0.7 - 0.9，年化波動率 14%</li>
            <li>覆蓋多元化另類資產：信用違約互換指數、利率互換、新興市場貨幣、數位資產、商品、波動率工具</li>
            <li>槓桿使用：保證金權益比率通常為 NAV 的 30%-40%</li>
            <li>阿爾法來源：多樣化的傳統與另類投資組合</li>
          </ul>
        </section>

        {/* Asset Allocation Chart */}
        <section className="grid md:grid-cols-2 gap-8 p-8 bg-white rounded-xl shadow-md border-b border-gray-100">
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">資產配置分布</h2>
            <ul className="space-y-2 text-sm text-gray-700 list-disc pl-5">
              <li>信用違約互換指數 (CDS)</li>
              <li>發達和新興市場利率互換</li>
              <li>新興市場貨幣</li>
              <li>數位資產（比特幣、以太坊等）</li>
              <li>主要指數未包含的商品（農業、能源、金屬等）</li>
              <li>波動率工具（VIX、利率波動率）</li>
              <li>股票因子組合（估值、動能、盈利品質等）</li>
            </ul>
          </div>
          <div>
            <AssetAllocationChart />
          </div>
        </section>

        {/* Performance Highlights */}
        <section className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">年度表現走勢</h2>
          <BarChart />
        </section>

        {/* Fee Structure */}
        <section className="grid md:grid-cols-2 gap-8 bg-white p-6 rounded-xl shadow-md">
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">費用結構</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="pb-2 font-medium text-gray-600">項目</th>
                  <th className="pb-2 font-medium text-gray-600">費用</th>
                  <th className="pb-2 font-medium text-gray-600">說明</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-b">
                  <td className="py-2">認購費</td>
                  <td className="py-2">1.0%</td>
                  <td className="py-2">價外收取</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2">管理費 (GOAL)</td>
                  <td className="py-2">0.5%/年</td>
                  <td className="py-2">價內收取</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2">管理費 (AQR)</td>
                  <td className="py-2">1.5%/年</td>
                  <td className="py-2">價內收取</td>
                </tr>
                <tr>
                  <td className="py-2">表現費</td>
                  <td className="py-2">超額收益20%</td>
                  <td className="py-2">高水位法則</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">流動性安排</h2>
            <LiquidityTimeline />
          </div>
        </section>

        {/* Risk Disclosure */}
        <section className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl">
          <h2 className="text-2xl font-semibold text-red-700 mb-4">重要風險提示</h2>
          <RiskItems />
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto mt-8 py-6 text-center text-sm text-gray-500">
        <p>本文件僅供參考，不構成投資建議或任何承諾。完整條款請參閱英文法律文件。</p>
        <p className="mt-1">© 2025 Olive Asset Management (Hong Kong) Limited</p>
      </footer>
    </div>
  );
}

// ===== Helper Components Below =====

function DataCard({ title, value, highlight = false }) {
  return (
    <div className={`p-4 rounded-lg transition-all duration-300 hover:shadow-md ${highlight ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50'}`}>
      <p className="text-xs text-gray-500">{title}</p>
      <p className={`font-medium mt-1 ${highlight ? 'text-blue-600' : 'text-gray-800'}`}>{value}</p>
    </div>
  );
}

function BarChartItem({ year, value }) {
  const heightPercentage = Math.abs(value) * 2;
  const isPositive = value > 0;

  return (
    <div className="flex flex-col items-center w-full h-full justify-between">
      <div className="h-4 text-xs text-gray-400">{isPositive ? `+${value}%` : `${value}%`}</div>
      <div className="relative w-full h-full flex-grow flex items-end">
        <div
          className={`w-full rounded-t-lg transition-all duration-500 ${isPositive ? 'bg-green-500' : 'bg-red-500'}`}
          style={{ height: `${heightPercentage}px` }}
        ></div>
      </div>
      <div className="h-6 text-xs text-gray-500 mt-1">{year}</div>
    </div>
  );
}

function BarChart() {
  const data = [
    { year: "2018", value: -7.2 },
    { year: "2019", value: 14.5 },
    { year: "2020", value: 20.8 },
    { year: "2021", value: 6.9 },
    { year: "2022", value: 48.9 },
    { year: "2023", value: 14.5 },
    { year: "2024", value: 16.6 },
  ];

  return (
    <div className="h-64 w-full bg-gray-50 rounded-lg p-4 relative overflow-hidden">
      {/* Y轴刻度 */}
      <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between py-1 text-xs text-gray-400 pointer-events-none z-10">
        <div className="text-right pr-2">50%</div>
        <div className="text-right pr-2">40%</div>
        <div className="text-right pr-2">30%</div>
        <div className="text-right pr-2">20%</div>
        <div className="text-right pr-2">10%</div>
        <div className="text-right pr-2">0%</div>
      </div>

      {/* 柱状图容器 */}
      <div className="absolute inset-0 pl-6 pr-2 pt-2 pb-8 flex items-end justify-between">
        {data.map((item, index) => (
          <BarChartItem key={index} year={item.year} value={item.value} />
        ))}
      </div>
    </div>
  );
}

function AssetAllocationChart() {
  const data = [
    { label: "信用 & 利率", percent: 35, color: "stroke-blue-500" },
    { label: "貨幣 & 數位資產", percent: 30, color: "stroke-purple-500" },
    { label: "商品 & 波動率", percent: 25, color: "stroke-green-500" },
    { label: "其他工具", percent: 10, color: "stroke-yellow-500" },
  ];

  const radius = 80;
  const center = 100;

  let cumulative = 0;

  // SVG 弧线路径计算
  function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians)
    };
  }

  function describeArc(x, y, radius, startAngle, endAngle) {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

    return [
      `M ${start.x} ${start.y}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`
    ].join(" ");
  }

  return (
    <div className="relative h-64 flex flex-col items-center justify-center">
      <svg width="200" height="200" viewBox="0 0 200 200">
        <circle cx={center} cy={center} r={radius} fill="none" stroke="#e5e7eb" strokeWidth="20" />
        <g transform="rotate(-90 100 100)">
          {data.map((item, index) => {
            const startAngle = cumulative;
            const endAngle = cumulative + (item.percent / 100) * 360;
            const pathData = describeArc(center, center, radius, startAngle, endAngle);

            cumulative += (item.percent / 100) * 360;

            return (
              <path
                key={index}
                d={pathData}
                fill="none"
                className={item.color}
                strokeWidth="20"
                strokeLinecap="round"
                style={{ transition: "all 1s ease-in-out" }}
              />
            );
          })}
        </g>
        {/* Centered text inside SVG */}
        <text x="100" y="100" textAnchor="middle" dominantBaseline="central" fontSize="32" fontWeight="bold" fill="#222">100%</text>
        <text x="100" y="120" textAnchor="middle" dominantBaseline="central" fontSize="12" fill="#6b7280">資產配置</text>
      </svg>

      {/* 图例 */}
      <div className="flex flex-wrap gap-3 mt-4 justify-center">
        {data.map((item, index) => (
          <LegendItem key={index} color={item.color.replace("stroke-", "bg-")} label={item.label} percent={item.percent} />
        ))}
      </div>
    </div>
  );
}

function LegendItem({ color, label, percent }) {
  return (
    <div className="flex items-center text-sm mt-2">
      <span className={`inline-block w-3 h-3 rounded-full ${color}`}></span>
      <span className="ml-1">{label} ({percent}%)</span>
    </div>
  );
}

function LiquidityTimeline() {
  return (
    <div className="relative">
      <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-blue-100"></div>
      <TimelineItem title="認購" description="每月首個自然日開放，需提前9工作日申請" iconColor="bg-blue-500" />
      <TimelineItem title="贖回" description="每月最後一個自然日，無贖回費" iconColor="bg-purple-500" />
      <TimelineItem title="資金到賬" description="贖回資金預計15個工作日到賬" iconColor="bg-green-500" />
      <TimelineItem title="特殊規定" description="若12個月內贖回超過98%，可扣留2%待審計後支付" iconColor="bg-yellow-500" />
    </div>
  );
}

function TimelineItem({ title, description, iconColor }) {
  return (
    <div className="relative flex items-start mb-4">
      <div className="flex-shrink-0">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${iconColor} text-white text-xs font-medium`}>
          ✓
        </div>
      </div>
      <div className="ml-3">
        <h3 className="text-sm font-medium">{title}</h3>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
    </div>
  );
}

function RiskItems() {
  const risks = [
    "市場風險：非銀行存款，不保本，價值可能下跌",
    "新興市場風險：政治、監管、流動性不確定性較高",
    "虛擬資產風險：極端波動性、網絡安全威脅、缺乏監管",
    "流動性風險：部分投資難以快速變現",
    "贖回風險：可能延遲付款或暫停贖回"
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {risks.map((risk, index) => (
        <RiskItem key={index}>{risk}</RiskItem>
      ))}
    </div>
  );
}

function RiskItem({ children }) {
  return (
    <div className="flex items-start bg-white p-3 rounded-lg shadow-sm border border-red-100">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <span className="text-sm text-red-700">{children}</span>
    </div>
  );
}