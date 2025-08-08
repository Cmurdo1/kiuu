import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Settings, 
  Plus,
  BarChart3,
  Clock,
  CreditCard
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const Sidebar = () => {
  const location = useLocation()

  const navigation = [
    {
      name: 'Dashboard',
      href: '/',
      icon: LayoutDashboard,
      current: location.pathname === '/'
    },
    {
      name: 'Invoices',
      href: '/invoices',
      icon: FileText,
      current: location.pathname.startsWith('/invoices'),
      badge: '12' // This would be dynamic in a real app
    },
    {
      name: 'Clients',
      href: '/clients',
      icon: Users,
      current: location.pathname === '/clients',
      badge: '8'
    },
    {
      name: 'Analytics',
      href: '/analytics',
      icon: BarChart3,
      current: location.pathname === '/analytics'
    },
    {
      name: 'Settings',
      href: '/settings',
      icon: Settings,
      current: location.pathname === '/settings'
    }
  ]

  const quickActions = [
    {
      name: 'New Invoice',
      href: '/invoices/new',
      icon: Plus,
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      name: 'Quick Payment',
      href: '/payments/new',
      icon: CreditCard,
      color: 'bg-green-600 hover:bg-green-700'
    }
  ]

  return (
    <div className="flex flex-col w-64 bg-white border-r border-gray-200 h-screen">
      {/* Quick Actions */}
      <div className="p-4 border-b border-gray-200">
        <div className="space-y-2">
          {quickActions.map((action) => (
            <Link key={action.name} to={action.href}>
              <Button className={cn("w-full justify-start", action.color)}>
                <action.icon className="mr-2 h-4 w-4" />
                {action.name}
              </Button>
            </Link>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigation.map((item) => (
            <li key={item.name}>
              <Link
                to={item.href}
                className={cn(
                  'group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                  item.current
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                )}
              >
                <item.icon
                  className={cn(
                    'mr-3 h-5 w-5 flex-shrink-0',
                    item.current ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                  )}
                />
                <span className="flex-1">{item.name}</span>
                {item.badge && (
                  <Badge 
                    variant="secondary" 
                    className={cn(
                      "ml-auto",
                      item.current ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                    )}
                  >
                    {item.badge}
                  </Badge>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Recent Activity */}
      <div className="p-4 border-t border-gray-200">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Recent Activity
        </h3>
        <div className="space-y-2">
          <div className="flex items-center text-sm text-gray-600">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
            <span className="truncate">Invoice #001 paid</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
            <span className="truncate">New client added</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></div>
            <span className="truncate">Invoice #002 sent</span>
          </div>
        </div>
      </div>

      {/* Support Section */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-2">
            Enjoying HonestInvoice?
          </p>
          <Button variant="outline" size="sm" className="w-full text-xs">
            ❤️ Support Us
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Sidebar

