import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Search, Trash2 } from 'lucide-react'
import { useToast } from '@/components/ui/toast'

export default function Sales() {
  const { toast } = useToast()
  const [sales, setSales] = useState([])
  const [inventory, setInventory] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [cart, setCart] = useState([])
  const [selectedMedicine, setSelectedMedicine] = useState('')
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const salesData = JSON.parse(localStorage.getItem('sales') || '[]')
    const inventoryData = JSON.parse(localStorage.getItem('inventory') || '[]')
    setSales(salesData)
    setInventory(inventoryData)
  }

  const addToCart = () => {
    if (!selectedMedicine) return
    
    const medicine = inventory.find(item => item.id === parseInt(selectedMedicine))
    if (!medicine) return

    const existingItem = cart.find(item => item.id === medicine.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === medicine.id
          ? { ...item, quantity: item.quantity + parseInt(quantity) }
          : item
      ))
    } else {
      setCart([...cart, { ...medicine, quantity: parseInt(quantity) }])
    }
    
    setSelectedMedicine('')
    setQuantity(1)
  }

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)
  }

  const handleCheckout = () => {
    if (cart.length === 0) return

    const sale = {
      id: Date.now(),
      date: new Date().toISOString(),
      items: cart,
      total: parseFloat(calculateTotal()),
      profit: parseFloat(calculateTotal()) * 0.3 // 30% profit margin
    }

    // Update sales
    const salesData = JSON.parse(localStorage.getItem('sales') || '[]')
    salesData.push(sale)
    localStorage.setItem('sales', JSON.stringify(salesData))

    // Update inventory quantities
    const inventoryData = JSON.parse(localStorage.getItem('inventory') || '[]')
    cart.forEach(cartItem => {
      const index = inventoryData.findIndex(item => item.id === cartItem.id)
      if (index !== -1) {
        inventoryData[index].quantity = parseInt(inventoryData[index].quantity) - cartItem.quantity
      }
    })
    localStorage.setItem('inventory', JSON.stringify(inventoryData))

    toast({
      title: 'Sale completed',
      description: 'The sale has been recorded successfully.',
      variant: 'success'
    })
    setCart([])
    setShowForm(false)
    loadData()
  }

  const filteredSales = sales.filter(sale =>
    new Date(sale.date).toLocaleDateString().includes(searchTerm)
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sales Management</h1>
          <p className="text-gray-500 mt-1">Process sales and view transaction history</p>
        </div>
        <Button 
          onClick={() => setShowForm(!showForm)}
          className="bg-gradient-to-r from-blue-500 to-emerald-500 hover:from-blue-600 hover:to-emerald-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Sale
        </Button>
      </div>

      {showForm && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Add Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="medicine">Select Medicine</Label>
                <select
                  id="medicine"
                  value={selectedMedicine}
                  onChange={(e) => setSelectedMedicine(e.target.value)}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">Choose a medicine</option>
                  {inventory.map(item => (
                    <option key={item.id} value={item.id}>
                      {item.name} - ${item.price} (Stock: {item.quantity})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
              <Button onClick={addToCart} className="w-full">
                Add to Cart
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cart</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {cart.length > 0 ? (
                  <>
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">
                            ${item.price} × {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    <div className="border-t pt-3 mt-3">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-semibold">Total:</span>
                        <span className="text-2xl font-bold text-emerald-600">${calculateTotal()}</span>
                      </div>
                      <Button 
                        onClick={handleCheckout}
                        className="w-full bg-gradient-to-r from-blue-500 to-emerald-500"
                      >
                        Complete Sale
                      </Button>
                    </div>
                  </>
                ) : (
                  <p className="text-center text-gray-500 py-8">Cart is empty</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Sales History</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by date..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Profit</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSales.length > 0 ? (
                filteredSales.map((sale) => (
                  <TableRow key={sale.id}>
                    <TableCell>{new Date(sale.date).toLocaleString()}</TableCell>
                    <TableCell>
                      {sale.items?.map(item => item.name).join(', ')}
                    </TableCell>
                    <TableCell className="font-semibold text-emerald-600">
                      ${sale.total?.toFixed(2)}
                    </TableCell>
                    <TableCell className="font-semibold text-blue-600">
                      ${sale.profit?.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-gray-500 py-8">
                    No sales recorded yet
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
