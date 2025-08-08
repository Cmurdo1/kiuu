import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Plus, 
  Trash2, 
  Save, 
  Send, 
  Eye,
  Calculator,
  User,
  Building,
  Mail,
  Phone,
  MapPin
} from 'lucide-react'
import { useApp } from '../App'

const InvoiceCreator = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { settings, clients, invoices, setInvoices } = useApp()
  const isEditing = !!id

  const [invoice, setInvoice] = useState({
    id: '',
    clientId: '',
    client: {
      name: '',
      email: '',
      address: '',
      phone: ''
    },
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    items: [
      { description: '', quantity: 1, rate: 0, amount: 0 }
    ],
    subtotal: 0,
    taxRate: settings.taxRate || 0,
    taxAmount: 0,
    discountType: 'percentage', // 'percentage' or 'fixed'
    discountValue: 0,
    discountAmount: 0,
    total: 0,
    notes: '',
    terms: 'Payment is due within 30 days of invoice date.',
    status: 'draft'
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isEditing) {
      // In a real app, load the invoice data
      const existingInvoice = invoices.find(inv => inv.id === id)
      if (existingInvoice) {
        setInvoice(existingInvoice)
      }
    } else {
      // Generate new invoice ID
      const nextNumber = settings.nextInvoiceNumber || 1
      setInvoice(prev => ({
        ...prev,
        id: `${settings.invoicePrefix || 'INV-'}${String(nextNumber).padStart(3, '0')}`
      }))
    }
  }, [id, isEditing, invoices, settings])

  useEffect(() => {
    calculateTotals()
  }, [invoice.items, invoice.taxRate, invoice.discountType, invoice.discountValue])

  const calculateTotals = () => {
    const subtotal = invoice.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0)
    
    let discountAmount = 0
    if (invoice.discountType === 'percentage') {
      discountAmount = (subtotal * invoice.discountValue) / 100
    } else {
      discountAmount = invoice.discountValue
    }
    
    const taxableAmount = subtotal - discountAmount
    const taxAmount = (taxableAmount * invoice.taxRate) / 100
    const total = taxableAmount + taxAmount

    setInvoice(prev => ({
      ...prev,
      subtotal,
      discountAmount,
      taxAmount,
      total
    }))
  }

  const addItem = () => {
    setInvoice(prev => ({
      ...prev,
      items: [...prev.items, { description: '', quantity: 1, rate: 0, amount: 0 }]
    }))
  }

  const removeItem = (index) => {
    if (invoice.items.length > 1) {
      setInvoice(prev => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index)
      }))
    }
  }

  const updateItem = (index, field, value) => {
    const updatedItems = [...invoice.items]
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value,
      amount: field === 'quantity' || field === 'rate' 
        ? (field === 'quantity' ? value : updatedItems[index].quantity) * 
          (field === 'rate' ? value : updatedItems[index].rate)
        : updatedItems[index].amount
    }
    
    setInvoice(prev => ({ ...prev, items: updatedItems }))
  }

  const selectClient = (clientId) => {
    const selectedClient = clients.find(c => c.id === clientId)
    if (selectedClient) {
      setInvoice(prev => ({
        ...prev,
        clientId,
        client: selectedClient
      }))
    }
  }

  const validateInvoice = () => {
    const newErrors = {}
    
    if (!invoice.client.name) newErrors.clientName = 'Client name is required'
    if (!invoice.client.email) newErrors.clientEmail = 'Client email is required'
    if (!invoice.dueDate) newErrors.dueDate = 'Due date is required'
    if (invoice.items.some(item => !item.description)) newErrors.items = 'All items must have descriptions'
    if (invoice.total <= 0) newErrors.total = 'Invoice total must be greater than 0'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const saveInvoice = (status = 'draft') => {
    if (!validateInvoice()) return

    const invoiceData = {
      ...invoice,
      status,
      updatedAt: new Date().toISOString()
    }

    if (isEditing) {
      setInvoices(prev => prev.map(inv => inv.id === id ? invoiceData : inv))
    } else {
      setInvoices(prev => [...prev, invoiceData])
    }

    navigate('/invoices')
  }

  const previewInvoice = () => {
    // In a real app, this would open a preview modal or new window
    alert('Invoice preview would open here. This feature would show a PDF preview of the invoice.')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isEditing ? 'Edit Invoice' : 'Create Invoice'}
          </h1>
          <p className="text-gray-600 mt-1">
            {isEditing ? `Editing ${invoice.id}` : 'Create a new professional invoice'}
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={previewInvoice}>
            <Eye className="mr-2 h-4 w-4" />
            Preview
          </Button>
          <Button variant="outline" onClick={() => saveInvoice('draft')}>
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button onClick={() => saveInvoice('sent')} className="bg-blue-600 hover:bg-blue-700">
            <Send className="mr-2 h-4 w-4" />
            Save & Send
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Invoice Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Invoice Details */}
          <Card>
            <CardHeader>
              <CardTitle>Invoice Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="invoiceId">Invoice Number</Label>
                  <Input
                    id="invoiceId"
                    value={invoice.id}
                    onChange={(e) => setInvoice(prev => ({ ...prev, id: e.target.value }))}
                    placeholder="INV-001"
                  />
                </div>
                <div>
                  <Label htmlFor="date">Invoice Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={invoice.date}
                    onChange={(e) => setInvoice(prev => ({ ...prev, date: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date *</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={invoice.dueDate}
                    onChange={(e) => setInvoice(prev => ({ ...prev, dueDate: e.target.value }))}
                    className={errors.dueDate ? 'border-red-500' : ''}
                  />
                  {errors.dueDate && <p className="text-red-500 text-sm mt-1">{errors.dueDate}</p>}
                </div>
                <div>
                  <Label>Status</Label>
                  <Badge className={
                    invoice.status === 'paid' ? 'bg-green-100 text-green-800' :
                    invoice.status === 'sent' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }>
                    {invoice.status}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Client Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="mr-2 h-5 w-5" />
                Client Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {clients.length > 0 && (
                <div>
                  <Label>Select Existing Client</Label>
                  <Select onValueChange={selectClient}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a client..." />
                    </SelectTrigger>
                    <SelectContent>
                      {clients.map((client) => (
                        <SelectItem key={client.id} value={client.id}>
                          {client.name} - {client.email}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              
              <Separator />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="clientName">Client Name *</Label>
                  <Input
                    id="clientName"
                    value={invoice.client.name}
                    onChange={(e) => setInvoice(prev => ({
                      ...prev,
                      client: { ...prev.client, name: e.target.value }
                    }))}
                    placeholder="Client Name"
                    className={errors.clientName ? 'border-red-500' : ''}
                  />
                  {errors.clientName && <p className="text-red-500 text-sm mt-1">{errors.clientName}</p>}
                </div>
                <div>
                  <Label htmlFor="clientEmail">Client Email *</Label>
                  <Input
                    id="clientEmail"
                    type="email"
                    value={invoice.client.email}
                    onChange={(e) => setInvoice(prev => ({
                      ...prev,
                      client: { ...prev.client, email: e.target.value }
                    }))}
                    placeholder="client@example.com"
                    className={errors.clientEmail ? 'border-red-500' : ''}
                  />
                  {errors.clientEmail && <p className="text-red-500 text-sm mt-1">{errors.clientEmail}</p>}
                </div>
              </div>
              
              <div>
                <Label htmlFor="clientAddress">Address</Label>
                <Textarea
                  id="clientAddress"
                  value={invoice.client.address}
                  onChange={(e) => setInvoice(prev => ({
                    ...prev,
                    client: { ...prev.client, address: e.target.value }
                  }))}
                  placeholder="Client address..."
                  rows={3}
                />
              </div>
              
              <div>
                <Label htmlFor="clientPhone">Phone</Label>
                <Input
                  id="clientPhone"
                  value={invoice.client.phone}
                  onChange={(e) => setInvoice(prev => ({
                    ...prev,
                    client: { ...prev.client, phone: e.target.value }
                  }))}
                  placeholder="Phone number"
                />
              </div>
            </CardContent>
          </Card>

          {/* Invoice Items */}
          <Card>
            <CardHeader>
              <CardTitle>Invoice Items</CardTitle>
              <CardDescription>Add products or services to your invoice</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {invoice.items.map((item, index) => (
                  <div key={index} className="grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-5">
                      <Label>Description</Label>
                      <Input
                        value={item.description}
                        onChange={(e) => updateItem(index, 'description', e.target.value)}
                        placeholder="Item description..."
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Quantity</Label>
                      <Input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Rate</Label>
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.rate}
                        onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)}
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Amount</Label>
                      <Input
                        value={`$${(item.quantity * item.rate).toFixed(2)}`}
                        disabled
                        className="bg-gray-50"
                      />
                    </div>
                    <div className="col-span-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeItem(index)}
                        disabled={invoice.items.length === 1}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                
                <Button variant="outline" onClick={addItem} className="w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Item
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notes and Terms */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={invoice.notes}
                  onChange={(e) => setInvoice(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Additional notes for the client..."
                  rows={3}
                />
              </div>
              
              <div>
                <Label htmlFor="terms">Terms & Conditions</Label>
                <Textarea
                  id="terms"
                  value={invoice.terms}
                  onChange={(e) => setInvoice(prev => ({ ...prev, terms: e.target.value }))}
                  placeholder="Payment terms and conditions..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Invoice Summary Sidebar */}
        <div className="space-y-6">
          {/* Calculations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calculator className="mr-2 h-5 w-5" />
                Invoice Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Discount */}
              <div>
                <Label>Discount</Label>
                <div className="flex space-x-2">
                  <Select 
                    value={invoice.discountType} 
                    onValueChange={(value) => setInvoice(prev => ({ ...prev, discountType: value }))}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">%</SelectItem>
                      <SelectItem value="fixed">$</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    value={invoice.discountValue}
                    onChange={(e) => setInvoice(prev => ({ ...prev, discountValue: parseFloat(e.target.value) || 0 }))}
                    placeholder="0"
                  />
                </div>
              </div>

              {/* Tax Rate */}
              <div>
                <Label htmlFor="taxRate">Tax Rate (%)</Label>
                <Input
                  id="taxRate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={invoice.taxRate}
                  onChange={(e) => setInvoice(prev => ({ ...prev, taxRate: parseFloat(e.target.value) || 0 }))}
                />
              </div>

              <Separator />

              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${invoice.subtotal.toFixed(2)}</span>
                </div>
                
                {invoice.discountAmount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount:</span>
                    <span>-${invoice.discountAmount.toFixed(2)}</span>
                  </div>
                )}
                
                {invoice.taxAmount > 0 && (
                  <div className="flex justify-between">
                    <span>Tax ({invoice.taxRate}%):</span>
                    <span>${invoice.taxAmount.toFixed(2)}</span>
                  </div>
                )}
                
                <Separator />
                
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>${invoice.total.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Company Info Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building className="mr-2 h-5 w-5" />
                Your Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="font-medium">{settings.companyName || 'Your Company'}</div>
              {settings.companyEmail && (
                <div className="flex items-center text-gray-600">
                  <Mail className="mr-2 h-3 w-3" />
                  {settings.companyEmail}
                </div>
              )}
              {settings.companyPhone && (
                <div className="flex items-center text-gray-600">
                  <Phone className="mr-2 h-3 w-3" />
                  {settings.companyPhone}
                </div>
              )}
              {settings.companyAddress && (
                <div className="flex items-start text-gray-600">
                  <MapPin className="mr-2 h-3 w-3 mt-0.5" />
                  <span>{settings.companyAddress}</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default InvoiceCreator

