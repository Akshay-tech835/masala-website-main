import React, { useState } from 'react';
import { Package, Truck, CheckCircle, Clock, Leaf, MapPin, Phone, Calendar } from 'lucide-react';

const Tracker = () => {
  const [orderStatus, setOrderStatus] = useState('processing');
  
  const orderData = {
    orderNumber: "ORG-2025-5678",
    orderDate: "Aug 25, 2025",
    estimatedDelivery: "Aug 29, 2025",
    total: "₹47.85",
    items: [
      { name: "Organic Spinach Bundle", qty: 2, price: "₹8.50" },
      { name: "Fresh Heirloom Tomatoes", qty: 1, price: "₹12.99" },
      { name: "Organic Avocados", qty: 4, price: "₹15.96" },
      { name: "Free-Range Eggs (Dozen)", qty: 1, price: "₹6.49" }
    ],
    delivery: {
      address: "123 Green Valley Street, Organic Hills, CA 90210",
      instructions: "Please leave at front door if no answer",
      driver: "Mike Johnson",
      phone: "(555) 123-4567"
    }
  };

  const stages = [
    {
      id: 'ordered',
      title: 'Order Placed',
      description: 'Your fresh organic order has been received',
      icon: CheckCircle,
      time: '2:30 PM',
      completed: true
    },
    {
      id: 'processing',
      title: 'Preparing Your Order',
      description: 'Our team is carefully selecting your fresh produce',
      icon: Package,
      time: '4:15 PM',
      completed: orderStatus === 'processing' || orderStatus === 'shipped' || orderStatus === 'delivered',
      active: orderStatus === 'processing'
    },
    {
      id: 'shipped',
      title: 'Out for Delivery',
      description: 'Your organic goodies are on their way!',
      icon: Truck,
      time: 'Expected: 10:00 AM',
      completed: orderStatus === 'shipped' || orderStatus === 'delivered',
      active: orderStatus === 'shipped'
    },
    {
      id: 'delivered',
      title: 'Delivered',
      description: 'Enjoy your fresh organic produce!',
      icon: CheckCircle,
      time: 'Pending',
      completed: orderStatus === 'delivered',
      active: orderStatus === 'delivered'
    }
  ];

  const StatusButton = ({ status, label, active }) => (
    <button
      onClick={() => setOrderStatus(status)}
      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
       active 
  ? 'bg-gradient-to-r from-[#C58F45] to-[#9F581C] text-white shadow-lg' 
  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'

      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9F3E4] to-[#F5E3BE] pt-24">

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 mt-20">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
             <div className="bg-gradient-to-r from-[#9F581C] to-[#DDCCA1] p-3 rounded-full shadow-md">

                <Leaf className="w-6 h-6 text-white" />
              </div>
            <div>
  <h1 className="text-2xl font-bold bg-gradient-to-r from-[#C58F45] to-[#9F581C] bg-clip-text text-transparent">
    Order Tracker
  </h1>
  <p className="text-[#7A4A0B]">Fresh & Organic Delivery</p>
</div>

            </div>
            <div className="text-right">
             <p className="text-sm text-[#9F581C] font-medium">Order #{orderData.orderNumber}</p>
<p className="text-lg font-bold text-[#9F581C]">{orderData.total}</p>

            </div>
          </div>
        </div>

        {/* Demo Controls */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
          {/* <p className="text-sm text-gray-600 mb-3">Demo: Try different order statuses</p> */}
          <div className="flex gap-2 flex-wrap">
            <StatusButton status="processing" label="Processing" active={orderStatus === 'processing'} />
            <StatusButton status="shipped" label="Shipped" active={orderStatus === 'shipped'} />
            <StatusButton status="delivered" label="Delivered" active={orderStatus === 'delivered'} />
          </div>
        </div>

       <div className="grid lg:grid-cols-3 gap-6">
  {/* Progress Timeline */}
  <div className="lg:col-span-2">
    <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-[#E6D7B3]">
      <h2 className="text-xl font-bold text-[#4B2E05] mb-6">Delivery Progress</h2>

      <div className="space-y-6">
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          return (
            <div key={stage.id} className="relative flex items-start gap-4">
              {/* Timeline line */}
              {index < stages.length - 1 && (
                <div
                  className={`absolute left-6 top-12 w-0.5 h-16 ${
                    stage.completed ? 'bg-[#9F581C]' : 'bg-[#E6D7B3]'
                  }`}
                />
              )}

              {/* Icon */}
              <div
                className={`relative z-10 p-3 rounded-full border-4 transition-all duration-500 ${
                  stage.completed
                    ? 'bg-[#9F581C] border-[#9F581C] text-white shadow-lg'
                    : stage.active
                    ? 'bg-white border-[#9F581C] text-[#9F581C] animate-pulse'
                    : 'bg-[#F9F3E4] border-[#E6D7B3] text-[#B09164]'
                }`}
              >
                <Icon className="w-6 h-6" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3
                    className={`font-semibold ${
                      stage.completed || stage.active
                        ? 'text-[#4B2E05]'
                        : 'text-[#B09164]'
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <span
                    className={`text-sm ${
                      stage.completed || stage.active
                        ? 'text-[#9F581C]'
                        : 'text-[#B09164]'
                    }`}
                  >
                    {stage.time}
                  </span>
                </div>
                <p
                  className={`mt-1 text-sm ${
                    stage.completed || stage.active
                      ? 'text-[#6B4F1D]'
                      : 'text-[#B09164]'
                  }`}
                >
                  {stage.description}
                </p>

                {stage.active && (
                  <div className="mt-3 bg-[#F9F3E4] border border-[#E6D7B3] rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#9F581C]" />
                      <span className="text-sm font-medium text-[#9F581C]">
                        Currently in progress...
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>

  {/* Order Details Sidebar */}
  <div className="space-y-6">
    {/* Delivery Info */}
    <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-[#E6D7B3]">
      <h3 className="text-lg font-bold text-[#4B2E05] mb-4">Delivery Details</h3>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#9F581C] mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-[#4B2E05]">Delivery Address</p>
            <p className="text-sm text-[#9F581C]">{orderData.delivery.address}</p>
            {orderData.delivery.instructions && (
              <p className="text-xs text-[#B09164] mt-1 italic">
                "{orderData.delivery.instructions}"
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-[#9F581C]" />
          <div>
            <p className="font-medium text-[#4B2E05]">Expected Delivery</p>
            <p className="text-sm text-[#9F581C]">
              {orderData.estimatedDelivery}
            </p>
          </div>
        </div>

        {orderStatus === 'shipped' && (
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-[#9F581C]" />
            <div>
              <p className="font-medium text-[#4B2E05]">
                Driver: {orderData.delivery.driver}
              </p>
              <p className="text-sm text-[#9F581C]">{orderData.delivery.phone}</p>
            </div>
          </div>
        )}
      </div>
    </div>

    {/* Order Items */}
    <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-[#E6D7B3]">
      <h3 className="text-lg font-bold text-[#4B2E05] mb-4">Your Order</h3>

      <div className="space-y-3">
        {orderData.items.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-start p-3 bg-[#F9F3E4] rounded-lg border border-[#E6D7B3]"
          >
            <div className="flex-1">
              <p className="font-medium text-[#4B2E05] text-sm">{item.name}</p>
              <p className="text-xs text-[#9F581C]">Qty: {item.qty}</p>
            </div>
            <p className="text-sm font-semibold text-[#9F581C]">{item.price}</p>
          </div>
        ))}

        <div className="border-t pt-3 mt-4 border-[#E6D7B3]">
          <div className="flex justify-between items-center">
            <span className="font-bold text-[#4B2E05]">Total</span>
            <span className="font-bold text-lg text-[#9F581C]">
              {orderData.total}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

      </div>
    </div>
  );
};

export default Tracker;