import { motion } from "motion/react";
import {
  TrendingDown,
  TrendingUp,
  Zap,
  Award,
  Target,
  Activity,
  Download,
  RefreshCw,
} from "lucide-react";
import { Card } from "../components/ui/card.jsx";
import { Progress } from "../components/ui/progress.jsx";
import { Button } from "../components/ui/button.jsx";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import jsPDF from "jspdf";

export function Dashboard() {
  const kpiData = [
    {
      title: "Total Emissions",
      value: "1,247",
      unit: "tons CO₂",
      change: "+12.3%",
      trend: "up",
      icon: Activity,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      description: "vs last month",
    },
    {
      title: "Total Offset",
      value: "892",
      unit: "tons CO₂",
      change: "+24.5%",
      trend: "up",
      icon: TrendingUp,
      color: "text-primary",
      bgColor: "bg-primary/10",
      description: "vs last month",
    },
    {
      title: "Net Emissions",
      value: "355",
      unit: "tons CO₂",
      change: "-8.2%",
      trend: "down",
      icon: TrendingDown,
      color: "text-primary",
      bgColor: "bg-primary/10",
      description: "vs last month",
    },
    {
      title: "Credits Required",
      value: "71",
      unit: "credits",
      change: "-8.2%",
      trend: "down",
      icon: Award,
      color: "text-blue-600",
      bgColor: "bg-blue-500/10",
      description: "for compliance",
    },
  ];

  const pieData = [
    { name: "Electricity", value: 487, color: "#16A34A", percentage: 39 },
    { name: "Fuel", value: 356, color: "#EF4444", percentage: 29 },
    { name: "Travel", value: 234, color: "#F59E0B", percentage: 19 },
    { name: "Industrial", value: 170, color: "#14B8A6", percentage: 13 },
  ];

  const lineData = [
    { month: "Jan", emissions: 980, offset: 720, net: 260 },
    { month: "Feb", emissions: 1050, offset: 760, net: 290 },
    { month: "Mar", emissions: 1120, offset: 810, net: 310 },
    { month: "Apr", emissions: 1180, offset: 850, net: 330 },
    { month: "May", emissions: 1210, offset: 870, net: 340 },
    { month: "Jun", emissions: 1247, offset: 892, net: 355 },
  ];

  const barData = [
    { category: "Electricity", current: 487, target: 400 },
    { category: "Fuel", current: 356, target: 300 },
    { category: "Travel", current: 234, target: 200 },
    { category: "Industrial", current: 170, target: 150 },
  ];

  const offsetProgress = (892 / 1247) * 100;
  const netZeroProgress = ((1247 - 355) / 1247) * 100;

  const handleExport = () => {
    // Create CSV content
    let csvContent = "CarbonTrack Executive Report\n";
    csvContent += `Generated: ${new Date().toLocaleString()}\n\n`;
    
    // KPI Section
    csvContent += "KEY PERFORMANCE INDICATORS\n";
    csvContent += "Metric,Value,Change,Description\n";
    kpiData.forEach(kpi => {
      csvContent += `${kpi.title},${kpi.value} ${kpi.unit},${kpi.change},${kpi.description}\n`;
    });
    
    csvContent += "\n\nEMISSIONS BY SOURCE\n";
    csvContent += "Source,Emissions (tons),Percentage\n";
    pieData.forEach(item => {
      csvContent += `${item.name},${item.value},${item.percentage}%\n`;
    });
    
    csvContent += "\n\n6-MONTH EMISSIONS TREND\n";
    csvContent += "Month,Emissions (tons),Offset (tons),Net (tons)\n";
    lineData.forEach(month => {
      csvContent += `${month.month},${month.emissions},${month.offset},${month.net}\n`;
    });
    
    csvContent += "\n\nPERFORMANCE VS TARGETS\n";
    csvContent += "Category,Current (tons),Target (tons),Variance\n";
    barData.forEach(category => {
      const variance = ((category.current - category.target) / category.target * 100).toFixed(1);
      csvContent += `${category.category},${category.current},${category.target},${variance}%\n`;
    });
    
    csvContent += "\n\nPROGRESS SUMMARY\n";
    csvContent += "Metric,Value,Details\n";
    csvContent += `Offset Progress,${offsetProgress.toFixed(1)}%,892 / 1247 tons\n`;
    csvContent += `Net-Zero Progress,${netZeroProgress.toFixed(1)}%,355 tons remaining\n`;
    csvContent += `Total Offset,71.5%,892 tons CO₂\n`;
    csvContent += `Carbon Credits Required,71 credits,For full compliance\n`;
    
    csvContent += "\n\nRECOMMENDATIONS\n";
    csvContent += "- Focus on reducing Electricity emissions (39% of total)\n";
    csvContent += "- Implement additional sustainability actions to offset 355 tons\n";
    csvContent += "- Consider purchasing 71 carbon credits for full compliance\n";
    csvContent += "- Monitor monthly trends to maintain net-zero progress\n";
    
    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `CarbonTrack-Report-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-1">Executive Dashboard</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Real-time carbon intelligence • Updated 2 minutes ago
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">Refresh</span>
          </Button>
          <Button onClick={handleExport} size="sm" className="gap-2 bg-primary">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </Button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {kpiData.map((kpi, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="p-4 lg:p-6 hover:shadow-lg transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm h-full">
              <div className="flex items-start justify-between mb-3 lg:mb-4">
                <div
                  className={`w-10 h-10 lg:w-12 lg:h-12 rounded-lg lg:rounded-xl ${kpi.bgColor} flex items-center justify-center`}
                >
                  <kpi.icon className={`w-5 h-5 lg:w-6 lg:h-6 ${kpi.color}`} />
                </div>
                <div
                  className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                    kpi.trend === "down"
                      ? "bg-primary/10 text-primary"
                      : kpi.color === "text-primary"
                      ? "bg-primary/10 text-primary"
                      : "bg-destructive/10 text-destructive"
                  }`}
                >
                  {kpi.trend === "down" ? (
                    <TrendingDown className="w-3 h-3" />
                  ) : (
                    <TrendingUp className="w-3 h-3" />
                  )}
                  <span className="font-medium">{kpi.change}</span>
                </div>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-1">{kpi.title}</p>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl sm:text-3xl font-bold">{kpi.value}</span>
                  <span className="text-xs sm:text-sm text-muted-foreground">{kpi.unit}</span>
                </div>
                <p className="text-xs text-muted-foreground">{kpi.description}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="p-4 lg:p-6 h-full border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4 lg:mb-6">
              <div>
                <h3 className="text-base lg:text-lg font-semibold mb-1">
                  Emissions by Source
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Current month breakdown
                </p>
              </div>
              <Zap className="w-4 h-4 lg:w-5 lg:h-5 text-primary" />
            </div>

            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="grid grid-cols-2 gap-2 mt-4">
              {pieData.map((item, index) => (
                <div key={index} className="flex items-center justify-between gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-xs sm:text-sm text-muted-foreground truncate">
                      {item.name}
                    </span>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-xs sm:text-sm font-semibold">
                      {item.value}t
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.percentage}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Line Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="p-4 lg:p-6 h-full border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4 lg:mb-6">
              <div>
                <h3 className="text-base lg:text-lg font-semibold mb-1">Emissions Trend</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  6-month overview
                </p>
              </div>
              <Activity className="w-4 h-4 lg:w-5 lg:h-5 text-primary" />
            </div>

            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lineData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                  opacity={0.3}
                />
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                  tickLine={false}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Legend 
                  wrapperStyle={{ fontSize: "12px" }}
                  iconType="circle"
                />
                <Line
                  type="monotone"
                  dataKey="emissions"
                  stroke="#EF4444"
                  strokeWidth={2}
                  dot={{ fill: "#EF4444", r: 3 }}
                  name="Emissions"
                />
                <Line
                  type="monotone"
                  dataKey="offset"
                  stroke="#16A34A"
                  strokeWidth={2}
                  dot={{ fill: "#16A34A", r: 3 }}
                  name="Offset"
                />
                <Line
                  type="monotone"
                  dataKey="net"
                  stroke="#F59E0B"
                  strokeWidth={2}
                  dot={{ fill: "#F59E0B", r: 3 }}
                  name="Net"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      </div>

      {/* Bar Chart - New Addition */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card className="p-4 lg:p-6 border-border/50 bg-card/50 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4 lg:mb-6">
            <div>
              <h3 className="text-base lg:text-lg font-semibold mb-1">Performance vs Targets</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Current emissions compared to reduction targets
              </p>
            </div>
            <Target className="w-4 h-4 lg:w-5 lg:h-5 text-primary" />
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
                opacity={0.3}
              />
              <XAxis
                dataKey="category"
                stroke="hsl(var(--muted-foreground))"
                fontSize={11}
                tickLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Legend 
                wrapperStyle={{ fontSize: "12px" }}
                iconType="circle"
              />
              <Bar dataKey="current" fill="#EF4444" name="Current" radius={[4, 4, 0, 0]} />
              <Bar dataKey="target" fill="#16A34A" name="Target" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      {/* Progress Bars */}
      <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Offset Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card className="p-4 lg:p-6 border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex-1 min-w-0">
                <h3 className="text-base lg:text-lg font-semibold mb-1">Offset Progress</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Current offset vs. total emissions
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-xl lg:text-2xl font-bold text-primary">
                  {offsetProgress.toFixed(1)}%
                </div>
                <div className="text-xs text-muted-foreground whitespace-nowrap">
                  892 / 1,247 tons
                </div>
              </div>
            </div>
            <Progress value={offsetProgress} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>0 tons</span>
              <span>Goal: 1,247 tons</span>
            </div>
          </Card>
        </motion.div>

        {/* Net-Zero Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Card className="p-4 lg:p-6 border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex-1 min-w-0">
                <h3 className="text-base lg:text-lg font-semibold mb-1">
                  Net-Zero Progress
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Progress toward carbon neutrality
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-xl lg:text-2xl font-bold text-primary">
                  {netZeroProgress.toFixed(1)}%
                </div>
                <div className="text-xs text-muted-foreground whitespace-nowrap">
                  355 tons left
                </div>
              </div>
            </div>
            <Progress value={netZeroProgress} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>Net-Zero Target</span>
              <span>Current: {netZeroProgress.toFixed(0)}%</span>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
      >
        <Card className="p-4 lg:p-6 border-border/50 bg-gradient-to-br from-primary/5 via-transparent to-emerald-500/5">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3 lg:gap-4">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Target className="w-5 h-5 lg:w-6 lg:h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-base lg:text-lg font-semibold mb-1">
                  355 tons to Net-Zero
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Add more sustainability actions or purchase carbon credits to
                  reach your goal
                </p>
              </div>
            </div>
            <div className="flex gap-2 w-full lg:w-auto">
              <Button className="flex-1 lg:flex-none px-4 py-2 bg-primary hover:bg-primary/90 text-sm">
                Add Actions
              </Button>
              <Button variant="outline" className="flex-1 lg:flex-none px-4 py-2 text-sm">
                View Report
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}