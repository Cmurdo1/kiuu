import { useState } from 'react'
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { 
  Heart, 
  CreditCard, 
  DollarSign,
  Check,
  X,
  Star,
  Users,
  Shield
} from 'lucide-react'

const DonationModal = ({ isOpen, onClose }) => {
  const [selectedAmount, setSelectedAmount] = useState(10)
  const [customAmount, setCustomAmount] = useState('')
  const [donorName, setDonorName] = useState('')
  const [donorEmail, setDonorEmail] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const presetAmounts = [5, 10, 25, 50, 100]

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount)
    setCustomAmount('')
  }

  const handleCustomAmount = (value) => {
    setCustomAmount(value)
    setSelectedAmount(parseFloat(value) || 0)
  }

  const handleDonate = async () => {
    if (selectedAmount <= 0) return

    setIsProcessing(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsProcessing(false)
    setIsComplete(true)
    
    // In a real app, this would integrate with Stripe or another payment processor
    console.log('Donation processed:', {
      amount: selectedAmount,
      donor: { name: donorName, email: donorEmail }
    })
  }

  const handleClose = () => {
    setIsComplete(false)
    setSelectedAmount(10)
    setCustomAmount('')
    setDonorName('')
    setDonorEmail('')
    onClose()
  }

  if (isComplete) {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-[500px]">
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
            <p className="text-gray-600 mb-6">
              Your donation of ${selectedAmount} helps keep HonestInvoice free for everyone.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <p className="text-sm text-blue-800">
                🎉 You're now part of our community of supporters who believe in honest, transparent invoicing!
              </p>
            </div>
            <Button onClick={handleClose} className="w-full">
              Continue Using HonestInvoice
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center text-xl">
            <Heart className="mr-2 h-6 w-6 text-red-500" />
            Support HonestInvoice
          </DialogTitle>
          <DialogDescription>
            Help us keep HonestInvoice completely free for everyone
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Why Donate Section */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Why Your Support Matters</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-start space-x-2">
                <Shield className="h-4 w-4 text-blue-600 mt-0.5" />
                <div>
                  <div className="font-medium">No Ads</div>
                  <div className="text-gray-600">Clean, distraction-free experience</div>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Star className="h-4 w-4 text-purple-600 mt-0.5" />
                <div>
                  <div className="font-medium">All Features Free</div>
                  <div className="text-gray-600">No premium tiers or limits</div>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Users className="h-4 w-4 text-green-600 mt-0.5" />
                <div>
                  <div className="font-medium">Community Driven</div>
                  <div className="text-gray-600">Built for small businesses</div>
                </div>
              </div>
            </div>
          </div>

          {/* Amount Selection */}
          <div>
            <Label className="text-base font-medium">Choose Amount</Label>
            <div className="grid grid-cols-5 gap-2 mt-2">
              {presetAmounts.map((amount) => (
                <Button
                  key={amount}
                  variant={selectedAmount === amount && !customAmount ? "default" : "outline"}
                  onClick={() => handleAmountSelect(amount)}
                  className="h-12"
                >
                  ${amount}
                </Button>
              ))}
            </div>
            
            <div className="mt-3">
              <Label htmlFor="customAmount">Custom Amount</Label>
              <div className="relative mt-1">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="customAmount"
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="Enter custom amount"
                  value={customAmount}
                  onChange={(e) => handleCustomAmount(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          {/* Donor Information */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Donor Information (Optional)</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="donorName">Name</Label>
                <Input
                  id="donorName"
                  placeholder="Your name"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="donorEmail">Email</Label>
                <Input
                  id="donorEmail"
                  type="email"
                  placeholder="your@email.com"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                />
              </div>
            </div>
            <p className="text-xs text-gray-500">
              We'll send you a thank you email and updates about HonestInvoice (you can unsubscribe anytime)
            </p>
          </div>

          <Separator />

          {/* Payment Summary */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">Donation Amount:</span>
              <span className="text-xl font-bold">${selectedAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-sm text-gray-600">
              <span>Processing Fee:</span>
              <span>$0.00</span>
            </div>
            <div className="text-xs text-gray-500 mt-2">
              100% of your donation goes to supporting HonestInvoice
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <Label className="text-base font-medium mb-3 block">Payment Method</Label>
            <div className="grid grid-cols-1 gap-2">
              <Button 
                variant="outline" 
                className="justify-start h-12"
                disabled={selectedAmount <= 0}
              >
                <CreditCard className="mr-3 h-4 w-4" />
                Credit Card
                <Badge variant="secondary" className="ml-auto">Secure</Badge>
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button variant="outline" onClick={handleClose} className="flex-1">
              Maybe Later
            </Button>
            <Button 
              onClick={handleDonate} 
              disabled={selectedAmount <= 0 || isProcessing}
              className="flex-1 bg-red-500 hover:bg-red-600"
            >
              {isProcessing ? (
                <>Processing...</>
              ) : (
                <>
                  <Heart className="mr-2 h-4 w-4" />
                  Donate ${selectedAmount.toFixed(2)}
                </>
              )}
            </Button>
          </div>

          {/* Disclaimer */}
          <div className="text-xs text-gray-500 text-center">
            <p>
              This is a demo donation system. In a real application, this would integrate with 
              Stripe, PayPal, or another secure payment processor.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default DonationModal

