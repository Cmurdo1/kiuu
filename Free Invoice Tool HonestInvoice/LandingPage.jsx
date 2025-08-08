import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  FileText, 
  Users, 
  CreditCard, 
  BarChart3, 
  Clock, 
  Shield, 
  Zap, 
  Heart,
  Check,
  Star,
  ArrowRight,
  Download,
  Mail,
  Globe
} from 'lucide-react'
import { useApp } from '../App'
import DonationModal from './DonationModal'

const LandingPage = () => {
  const { setUser } = useApp()
  const [email, setEmail] = useState('')
  const [showDonation, setShowDonation] = useState(false)

  const handleGetStarted = () => {
    // For demo purposes, we'll create a mock user
    setUser({
      id: '1',
      name: 'Demo User',
      email: email || 'demo@example.com'
    })
  }

  const handleDonate = () => {
    setShowDonation(true)
  }

  const features = [
    {
      icon: FileText,
      title: 'Professional Invoices',
      description: 'Create beautiful, professional invoices with customizable templates'
    },
    {
      icon: Users,
      title: 'Client Management',
      description: 'Organize and manage all your clients in one place'
    },
    {
      icon: CreditCard,
      title: 'Online Payments',
      description: 'Accept payments directly through your invoices'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reports',
      description: 'Track your revenue and payment analytics'
    },
    {
      icon: Clock,
      title: 'Recurring Invoices',
      description: 'Set up automatic recurring billing for regular clients'
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Your data is encrypted and securely stored'
    }
  ]

  const benefits = [
    'Completely free forever',
    'No limits on invoices or clients',
    'No ads or watermarks',
    'Professional PDF generation',
    'Email delivery',
    'Payment tracking',
    'Multi-currency support',
    'Mobile responsive'
  ]

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">HonestInvoice</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" className="flex items-center" onClick={handleDonate}>
                <Heart className="h-4 w-4 mr-2 text-red-500" />
                Donate
              </Button>
              <Button onClick={handleGetStarted}>
                Get Started Free
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">
            100% Free Forever
          </Badge>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Create Professional Invoices
            <span className="text-blue-600 block">Completely Free</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            HonestInvoice is a completely free invoice generator with no limits, no ads, and no hidden fees. 
            Create unlimited professional invoices and manage your business finances with ease.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              />
              <Button onClick={handleGetStarted} className="rounded-l-none px-6 py-3">
                Start Creating
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex justify-center items-center space-x-8 text-sm text-gray-500">
            <div className="flex items-center">
              <Check className="h-4 w-4 text-green-500 mr-2" />
              No credit card required
            </div>
            <div className="flex items-center">
              <Check className="h-4 w-4 text-green-500 mr-2" />
              No limits
            </div>
            <div className="flex items-center">
              <Check className="h-4 w-4 text-green-500 mr-2" />
              No ads
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything You Need to Invoice Like a Pro
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              All features are completely free with no restrictions. We believe in honest, transparent invoicing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <feature.icon className="h-12 w-12 text-blue-600 mb-4" />
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose HonestInvoice?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We believe invoicing should be simple, professional, and accessible to everyone. 
                That's why we've made HonestInvoice completely free with all features included.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Support Our Mission
              </h3>
              <p className="text-gray-600 mb-6">
                HonestInvoice is completely free and always will be. If you find it useful, 
                consider making a voluntary donation to help us keep the service running.
              </p>
              <Button className="w-full mb-4 bg-red-500 hover:bg-red-600" onClick={handleDonate}>
                <Heart className="h-4 w-4 mr-2" />
                Make a Donation
              </Button>
              <p className="text-sm text-gray-500 text-center">
                100% voluntary • No features locked behind donations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Invoicing?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses who trust HonestInvoice for their invoicing needs.
          </p>
          <Button 
            size="lg" 
            onClick={handleGetStarted}
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg"
          >
            Create Your First Invoice
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <FileText className="h-6 w-6 text-blue-400 mr-2" />
                <span className="text-lg font-bold">HonestInvoice</span>
              </div>
              <p className="text-gray-400">
                Free, honest invoicing for everyone.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Invoice Generator</li>
                <li>Client Management</li>
                <li>Payment Tracking</li>
                <li>Analytics</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Donate</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 HonestInvoice. Made with ❤️ for the community.</p>
          </div>
        </div>
      </footer>
      </div>
      
      <DonationModal 
        isOpen={showDonation} 
        onClose={() => setShowDonation(false)} 
      />
    </>
  )
}

export default LandingPage

