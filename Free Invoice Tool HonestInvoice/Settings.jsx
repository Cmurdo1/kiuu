import { useState } from 'react'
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
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { 
  Building, 
  User, 
  CreditCard, 
  Bell, 
  Palette,
  FileText,
  Mail,
  Phone,
  MapPin,
  Save,
  Heart,
  Shield,
  Globe,
  Download,
  Upload
} from 'lucide-react'
import { useApp } from '../App'

const Settings = () => {
  const { settings, setSettings, user } = useApp()
  const [activeTab, setActiveTab] = useState('company')
  const [tempSettings, setTempSettings] = useState(settings)
  const [hasChanges, setHasChanges] = useState(false)

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' }
  ]

  const handleSettingChange = (key, value) => {
    setTempSettings(prev => ({ ...prev, [key]: value }))
    setHasChanges(true)
  }

  const saveSettings = () => {
    setSettings(tempSettings)
    setHasChanges(false)
  }

  const resetSettings = () => {
    setTempSettings(settings)
    setHasChanges(false)
  }

  const tabs = [
    { id: 'company', label: 'Company Info', icon: Building },
    { id: 'invoice', label: 'Invoice Settings', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'account', label: 'Account', icon: User },
    { id: 'support', label: 'Support', icon: Heart }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1">Manage your account and invoice preferences</p>
        </div>
        {hasChanges && (
          <div className="flex space-x-2">
            <Button variant="outline" onClick={resetSettings}>
              Reset
            </Button>
            <Button onClick={saveSettings}>
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-0">
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-4 py-3 text-left text-sm font-medium rounded-none transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <tab.icon className={`mr-3 h-4 w-4 ${
                      activeTab === tab.id ? 'text-blue-500' : 'text-gray-400'
                    }`} />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Company Information */}
          {activeTab === 'company' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building className="mr-2 h-5 w-5" />
                  Company Information
                </CardTitle>
                <CardDescription>
                  This information will appear on your invoices and communications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={tempSettings.companyName}
                      onChange={(e) => handleSettingChange('companyName', e.target.value)}
                      placeholder="Your Company Name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyEmail">Email Address</Label>
                    <Input
                      id="companyEmail"
                      type="email"
                      value={tempSettings.companyEmail}
                      onChange={(e) => handleSettingChange('companyEmail', e.target.value)}
                      placeholder="company@example.com"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="companyPhone">Phone Number</Label>
                    <Input
                      id="companyPhone"
                      value={tempSettings.companyPhone}
                      onChange={(e) => handleSettingChange('companyPhone', e.target.value)}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyWebsite">Website</Label>
                    <Input
                      id="companyWebsite"
                      value={tempSettings.companyWebsite || ''}
                      onChange={(e) => handleSettingChange('companyWebsite', e.target.value)}
                      placeholder="https://yourcompany.com"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="companyAddress">Address</Label>
                  <Textarea
                    id="companyAddress"
                    value={tempSettings.companyAddress}
                    onChange={(e) => handleSettingChange('companyAddress', e.target.value)}
                    placeholder="Your company address..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Invoice Settings */}
          {activeTab === 'invoice' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="mr-2 h-5 w-5" />
                    Invoice Defaults
                  </CardTitle>
                  <CardDescription>
                    Set default values for new invoices
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="currency">Default Currency</Label>
                      <Select 
                        value={tempSettings.currency} 
                        onValueChange={(value) => handleSettingChange('currency', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {currencies.map((currency) => (
                            <SelectItem key={currency.code} value={currency.code}>
                              {currency.symbol} {currency.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="taxRate">Default Tax Rate (%)</Label>
                      <Input
                        id="taxRate"
                        type="number"
                        min="0"
                        max="100"
                        step="0.01"
                        value={tempSettings.taxRate}
                        onChange={(e) => handleSettingChange('taxRate', parseFloat(e.target.value) || 0)}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="paymentTerms">Payment Terms (days)</Label>
                      <Select 
                        value={tempSettings.paymentTerms?.toString() || '30'} 
                        onValueChange={(value) => handleSettingChange('paymentTerms', parseInt(value))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="7">7 days</SelectItem>
                          <SelectItem value="14">14 days</SelectItem>
                          <SelectItem value="30">30 days</SelectItem>
                          <SelectItem value="60">60 days</SelectItem>
                          <SelectItem value="90">90 days</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="invoicePrefix">Invoice Number Prefix</Label>
                      <Input
                        id="invoicePrefix"
                        value={tempSettings.invoicePrefix}
                        onChange={(e) => handleSettingChange('invoicePrefix', e.target.value)}
                        placeholder="INV-"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="nextInvoiceNumber">Next Invoice Number</Label>
                      <Input
                        id="nextInvoiceNumber"
                        type="number"
                        min="1"
                        value={tempSettings.nextInvoiceNumber}
                        onChange={(e) => handleSettingChange('nextInvoiceNumber', parseInt(e.target.value) || 1)}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="defaultTerms">Default Terms & Conditions</Label>
                    <Textarea
                      id="defaultTerms"
                      value={tempSettings.defaultTerms || 'Payment is due within 30 days of invoice date.'}
                      onChange={(e) => handleSettingChange('defaultTerms', e.target.value)}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Notifications */}
          {activeTab === 'notifications' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="mr-2 h-5 w-5" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>
                  Choose what notifications you'd like to receive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-gray-600">Receive email updates about your invoices</p>
                    </div>
                    <Switch 
                      checked={tempSettings.emailNotifications !== false}
                      onCheckedChange={(checked) => handleSettingChange('emailNotifications', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Payment Reminders</Label>
                      <p className="text-sm text-gray-600">Send automatic payment reminders to clients</p>
                    </div>
                    <Switch 
                      checked={tempSettings.paymentReminders !== false}
                      onCheckedChange={(checked) => handleSettingChange('paymentReminders', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Invoice Status Updates</Label>
                      <p className="text-sm text-gray-600">Get notified when invoices are viewed or paid</p>
                    </div>
                    <Switch 
                      checked={tempSettings.statusUpdates !== false}
                      onCheckedChange={(checked) => handleSettingChange('statusUpdates', checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Appearance */}
          {activeTab === 'appearance' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Palette className="mr-2 h-5 w-5" />
                  Appearance Settings
                </CardTitle>
                <CardDescription>
                  Customize the look and feel of your invoices
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Invoice Template</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                    {['modern', 'classic', 'minimal'].map((template) => (
                      <div 
                        key={template}
                        className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                          tempSettings.invoiceTemplate === template 
                            ? 'border-blue-500 bg-blue-50' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => handleSettingChange('invoiceTemplate', template)}
                      >
                        <div className="aspect-[3/4] bg-gray-100 rounded mb-2"></div>
                        <div className="text-sm font-medium capitalize">{template}</div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="accentColor">Accent Color</Label>
                  <div className="flex items-center space-x-2 mt-2">
                    <input
                      type="color"
                      id="accentColor"
                      value={tempSettings.accentColor || '#3b82f6'}
                      onChange={(e) => handleSettingChange('accentColor', e.target.value)}
                      className="w-12 h-10 border border-gray-300 rounded"
                    />
                    <Input
                      value={tempSettings.accentColor || '#3b82f6'}
                      onChange={(e) => handleSettingChange('accentColor', e.target.value)}
                      placeholder="#3b82f6"
                      className="w-32"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Account */}
          {activeTab === 'account' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="mr-2 h-5 w-5" />
                    Account Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="h-8 w-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">{user?.name || 'Demo User'}</h3>
                      <p className="text-sm text-gray-600">{user?.email || 'demo@example.com'}</p>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <div>
                      <Label>Account Type</Label>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge className="bg-green-100 text-green-800">Free Forever</Badge>
                        <span className="text-sm text-gray-600">All features included</span>
                      </div>
                    </div>
                    
                    <div>
                      <Label>Data Export</Label>
                      <p className="text-sm text-gray-600 mb-2">Download all your data</p>
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Export Data
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Support */}
          {activeTab === 'support' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Heart className="mr-2 h-5 w-5 text-red-500" />
                    Support HonestInvoice
                  </CardTitle>
                  <CardDescription>
                    Help us keep HonestInvoice free for everyone
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-medium text-blue-900 mb-2">Why Donate?</h3>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Keep all features completely free</li>
                      <li>• No ads or watermarks</li>
                      <li>• Continuous development and improvements</li>
                      <li>• Server costs and maintenance</li>
                    </ul>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[5, 10, 25, 50].map((amount) => (
                      <Button key={amount} variant="outline" className="h-12">
                        ${amount}
                      </Button>
                    ))}
                  </div>
                  
                  <div className="flex space-x-2">
                    <Input placeholder="Custom amount" />
                    <Button className="bg-red-500 hover:bg-red-600">
                      <Heart className="mr-2 h-4 w-4" />
                      Donate
                    </Button>
                  </div>
                  
                  <p className="text-xs text-gray-500">
                    100% voluntary • Secure payment • No features locked behind donations
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Help & Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="mr-2 h-4 w-4" />
                    Documentation
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Mail className="mr-2 h-4 w-4" />
                    Contact Support
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Globe className="mr-2 h-4 w-4" />
                    Community Forum
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings

