import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart3, TrendingUp, Package, DollarSign } from 'lucide-react'

export default function Reports() {
  const [reportData, setReportData] = useState({
    totalSales: 0,
    totalPurchases: 0,
    totalProfit: 0,
    lowStockItems: [],
    topSellingMedicines: [],
    monthlySales: []
  })

  useEffect(() => {
    loadReportData()
  }, [])

  const loadReportData = () => {
    const sales = JSON.parse(localStorage.getItem('sales') || '[]')
    const purchases = JSON.parse(localStorage.getItem('purchases') || '[]')
    const inventory = JSON.parse(localStorage.getItem('inventory') || '[]')

    const totalSales = sales.reduce((sum, sale) => sum + (sale.total || 0), 0)
    const totalPurchases = purchases.reduce((sum, purchase) => sum + (purchase.total || 0), 0)
    const totalProfit = sales.reduce((sum, sale) => sum + (sale.profit || 0), 0)

    const lowStockItems = inventory.filter(item => parseInt(item.quantity) < 10)

    // Calculate top selling medicines
    const medicineSales = {}
    sales.forEach(sale => {
      sale.items?.forEach(item => {
        if (!medicineSales[item.name]) {
          medicineSales[item.name] = { quantity: 0, revenue: 0 }
        }
        medicineSales[item.name].quantity += item.quantity
        medicineSales[item.name].revenue += item.price * item.quantity
      })
    })

    const topSellingMedicines = Object.entries(medicineSales)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5)

    setReportData({
      totalSales,
      totalPurchases,
      totalProfit,
      lowStockItems,
      topSellingMedicines,
      monthlySales: sales
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-500 mt-1">View comprehensive pharmacy analytics</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Sales</p>
                <h3 className="text-2xl font-bold mt-2">${reportData.totalSales.toFixed(2)}</h3>
              </div>
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Purchases</p>
                <h3 className="text-2xl font-bold mt-2">${reportData.totalPurchases.toFixed(2)}</h3>
              </div>
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
                <Package className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Profit</p>
                <h3 className="text-2xl font-bold mt-2">${reportData.totalProfit.toFixed(2)}</h3>
              </div>
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Low Stock Items</p>
                <h3 className="text-2xl font-bold mt-2">{reportData.lowStockItems.length}</h3>
              </div>
              <div className="p-3 rounded-xl bg-gradient-to-br from-red-500 to-orange-500">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Selling Medicines */}
      <Card>
        <CardHeader>
          <CardTitle>Top Selling Medicines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reportData.topSellingMedicines.length > 0 ? (
              reportData.topSellingMedicines.map((medicine, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold">{medicine.name}</p>
                      <p className="text-sm text-gray-600">Quantity Sold: {medicine.quantity}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-600">${medicine.revenue.toFixed(2)}</p>
                    <p className="text-sm text-gray-600">Revenue</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No sales data available</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Low Stock Alert */}
      <Card>
        <CardHeader>
          <CardTitle className="text-red-600">Low Stock Alert</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {reportData.lowStockItems.length > 0 ? (
              reportData.lowStockItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                  <div>
                    <p className="font-semibold text-red-900">{item.name}</p>
                    <p className="text-sm text-red-700">Category: {item.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-red-600">Stock: {item.quantity}</p>
                    <p className="text-xs text-red-500">Reorder needed</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">All items are well stocked</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
