'use client';

export default function DashboardPage() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 50%, #e0e7ff 100%)',
      padding: '32px 16px'
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Hero Section */}
        <div style={{
          position: 'relative',
          marginBottom: '48px',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #4f46e5 100%)',
          padding: '48px 32px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '16px',
            right: '32px',
            width: '96px',
            height: '96px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '50%',
            filter: 'blur(24px)'
          }}></div>
          <div style={{
            position: 'absolute',
            bottom: '16px',
            left: '32px',
            width: '128px',
            height: '128px',
            background: 'rgba(168, 85, 247, 0.3)',
            borderRadius: '50%',
            filter: 'blur(16px)'
          }}></div>
          
          <div style={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
            <h1 style={{
              fontSize: '48px',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '16px',
              margin: '0 0 16px 0'
            }}>
              Welcome Back! 👋
            </h1>
            <p style={{
              fontSize: '20px',
              color: '#bfdbfe',
              marginBottom: '32px',
              maxWidth: '768px',
              margin: '0 auto 32px auto'
            }}>
              Here's your complete overview of vendor management operations and insights
            </p>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <button style={{
                padding: '16px 32px',
                background: 'white',
                color: '#2563eb',
                fontWeight: '600',
                borderRadius: '16px',
                border: 'none',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}>
                📊 Generate Report
              </button>
              <button style={{
                padding: '16px 32px',
                background: '#3b82f6',
                color: 'white',
                fontWeight: '600',
                borderRadius: '16px',
                border: 'none',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}>
                🔍 View Analytics
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Stats */}
        <div style={{ marginBottom: '48px' }}>
          <h2 style={{
            fontSize: '30px',
            fontWeight: 'bold',
            color: '#1f2937',
            marginBottom: '32px',
            textAlign: 'center'
          }}>
            📈 Key Performance Metrics
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px'
          }}>
            {/* Total Vendors */}
            <div style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #dbeafe 100%)',
              borderRadius: '16px',
              border: '1px solid #bfdbfe',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              padding: '24px',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '30px',
                fontWeight: 'bold',
                color: '#2563eb',
                marginBottom: '8px'
              }}>45</div>
              <div style={{
                fontSize: '14px',
                color: '#1e40af',
                fontWeight: '500'
              }}>Total Vendors</div>
            </div>
            
            {/* Active Vendors */}
            <div style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #dcfce7 100%)',
              borderRadius: '16px',
              border: '1px solid #bbf7d0',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              padding: '24px',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '30px',
                fontWeight: 'bold',
                color: '#16a34a',
                marginBottom: '8px'
              }}>38</div>
              <div style={{
                fontSize: '14px',
                color: '#166534',
                fontWeight: '500'
              }}>Active Vendors</div>
            </div>
            
            {/* Total Items */}
            <div style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #f3e8ff 100%)',
              borderRadius: '16px',
              border: '1px solid #e9d5ff',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              padding: '24px',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '30px',
                fontWeight: 'bold',
                color: '#9333ea',
                marginBottom: '8px'
              }}>1,200</div>
              <div style={{
                fontSize: '14px',
                color: '#7c3aed',
                fontWeight: '500'
              }}>Total Items</div>
            </div>
            
            {/* Total Spend */}
            <div style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #fed7aa 100%)',
              borderRadius: '16px',
              border: '1px solid #fdba74',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              padding: '24px',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '30px',
                fontWeight: 'bold',
                color: '#ea580c',
                marginBottom: '8px'
              }}>$1.25M</div>
              <div style={{
                fontSize: '14px',
                color: '#c2410c',
                fontWeight: '500'
              }}>Total Spend</div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
          gap: '32px',
          marginBottom: '48px'
        }}>
          {/* Vendor Performance */}
          <div style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #dbeafe 100%)',
            borderRadius: '24px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            border: '1px solid #bfdbfe',
            overflow: 'hidden'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              padding: '16px 24px'
            }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                📊 Vendor Performance
                <span style={{
                  color: '#bfdbfe',
                  fontSize: '14px',
                  fontWeight: 'normal'
                }}>Real-time insights</span>
              </h3>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  border: '1px solid #dbeafe',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1f2937' }}>ABC Corp</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>45 orders</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>92%</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Score</div>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  border: '1px solid #dbeafe',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1f2937' }}>XYZ Ltd</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>38 orders</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>88%</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Score</div>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  border: '1px solid #dbeafe',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1f2937' }}>DEF Inc</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>32 orders</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>85%</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Score</div>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  border: '1px solid #dbeafe',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1f2937' }}>GHI Co</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>41 orders</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>91%</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Score</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inventory Overview */}
          <div style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #dcfce7 100%)',
            borderRadius: '24px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            border: '1px solid #bbf7d0',
            overflow: 'hidden'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #16a34a 0%, #059669 100%)',
              padding: '16px 24px'
            }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                📦 Inventory Overview
                <span style={{
                  color: '#bbf7d0',
                  fontSize: '14px',
                  fontWeight: 'normal'
                }}>Stock management</span>
              </h3>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  border: '1px solid #bbf7d0',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1f2937' }}>Fresh Tomatoes</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>SKU: PROD-001</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#16a34a' }}>500</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>in stock</div>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  border: '1px solid #bbf7d0',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1f2937' }}>Ground Beef</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>SKU: PROD-002</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#16a34a' }}>200</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>in stock</div>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  border: '1px solid #bbf7d0',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1f2937' }}>Mozzarella Cheese</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>SKU: PROD-003</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#16a34a' }}>150</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>in stock</div>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  border: '1px solid #bbf7d0',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1f2937' }}>Olive Oil</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>SKU: PROD-004</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#16a34a' }}>100</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>in stock</div>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  background: 'white',
                  borderRadius: '12px',
                  border: '1px solid #bbf7d0',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1f2937' }}>All-Purpose Flour</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>SKU: PROD-005</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#16a34a' }}>300</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>in stock</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Forecast Summary */}
        <div style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #fed7aa 100%)',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: '1px solid #fdba74',
          overflow: 'hidden',
          marginBottom: '48px'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #ea580c 0%, #dc2626 100%)',
            padding: '16px 24px'
          }}>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              🔮 AI Forecasts
              <span style={{
                color: '#fed7aa',
                fontSize: '14px',
                fontWeight: 'normal'
              }}>Machine learning insights</span>
            </h3>
          </div>
          <div style={{ padding: '24px' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px'
            }}>
              <div style={{
                textAlign: 'center',
                padding: '16px',
                background: 'white',
                borderRadius: '12px',
                border: '1px solid #fdba74'
              }}>
                <div style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#ea580c'
                }}>5</div>
                <div style={{
                  fontSize: '14px',
                  color: '#c2410c'
                }}>Total Forecasts</div>
              </div>
              <div style={{
                textAlign: 'center',
                padding: '16px',
                background: 'white',
                borderRadius: '12px',
                border: '1px solid #fdba74'
              }}>
                <div style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#ea580c'
                }}>3</div>
                <div style={{
                  fontSize: '14px',
                  color: '#c2410c'
                }}>High Confidence</div>
              </div>
              <div style={{
                textAlign: 'center',
                padding: '16px',
                background: 'white',
                borderRadius: '12px',
                border: '1px solid #fdba74'
              }}>
                <div style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#ea580c'
                }}>3</div>
                <div style={{
                  fontSize: '14px',
                  color: '#c2410c'
                }}>Demand Forecasts</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%)',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: '1px solid #c7d2fe',
          overflow: 'hidden'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
            padding: '16px 24px'
          }}>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              ⏰ Recent Activity
              <span style={{
                color: '#c7d2fe',
                fontSize: '14px',
                fontWeight: 'normal'
              }}>Live updates</span>
            </h3>
          </div>
          <div style={{ padding: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '16px',
                padding: '16px',
                background: 'white',
                borderRadius: '12px',
                border: '1px solid #c7d2fe',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: '600'
                }}>
                  J
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', color: '#1f2937' }}>John Doe</div>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>New PO #PO-2024-001 created for Vendor ABC Corp</div>
                  <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>Just now</div>
                </div>
                <div style={{
                  padding: '4px 8px',
                  borderRadius: '9999px',
                  fontSize: '12px',
                  fontWeight: '500',
                  background: '#dcfce7',
                  color: '#166534'
                }}>
                  success
                </div>
              </div>
              
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '16px',
                padding: '16px',
                background: 'white',
                borderRadius: '12px',
                border: '1px solid #c7d2fe',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: '600'
                }}>
                  J
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', color: '#1f2937' }}>Jane Smith</div>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>Item SKU-1234 stock level below reorder point</div>
                  <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>1 hour ago</div>
                </div>
                <div style={{
                  padding: '4px 8px',
                  borderRadius: '9999px',
                  fontSize: '12px',
                  fontWeight: '500',
                  background: '#fef3c7',
                  color: '#92400e'
                }}>
                  warning
                </div>
              </div>
              
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '16px',
                padding: '16px',
                background: 'white',
                borderRadius: '12px',
                border: '1px solid #c7d2fe',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: '600'
                }}>
                  A
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', color: '#1f2937' }}>Admin User</div>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>Vendor XYZ Ltd performance review completed</div>
                  <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>2 hours ago</div>
                </div>
                <div style={{
                  padding: '4px 8px',
                  borderRadius: '9999px',
                  fontSize: '12px',
                  fontWeight: '500',
                  background: '#dbeafe',
                  color: '#1e40af'
                }}>
                  info
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
