'use client';

import React from 'react';
import { SocietyOrder, OrderStatus } from '@/types';
import { formatINR } from '@/lib/pricing';
import {
  Package,
  Clock,
  Truck,
  Building2,
  QrCode,
} from 'lucide-react';

interface OrderCardProps {
  order: SocietyOrder;
}

const STATUS_CONFIG: {
  [key in OrderStatus]: {
    label: string;
    description: string;
    badgeClass: string;
    stepIndex: number;
  };
} = {
  collecting: {
    label: 'Collecting Orders',
    description: 'Society members are currently adding items to this batch.',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
    stepIndex: 1,
  },
  threshold_reached: {
    label: 'Threshold Reached',
    description: 'Minimum units reached! Wholesale discount price confirmed.',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold',
    stepIndex: 2,
  },
  confirmed: {
    label: 'Order Confirmed',
    description: 'Batch confirmed with distributor for packaging.',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    stepIndex: 3,
  },
  preparing: {
    label: 'Preparing Order',
    description: 'Direct mill/wholesaler packaging the society batch.',
    badgeClass: 'bg-blue-100 text-blue-900 border-blue-300',
    stepIndex: 4,
  },
  out_for_delivery: {
    label: 'Out for Delivery',
    description: 'Batch truck en route to society clubhouse.',
    badgeClass: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    stepIndex: 5,
  },
  delivered: {
    label: 'Delivered',
    description: 'Delivered to Society Hub / Resident doorstep.',
    badgeClass: 'bg-stone-100 text-stone-800 border-stone-300 font-semibold',
    stepIndex: 6,
  },
};

const PIPELINE_STEPS = [
  'Collecting',
  'Threshold Reached',
  'Wholesaler Confirmed',
  'Packed',
  'Out for Delivery',
  'Delivered',
];

export function OrderCard({ order }: OrderCardProps) {
  const currentStatus = STATUS_CONFIG[order.status] || STATUS_CONFIG.collecting;

  return (
    <div className="bg-white rounded-3xl border border-stone-200/90 shadow-2xs overflow-hidden transition-all hover:border-stone-300">
      {/* Top Header */}
      <div className="p-4 sm:p-5 border-b border-stone-100 bg-[#FAF9F5] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-black">
            <Package className="w-5 h-5 text-emerald-800" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-stone-900">
                Order #{order.id}
              </h3>
              <span className="text-[11px] text-stone-500 font-medium">
                • {order.orderDate}
              </span>
            </div>
            <p className="text-xs text-stone-500 font-medium mt-0.5">
              Batch: {order.campaignBatchId} • {order.societyName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`text-xs px-3 py-1 rounded-full border font-semibold ${currentStatus.badgeClass}`}
          >
            {currentStatus.label}
          </span>
        </div>
      </div>

      {/* Visual Status Stepper */}
      <div className="p-4 sm:p-5 border-b border-stone-100 bg-stone-50/50">
        <p className="text-xs font-semibold text-stone-700 mb-3 flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-emerald-700" />
          <span>Batch Progression: {currentStatus.description}</span>
        </p>

        {/* Responsive Stepper */}
        <div className="grid grid-cols-6 gap-1 text-center">
          {PIPELINE_STEPS.map((step, idx) => {
            const stepNum = idx + 1;
            const isCompleted = stepNum <= currentStatus.stepIndex;
            const isCurrent = stepNum === currentStatus.stepIndex;

            return (
              <div key={step} className="flex flex-col items-center">
                <div
                  className={`w-full h-1.5 rounded-full transition-all ${
                    isCompleted ? 'bg-emerald-600' : 'bg-stone-200'
                  }`}
                />
                <span
                  className={`text-[9px] sm:text-[10px] mt-1.5 leading-tight truncate px-0.5 ${
                    isCurrent
                      ? 'font-bold text-emerald-900'
                      : isCompleted
                      ? 'font-medium text-stone-700'
                      : 'text-stone-400'
                  }`}
                >
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Items Breakdown */}
      <div className="p-4 sm:p-5 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Order Items ({order.items.reduce((s, i) => s + i.quantity, 0)} units)
        </h4>

        <div className="divide-y divide-stone-100">
          {order.items.map((item, idx) => (
            <div
              key={idx}
              className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between text-xs"
            >
              <div>
                <p className="font-bold text-stone-900">
                  {item.quantity}x {item.productName}
                </p>
                <p className="text-[11px] text-stone-500">
                  Pack Size: {item.packSize} • Unit Price: {formatINR(item.unitPrice)} (MRP {formatINR(item.mrp)})
                </p>
              </div>

              <div className="text-right">
                <p className="font-bold text-stone-900">
                  {formatINR(item.unitPrice * item.quantity)}
                </p>
                <p className="text-[10px] text-emerald-700 font-semibold">
                  Saved {formatINR(item.itemSavings)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Delivery & Pickup OTP Row */}
      <div className="p-4 sm:p-5 bg-[#FAF9F5] border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-stone-700 font-medium">
            {order.deliveryMethod === 'society_hub' ? (
              <Building2 className="w-4 h-4 text-emerald-700" />
            ) : (
              <Truck className="w-4 h-4 text-emerald-700" />
            )}
            <span>
              {order.deliveryMethod === 'society_hub'
                ? 'Society Hub Collection (Tower B Clubhouse)'
                : `Doorstep: ${order.deliveryAddress.tower}, ${order.deliveryAddress.flatNumber}`}
            </span>
          </div>
          <p className="text-stone-500 text-[11px]">
            Slot: {order.estimatedDeliveryTime}
          </p>
        </div>

        {order.pickupOtp && (
          <div className="flex items-center gap-2 bg-white border border-stone-200 px-3 py-1.5 rounded-xl shadow-2xs">
            <QrCode className="w-4 h-4 text-emerald-800" />
            <div>
              <p className="text-[10px] text-stone-400 font-medium">Pickup OTP</p>
              <p className="font-black text-emerald-900 text-sm tracking-wider">
                {order.pickupOtp}
              </p>
            </div>
          </div>
        )}

        <div className="text-right">
          <div className="text-stone-500 text-[11px]">Total Paid/Payable:</div>
          <div className="text-base font-black text-[#0F3D2E]">
            {formatINR(order.totalPayable)}
          </div>
          <div className="text-[10px] text-emerald-700 font-bold">
            Total Saved: {formatINR(order.groupSavings)}
          </div>
        </div>
      </div>
    </div>
  );
}

