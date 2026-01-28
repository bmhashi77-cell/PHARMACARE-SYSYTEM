import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { DollarSign, Package, TrendingUp, Users } from 'lucide-react'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalSales: 0,
    totalProfit: 0,
    todaySales: 0,
    totalServing: 0
  })

  const [topSellingData, setTopSellingData] = useState([])
  const [stockReport, setStockReport] = useState([])
  const [reports, setReports] = useState([])
  const [bestSelling, setBestSelling] = useState([])

  useEffect(() => {
    // Load data from localStorage
    const inventory = JSON.parse(localStorage.getItem('inventory') || '[]')
    const sales = JSON.parse(localStorage.getItem('sales') || '[]')

    // Calculate stats
    const totalSalesAmount = sales.reduce((sum, sale) => sum + (sale.total || 0), 0)
    const totalProfitAmount = sales.reduce((sum, sale) => sum + (sale.profit || 0), 0)
    const todaySalesAmount = sales
      .filter(sale => new Date(sale.date).toDateString() === new Date().toDateString())
      .reduce((sum, sale) => sum + (sale.total || 0), 0)

    setStats({
      totalSales: totalSalesAmount,
      totalProfit: totalProfitAmount,
      todaySales: todaySalesAmount,
      totalServing: sales.length
    })

    // Set stock report (first 4 items)
    setStockReport(inventory.slice(0, 4))

    // Calculate top selling medicines
    const medicineSales = {}
    sales.forEach(sale => {
      sale.items?.forEach(item => {
        if (!medicineSales[item.name]) {
          medicineSales[item.name] = 0
        }
        medicineSales[item.name] += item.quantity
      })
    })

    const topSelling = Object.entries(medicineSales)
      .map(([name, quantity]) => ({ name, quantity }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5)

    setTopSellingData(topSelling)

    // Set reports data
    setReports(inventory.slice(0, 4).map(item => ({
      name: item.name,
      expiryDate: item.expiryDate,
      quantity: item.quantitySorted || item.quantity
    })))

    // Calculate best selling for pie chart
    const bestSellingItems = topSelling.slice(0, 5).map((item, index) => ({
      name: item.name,
      value: item.quantity,
      color: ['#3b82f6', '#06b6d4', '#f59e0b', '#ef4444', '#8b5cf6'][index]
    }))
    setBestSelling(bestSellingItems)
  }, [])

  const statCards = [
    {
      title: 'Total Sales',
      value: `$${stats.totalSales}`,
      icon: DollarSign,
      color: 'from-blue-500 to-emerald-500'
    },
    {
      title: 'Total Profit',
      value: `$${stats.totalProfit}`,
      icon: TrendingUp,
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: "Today's Sales",
      value: `$${stats.todaySales}`,
      icon: Package,
      color: 'from-blue-500 to-emerald-500'
    },
    {
      title: 'Total Serving',
      value: `$${stats.totalServing}`,
      icon: Users,
      color: 'from-purple-500 to-pink-500'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventory</h1>
          <p className="text-gray-500 mt-1">Overview of your pharmacy inventory</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-500 to-emerald-500 hover:from-blue-600 hover:to-emerald-600">
          Create Prescription
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <h3 className="text-2xl font-bold mt-2">{stat.value}</h3>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Selling Medicine Chart */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Top Selling Medicine</CardTitle>
              <select className="text-sm border rounded-md px-2 py-1">
                <option>Wk/ly</option>
                <option>Monthly</option>
                <option>Yearly</option>
              </select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topSellingData.length > 0 ? (
                <div className="h-64 flex items-end justify-around gap-4">
                  {topSellingData.map((item, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full bg-gray-100 rounded-t-lg relative" style={{ height: '200px' }}>
                        <div 
                          className={`absolute bottom-0 w-full rounded-t-lg transition-all ${
                            index === 0 ? 'bg-gradient-to-t from-blue-500 to-emerald-400' : 
                            index === 1 ? 'bg-gradient-to-t from-blue-500 to-emerald-400' : 
                            'bg-gradient-to-t from-yellow-500 to-orange-400'
                          }`}
                          style={{ height: `${(item.quantity / Math.max(...topSellingData.map(d => d.quantity))) * 100}%` }}
                        >
                          <div className="absolute top-2 left-0 right-0 text-center text-white font-semibold text-sm">
                            {item.quantity}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-center text-gray-600 font-medium">{item.name}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-400">
                  No sales data available
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Reports */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Reports</CardTitle>
              <select className="text-sm border rounded-md px-2 py-1">
                <option>PourMedicine</option>
              </select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-4 text-sm font-medium text-gray-600 pb-2 border-b">
                <div>Medicine name</div>
                <div>Expiry Date</div>
                <div>Quantity Sorted</div>
              </div>
              {reports.map((item, index) => (
                <div key={index} className="grid grid-cols-3 gap-4 text-sm py-2 hover:bg-gray-50 rounded-lg px-2 -mx-2">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-gray-600">{item.expiryDate || '20 Dec'}</div>
                  <div className="text-emerald-600 font-medium flex items-center gap-2">
                    {item.quantity}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stock Report and Best Selling */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stock Report */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Stock Report</CardTitle>
              <Button variant="link" className="text-blue-500">See All →</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-4 text-sm font-medium text-gray-600 pb-2 border-b">
                <div>Medicine name</div>
                <div>Expiry Date</div>
                <div>Quantity Sorted</div>
              </div>
              {stockReport.map((item, index) => (
                <div key={index} className="grid grid-cols-3 gap-4 text-sm py-2 hover:bg-gray-50 rounded-lg px-2 -mx-2">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-gray-600">{item.expiryDate || '24 Dec 2021'}</div>
                  <div className="text-gray-900 font-medium">{item.quantity}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Best Selling Medicine */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Best Selling Medicine</CardTitle>
              <select className="text-sm border rounded-md px-2 py-1">
                <option>PourMedicine</option>
              </select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <div className="relative w-48 h-48">
                {/* Simple Pie Chart */}
                <svg viewBox="0 0 100 100" className="transform -rotate-90">
                  {bestSelling.map((item, index) => {
                    const total = bestSelling.reduce((sum, i) => sum + i.value, 0)
                    const percentage = (item.value / total) * 100
                    const offset = bestSelling.slice(0, index).reduce((sum, i) => sum + (i.value / total) * 100, 0)
                    return (
                      <circle
                        key={index}
                        cx="50"
                        cy="50"
                        r="25"
                        fill="none"
                        stroke={item.color}
                        strokeWidth="50"
                        strokeDasharray={`${percentage} ${100 - percentage}`}
                        strokeDashoffset={-offset}
                        className="transition-all"
                      />
                    )
                  })}
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <p className="text-2xl font-bold">$556</p>
                  <p className="text-sm text-gray-500">Total Revenue</p>
                </div>
              </div>
              <div className="ml-8 space-y-2">
                {bestSelling.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm">{item.name}</span>
                    <span className="text-sm text-gray-500">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
