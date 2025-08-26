export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2 lg:items-center">
            {/* Left Column - Text Content */}
            <div className="mx-auto w-full max-w-xl lg:mx-0">
              <h1 className="text-4xl font-bold tracking-tight text-revtrack-text-primary sm:text-6xl">
                Unleash Efficiency with Smart Vendor & Inventory Management
              </h1>
              <p className="mt-6 text-lg leading-8 text-revtrack-text-secondary">
                RevTrack empowers businesses to gain full control over their stock and cultivate strong, reliable vendor relationships. Simplify operations and boost your bottom line.
              </p>
              <div className="mt-10 flex items-center gap-x-6">
                <a
                  href="#features"
                  className="revtrack-button-primary"
                >
                  Learn More
                </a>
              </div>
            </div>

            {/* Right Column - Simple Dashboard Illustration */}
            <div className="relative">
              <div className="relative mx-auto w-full max-w-lg">
                {/* Dashboard Frame */}
                <div className="relative bg-revtrack-background rounded-2xl shadow-elevated p-8 border border-revtrack-border">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-revtrack-primary rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-revtrack-text-primary text-xl font-semibold">RevTrack</span>
                    </div>
                    <div className="text-sm text-revtrack-text-light">Dashboard</div>
                  </div>
                  
                  {/* Chart Section */}
                  <div className="space-y-4">
                    {/* Bar Chart */}
                    <div className="flex items-end space-x-1 h-16">
                      <div className="w-4 bg-revtrack-primary rounded-t-sm" style={{ height: '40%' }}></div>
                      <div className="w-4 bg-revtrack-primary rounded-t-sm" style={{ height: '60%' }}></div>
                      <div className="w-4 bg-revtrack-primary rounded-t-sm" style={{ height: '80%' }}></div>
                      <div className="w-4 bg-revtrack-primary rounded-t-sm" style={{ height: '50%' }}></div>
                      <div className="w-4 bg-revtrack-primary rounded-t-sm" style={{ height: '90%' }}></div>
                      <div className="w-4 bg-revtrack-primary rounded-t-sm" style={{ height: '70%' }}></div>
                    </div>
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white rounded-lg p-3 shadow-card">
                        <div className="text-xs text-revtrack-text-light">Inventory</div>
                        <div className="text-lg font-semibold text-revtrack-text-primary">1,234</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 shadow-card">
                        <div className="text-xs text-revtrack-text-light">Vendors</div>
                        <div className="text-lg font-semibold text-revtrack-text-primary">56</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-revtrack-primary/30 rounded-full opacity-60"></div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-revtrack-accent/30 rounded-full opacity-60"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
