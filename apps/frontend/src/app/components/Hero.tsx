export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2 lg:items-center">
            {/* Left Column - Text Content */}
            <div className="mx-auto w-full max-w-xl lg:mx-0">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                Unleash Efficiency with Smart Vendor & Inventory Management
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                InvntryFlow empowers businesses to gain full control over their stock and cultivate strong, reliable vendor relationships. Simplify operations and boost your bottom line.
              </p>
              <div className="mt-10 flex items-center gap-x-6">
                <a
                  href="#features"
                  className="rounded-lg border-2 border-blue-600 bg-white px-6 py-3 text-base font-semibold text-blue-600 shadow-sm hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
                >
                  Learn More
                </a>
              </div>
            </div>

            {/* Right Column - Simple Dashboard Illustration */}
            <div className="relative">
              <div className="relative mx-auto w-full max-w-lg">
                {/* Dashboard Frame */}
                <div className="relative bg-blue-50 rounded-2xl shadow-2xl p-8 border border-blue-200">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <div className="text-sm text-gray-500">Dashboard</div>
                  </div>
                  
                  {/* Chart Section */}
                  <div className="space-y-4">
                    {/* Bar Chart */}
                    <div className="flex items-end space-x-1 h-16">
                      <div className="w-4 bg-blue-500 rounded-t-sm" style={{ height: '40%' }}></div>
                      <div className="w-4 bg-blue-500 rounded-t-sm" style={{ height: '60%' }}></div>
                      <div className="w-4 bg-blue-500 rounded-t-sm" style={{ height: '80%' }}></div>
                      <div className="w-4 bg-blue-500 rounded-t-sm" style={{ height: '50%' }}></div>
                      <div className="w-4 bg-blue-500 rounded-t-sm" style={{ height: '90%' }}></div>
                      <div className="w-4 bg-blue-500 rounded-t-sm" style={{ height: '70%' }}></div>
                    </div>
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white rounded-lg p-3 shadow-sm">
                        <div className="text-xs text-gray-500">Inventory</div>
                        <div className="text-lg font-semibold text-gray-900">1,234</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 shadow-sm">
                        <div className="text-xs text-gray-500">Vendors</div>
                        <div className="text-lg font-semibold text-gray-900">56</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-300 rounded-full opacity-60"></div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-purple-300 rounded-full opacity-60"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
