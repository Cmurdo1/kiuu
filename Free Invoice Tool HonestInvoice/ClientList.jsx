import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { 
  Plus, 
  Search, 
  MoreHorizontal,
  Edit,
  Trash2,
  Mail,
  Phone,
  MapPin,
  FileText,
  DollarSign,
  User,
  Building
} from 'lucide-react'
import { useApp } from '../App'

const ClientList = () => {
  const { clients, setClients } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingClient, setEditingClient] = useState(null)
  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    company: '',
    notes: ''
  })

  // Mock client data - in a real app, this would come from your state/API
  const mockClients = [
    {
      id: '1',
      name: 'John Smith',
      email: 'john@acme.com',
      phone: '+1 (555) 123-4567',
      address: '123 Business St, Suite 100\nNew York, NY 10001',
      company: 'Acme Corporation',
      notes: 'Preferred client, always pays on time',
      totalInvoiced: 15000,
      totalPaid: 12000,
      invoiceCount: 8,
      lastInvoice: '2025-01-05'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah@techsolutions.com',
      phone: '+1 (555) 987-6543',
      address: '456 Tech Ave\nSan Francisco, CA 94105',
      company: 'Tech Solutions Ltd',
      notes: 'New client, requires detailed invoices',
      totalInvoiced: 8500,
      totalPaid: 8500,
      invoiceCount: 3,
      lastInvoice: '2025-01-03'
    },
    {
      id: '3',
      name: 'Mike Davis',
      email: 'mike@designstudio.com',
      phone: '+1 (555) 456-7890',
      address: '789 Creative Blvd\nLos Angeles, CA 90210',
      company: 'Design Studio Pro',
      notes: 'Creative agency, works on retainer',
      totalInvoiced: 25000,
      totalPaid: 20000,
      invoiceCount: 12,
      lastInvoice: '2025-01-02'
    },
    {
      id: '4',
      name: 'Lisa Chen',
      email: 'lisa@marketingplus.com',
      phone: '+1 (555) 321-0987',
      address: '321 Marketing Way\nChicago, IL 60601',
      company: 'Marketing Plus Inc',
      notes: 'Monthly recurring services',
      totalInvoiced: 6750,
      totalPaid: 5400,
      invoiceCount: 5,
      lastInvoice: '2024-12-28'
    }
  ]

  // Use mock data if no clients in state
  const displayClients = clients.length > 0 ? clients : mockClients

  const filteredClients = displayClients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.company.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddClient = () => {
    if (!newClient.name || !newClient.email) return

    const client = {
      id: Date.now().toString(),
      ...newClient,
      totalInvoiced: 0,
      totalPaid: 0,
      invoiceCount: 0,
      lastInvoice: null
    }

    setClients(prev => [...prev, client])
    setNewClient({
      name: '',
      email: '',
      phone: '',
      address: '',
      company: '',
      notes: ''
    })
    setIsAddDialogOpen(false)
  }

  const handleEditClient = (client) => {
    setEditingClient(client)
    setNewClient(client)
    setIsAddDialogOpen(true)
  }

  const handleUpdateClient = () => {
    if (!newClient.name || !newClient.email) return

    setClients(prev => prev.map(client => 
      client.id === editingClient.id ? { ...client, ...newClient } : client
    ))
    
    setEditingClient(null)
    setNewClient({
      name: '',
      email: '',
      phone: '',
      address: '',
      company: '',
      notes: ''
    })
    setIsAddDialogOpen(false)
  }

  const handleDeleteClient = (clientId) => {
    if (confirm('Are you sure you want to delete this client?')) {
      setClients(prev => prev.filter(client => client.id !== clientId))
    }
  }

  const totalClients = displayClients.length
  const totalInvoiced = displayClients.reduce((sum, client) => sum + (client.totalInvoiced || 0), 0)
  const totalPaid = displayClients.reduce((sum, client) => sum + (client.totalPaid || 0), 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Clients</h1>
          <p className="text-gray-600 mt-1">Manage your client relationships</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Client
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>
                {editingClient ? 'Edit Client' : 'Add New Client'}
              </DialogTitle>
              <DialogDescription>
                {editingClient ? 'Update client information' : 'Add a new client to your database'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={newClient.name}
                    onChange={(e) => setNewClient(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Client name"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newClient.email}
                    onChange={(e) => setNewClient(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="client@example.com"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={newClient.phone}
                    onChange={(e) => setNewClient(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="Phone number"
                  />
                </div>
                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    value={newClient.company}
                    onChange={(e) => setNewClient(prev => ({ ...prev, company: e.target.value }))}
                    placeholder="Company name"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={newClient.address}
                  onChange={(e) => setNewClient(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="Client address..."
                  rows={3}
                />
              </div>
              
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={newClient.notes}
                  onChange={(e) => setNewClient(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Additional notes about the client..."
                  rows={2}
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => {
                  setIsAddDialogOpen(false)
                  setEditingClient(null)
                  setNewClient({
                    name: '',
                    email: '',
                    phone: '',
                    address: '',
                    company: '',
                    notes: ''
                  })
                }}>
                  Cancel
                </Button>
                <Button onClick={editingClient ? handleUpdateClient : handleAddClient}>
                  {editingClient ? 'Update Client' : 'Add Client'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Clients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalClients}</div>
            <p className="text-xs text-gray-600 mt-1">Active relationships</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Invoiced</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalInvoiced.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">Across all clients</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalPaid.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">
              {totalInvoiced > 0 ? Math.round((totalPaid / totalInvoiced) * 100) : 0}% collection rate
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Client Directory</CardTitle>
              <CardDescription>Manage your client information and history</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search clients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          {filteredClients.length === 0 ? (
            <div className="text-center py-12">
              <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No clients found</h3>
              <p className="text-gray-600 mb-4">
                {searchTerm 
                  ? 'Try adjusting your search criteria.'
                  : 'Get started by adding your first client.'
                }
              </p>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Client
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredClients.map((client) => (
                <Card key={client.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{client.name}</CardTitle>
                          {client.company && (
                            <div className="flex items-center text-sm text-gray-600 mt-1">
                              <Building className="h-3 w-3 mr-1" />
                              {client.company}
                            </div>
                          )}
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEditClient(client)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="mr-2 h-4 w-4" />
                            Create Invoice
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={() => handleDeleteClient(client.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <Mail className="h-3 w-3 mr-2" />
                        {client.email}
                      </div>
                      {client.phone && (
                        <div className="flex items-center text-sm text-gray-600">
                          <Phone className="h-3 w-3 mr-2" />
                          {client.phone}
                        </div>
                      )}
                      {client.address && (
                        <div className="flex items-start text-sm text-gray-600">
                          <MapPin className="h-3 w-3 mr-2 mt-0.5" />
                          <span className="line-clamp-2">{client.address}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="border-t pt-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-gray-600">Total Invoiced</div>
                          <div className="font-medium">${(client.totalInvoiced || 0).toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Invoices</div>
                          <div className="font-medium">{client.invoiceCount || 0}</div>
                        </div>
                      </div>
                      
                      {client.lastInvoice && (
                        <div className="mt-2 text-xs text-gray-500">
                          Last invoice: {client.lastInvoice}
                        </div>
                      )}
                    </div>
                    
                    {client.notes && (
                      <div className="border-t pt-3">
                        <div className="text-xs text-gray-500 mb-1">Notes</div>
                        <div className="text-sm text-gray-700 line-clamp-2">{client.notes}</div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default ClientList

