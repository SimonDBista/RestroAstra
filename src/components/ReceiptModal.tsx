'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Printer,
  CheckCircle2,
  Percent,
  Tag,
  RefreshCw,
  AlertCircle,
  ChefHat,
  Receipt,
  Building2,
  Phone,
  FileText,
  Sliders,
} from 'lucide-react';
import { OrderData, OrderItem } from '@/lib/types';
import { formatNPR, formatDate } from '@/lib/utils';

function getThermalCss(isLargePrint: boolean, forPrintDoc: boolean): string {
  const s = isLargePrint ? 1.14 : 1;
  const px = (n: number) => `${(n * s).toFixed(1)}px`;
  const scope = forPrintDoc ? '' : '#printable-receipt ';

  return `
    ${forPrintDoc ? `
      *, *::before, *::after {
        box-sizing: border-box !important;
        color: #000000 !important;
        text-shadow: none !important;
        box-shadow: none !important;
        filter: none !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
        -webkit-font-smoothing: none !important;
        text-rendering: optimizeSpeed !important;
      }
      html, body {
        width: 100%;
        max-width: 70mm;
        margin: 0 auto !important;
        padding: 0 !important;
        background: #ffffff !important;
        color: #000000 !important;
        font-family: Arial, Helvetica, 'Liberation Sans', 'Segoe UI', sans-serif !important;
        font-variant-numeric: tabular-nums !important;
        font-weight: 600 !important;
        font-size: ${px(12.5)} !important;
        line-height: 1.3 !important;
      }
      .thermal-sheet {
        width: 100%;
        max-width: 68mm;
        margin: 0 auto;
        padding: 2mm 1mm 14mm 1mm;
        background: #ffffff !important;
        color: #000000 !important;
      }
      .print-hide { display: none !important; }
    ` : `
      #printable-receipt {
        font-family: Arial, Helvetica, 'Liberation Sans', 'Segoe UI', sans-serif;
        font-variant-numeric: tabular-nums;
        color: #000000;
        background: #ffffff;
        font-weight: 600;
        font-size: ${px(12.5)};
        line-height: 1.3;
      }
    `}

    ${scope}.r-center { text-align: center; }
    ${scope}.r-right { text-align: right; }
    ${scope}.r-left { text-align: left; }

    ${scope}.r-header {
      text-align: center;
      padding-bottom: 6px;
    }
    ${scope}.r-store-title {
      font-size: ${px(18.5)};
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      line-height: 1.2;
      margin: 0;
      color: #000000;
    }
    ${scope}.r-store-sub {
      font-size: ${px(12)};
      font-weight: 700;
      line-height: 1.3;
      margin: 2px 0 0 0;
      color: #000000;
    }
    ${scope}.r-store-pan {
      font-size: ${px(12)};
      font-weight: 800;
      letter-spacing: 0.03em;
      margin: 3px 0 0 0;
      color: #000000;
    }
    ${scope}.r-badge {
      display: inline-block;
      margin-top: 6px;
      padding: 3px 10px;
      border: 2px solid #000000;
      font-size: ${px(12)};
      font-weight: 900;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #000000;
      background: #ffffff;
    }

    ${scope}.r-rule-dashed {
      border: none;
      border-top: 1.5px dashed #000000;
      margin: 7px 0;
      height: 0;
    }
    ${scope}.r-rule-solid {
      border: none;
      border-top: 2px solid #000000;
      margin: 7px 0;
      height: 0;
    }

    ${scope}.r-meta {
      font-size: ${px(12)};
      font-weight: 700;
      color: #000000;
    }
    ${scope}.r-meta-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 6px;
      font-size: ${px(13.5)};
      font-weight: 900;
      margin-bottom: 4px;
      color: #000000;
    }
    ${scope}.r-meta-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 6px;
      margin-top: 2px;
      word-break: break-word;
      color: #000000;
    }

    ${scope}.r-items-table {
      width: 100%;
      border-collapse: collapse;
      margin: 2px 0;
      color: #000000;
    }
    ${scope}.r-items-table thead th {
      font-size: ${px(11.5)};
      font-weight: 900;
      text-transform: uppercase;
      border-bottom: 2px solid #000000;
      padding: 4px 2px;
      color: #000000;
    }
    ${scope}.r-items-table tbody td {
      font-size: ${px(12.5)};
      font-weight: 700;
      padding: 5px 2px;
      vertical-align: top;
      border-bottom: 1px dashed #000000;
      line-height: 1.25;
      color: #000000;
    }
    ${scope}.r-items-table tbody tr:last-child td {
      border-bottom: none;
    }
    ${scope}.col-qty {
      width: 13%;
      text-align: left;
      white-space: nowrap;
      font-weight: 800;
    }
    ${scope}.col-item {
      width: 47%;
      text-align: left;
      padding-left: 3px !important;
      padding-right: 4px !important;
      overflow-wrap: break-word;
      word-break: normal;
    }
    ${scope}.col-rate {
      width: 19%;
      text-align: right;
      white-space: nowrap;
      padding-left: 4px !important;
    }
    ${scope}.col-total {
      width: 21%;
      text-align: right;
      white-space: nowrap;
      padding-left: 4px !important;
      font-weight: 800;
    }
    ${scope}.r-item-note {
      display: block;
      font-size: ${px(11)};
      font-weight: 700;
      font-style: italic;
      margin-top: 2px;
      color: #000000;
    }

    ${scope}.r-note-box {
      margin: 7px 0;
      padding: 5px 6px;
      border: 1.5px dashed #000000;
      font-size: ${px(11.5)};
      font-weight: 700;
      color: #000000;
    }

    ${scope}.r-summary-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 6px;
      font-size: ${px(12.5)};
      font-weight: 700;
      margin-bottom: 4px;
      color: #000000;
    }
    ${scope}.r-net-box {
      border-top: 2.5px solid #000000;
      border-bottom: 2.5px solid #000000;
      padding: 6px 0;
      margin: 6px 0;
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 6px;
      font-weight: 900;
      color: #000000;
    }
    ${scope}.r-net-label {
      font-size: ${px(15)};
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    ${scope}.r-net-val {
      font-size: ${px(17)};
      white-space: nowrap;
    }
    ${scope}.r-payment-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 6px;
      font-size: ${px(12)};
      font-weight: 800;
      padding-top: 2px;
      color: #000000;
    }

    ${scope}.r-footer {
      text-align: center;
      padding-top: 8px;
      margin-top: 8px;
      border-top: 1.5px dashed #000000;
      color: #000000;
    }
    ${scope}.r-footer-main {
      font-size: ${px(12)};
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin: 0;
    }
    ${scope}.r-footer-sub {
      font-size: ${px(11.5)};
      font-weight: 700;
      margin: 2px 0 0 0;
    }

    ${scope}.r-kot-badge {
      display: inline-block;
      padding: 4px 10px;
      border: 2.5px solid #000000;
      font-size: ${px(12.5)};
      font-weight: 900;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: #000000;
    }
    ${scope}.r-kot-banner {
      border: 3px solid #000000;
      padding: 7px 4px;
      text-align: center;
      margin: 8px 0;
      background: #ffffff;
      color: #000000;
    }
    ${scope}.r-kot-banner-text {
      font-size: ${px(19)};
      font-weight: 900;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #000000;
    }
    ${scope}.r-kot-item {
      border-bottom: 1.5px dashed #000000;
      padding: 6px 0;
      color: #000000;
    }
    ${scope}.r-kot-item-row {
      display: flex;
      align-items: flex-start;
      gap: 6px;
      font-size: ${px(14.5)};
      font-weight: 900;
      line-height: 1.25;
      color: #000000;
    }
    ${scope}.r-kot-qty {
      flex-shrink: 0;
      white-space: nowrap;
      font-weight: 900;
    }
    ${scope}.r-kot-name {
      flex: 1 1 0%;
      text-transform: uppercase;
      word-break: break-word;
    }
    ${scope}.r-kot-prep {
      margin-top: 3px;
      padding-left: 14px;
      font-size: ${px(12)};
      font-weight: 800;
      font-style: italic;
      color: #000000;
    }
    ${scope}.r-kot-chef-box {
      margin: 8px 0;
      padding: 6px;
      border: 2px solid #000000;
      font-size: ${px(12.5)};
      font-weight: 800;
      background: #ffffff;
      color: #000000;
    }
    ${scope}.r-kot-footer {
      border-top: 2px solid #000000;
      margin-top: 10px;
      padding-top: 6px;
      text-align: center;
      font-size: ${px(12)};
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #000000;
    }
    ${scope}.r-cutter {
      padding-top: 18px;
      margin-top: 10px;
      text-align: center;
      border-top: 1.5px dashed #000000;
      font-size: ${px(11)};
      font-weight: 800;
      color: #000000;
    }
  `;
}

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: OrderData | null;
  hotelName?: string;
  hotelAddress?: string;
  hotelPhone?: string;
  hotelPan?: string;
  isTableBill?: boolean;
  onOrderUpdated?: (updatedOrder?: any) => void;
}

export default function ReceiptModal({
  isOpen,
  onClose,
  order,
  hotelName = 'Fine Dining Restaurant',
  hotelAddress = '',
  hotelPhone = '',
  hotelPan = '',
  isTableBill = false,
  onOrderUpdated,
}: ReceiptModalProps) {
  // Print Mode: 'bill' (Customer Bill / Tax Invoice) or 'kot' (Kitchen Order Ticket)
  const [printMode, setPrintMode] = useState<'bill' | 'kot'>('bill');

  // Discount States
  const [discountMode, setDiscountMode] = useState<'percent' | 'fixed'>('percent');
  const [discountInput, setDiscountInput] = useState<string>('0');
  const [discountReason, setDiscountReason] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [savedDiscount, setSavedDiscount] = useState<number>(0);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // PAN / VAT, Cashier, and Crisp Print Size Config
  const [customPan, setCustomPan] = useState<string>('');
  const [isConfigOpen, setIsConfigOpen] = useState<boolean>(false);
  const [activeStaffName, setActiveStaffName] = useState<string>('Counter Cashier');
  const [isLargePrint, setIsLargePrint] = useState<boolean>(false);

  // Load custom PAN, Active Staff, and Print Clarity preference from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedPan = localStorage.getItem('restroastra_hotel_pan') || hotelPan || '';
      setCustomPan(storedPan);

      const storedLargePrint = localStorage.getItem('restroastra_large_thermal_print');
      if (storedLargePrint === 'true') {
        setIsLargePrint(true);
      }

      try {
        const staffJson = localStorage.getItem('restroastra_active_staff');
        if (staffJson) {
          const parsed = JSON.parse(staffJson);
          if (parsed?.name) {
            setActiveStaffName(parsed.name);
          }
        }
      } catch {}
    }
  }, [hotelPan]);

  const handleToggleLargePrint = (large: boolean) => {
    setIsLargePrint(large);
    if (typeof window !== 'undefined') {
      localStorage.setItem('restroastra_large_thermal_print', String(large));
    }
  };

  // Set default mode when order or isTableBill changes
  useEffect(() => {
    if (order) {
      const isSettledOrDone =
        order.status === 'done' ||
        (order.status as string) === 'settled' ||
        (order.status as string) === 'completed';
      if (isTableBill || isSettledOrDone) {
        setPrintMode('bill');
      } else {
        setPrintMode('kot');
      }
    }
  }, [order, isTableBill]);

  // Parse items
  const items: OrderItem[] = useMemo(() => {
    if (!order) return [];
    try {
      return typeof order.items === 'string' ? JSON.parse(order.items) : order.items;
    } catch {
      return [];
    }
  }, [order]);

  // Compute raw subtotal from item lines
  const subtotal = useMemo(() => {
    if (!order) return 0;
    const raw = items.reduce(
      (sum, it) => sum + (Number(it.price) || 0) * (Number(it.quantity) || 1),
      0
    );
    if (raw > 0) return raw;
    return (order.totalAmount || 0) + (order.discountAmount || 0);
  }, [order, items]);

  // Total quantity of items for summary
  const totalItemCount = useMemo(() => {
    return items.reduce((sum, it) => sum + (Number(it.quantity) || 1), 0);
  }, [items]);

  // Initialize or reset discount state when order changes
  useEffect(() => {
    if (order) {
      const initialDiscount = order.discountAmount || 0;
      setSavedDiscount(initialDiscount);
      if (initialDiscount > 0 && subtotal > 0) {
        const pct = Math.round((initialDiscount / subtotal) * 100);
        if (Math.abs((subtotal * pct) / 100 - initialDiscount) < 1) {
          setDiscountMode('percent');
          setDiscountInput(String(pct));
        } else {
          setDiscountMode('fixed');
          setDiscountInput(String(initialDiscount));
        }
      } else {
        setDiscountMode('percent');
        setDiscountInput('0');
      }
      setDiscountReason('');
      setSaveMessage(null);
    }
  }, [order, subtotal]);

  // Compute calculated discount and final payable
  const { calculatedDiscount, discountPercent, finalTotal } = useMemo(() => {
    const rawVal = parseFloat(discountInput) || 0;
    let disc = 0;
    let pct = 0;

    if (discountMode === 'percent') {
      pct = Math.min(100, Math.max(0, rawVal));
      disc = Math.round((subtotal * pct) / 100);
    } else {
      disc = Math.min(subtotal, Math.max(0, rawVal));
      pct = subtotal > 0 ? Math.round((disc / subtotal) * 100) : 0;
    }

    const total = Math.max(0, Math.round(subtotal - disc));
    return { calculatedDiscount: disc, discountPercent: pct, finalTotal: total };
  }, [subtotal, discountMode, discountInput]);

  const hasUnsavedDiscountChanges = calculatedDiscount !== savedDiscount;

  // Apply & Save Discount to Order(s)
  const handleSaveDiscount = async (): Promise<boolean> => {
    if (!order) return false;
    setIsSaving(true);
    setSaveMessage(null);

    try {
      const res = await fetch('/api/hotel/orders/discount', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order.id,
          tableNumber: order.tableNumber,
          isTableBill: !!isTableBill,
          discountAmount: calculatedDiscount,
          discountPercent,
          reason: discountReason.trim(),
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSavedDiscount(calculatedDiscount);
        setSaveMessage('Discount saved successfully!');
        setTimeout(() => setSaveMessage(null), 3000);
        if (onOrderUpdated) {
          onOrderUpdated(data.order || data.orders);
        }
        return true;
      } else {
        setSaveMessage(data.error || 'Failed to save discount');
        return false;
      }
    } catch (err) {
      console.error(err);
      setSaveMessage('Error saving discount');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleSavePan = (val: string) => {
    setCustomPan(val);
    if (typeof window !== 'undefined') {
      localStorage.setItem('restroastra_hotel_pan', val.trim());
    }
  };

  // High-Contrast 203 DPI Thermal Print Handler (Isolated Iframe + Exact Dynamic Height)
  const handlePrint = async () => {
    if (printMode === 'bill' && hasUnsavedDiscountChanges) {
      const saved = await handleSaveDiscount();
      if (!saved) {
        if (!confirm('Could not save discount to database. Print anyway?')) {
          return;
        }
      }
    }

    const receiptEl = document.getElementById('printable-receipt');
    if (!receiptEl) {
      window.print();
      return;
    }

    // Clean up any stale print iframe
    const existingIframe = document.getElementById('thermal-print-iframe');
    if (existingIframe) {
      existingIframe.remove();
    }

    // Create an offscreen visible iframe sized to 72mm printable width (avoids 0px layout / shrink scaling)
    const iframe = document.createElement('iframe');
    iframe.id = 'thermal-print-iframe';
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.position = 'fixed';
    iframe.style.left = '-10000px';
    iframe.style.top = '0';
    iframe.style.width = '72mm';
    iframe.style.height = '900px';
    iframe.style.border = '0';
    iframe.style.visibility = 'visible';
    iframe.style.pointerEvents = 'none';
    document.body.appendChild(iframe);

    const frameDoc = iframe.contentWindow?.document || iframe.contentDocument;
    if (!frameDoc || !iframe.contentWindow) {
      window.print();
      return;
    }

    const receiptHtml = receiptEl.innerHTML;
    const printStyles = getThermalCss(isLargePrint, true);

    frameDoc.open();
    frameDoc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>${printMode === 'kot' ? 'KOT' : 'Bill'} - ${String(order?.tableNumber || 'Receipt').replace(/[<>&"]/g, '')}</title>
          <style id="thermal-page-size">
            @page {
              size: 80mm 297mm;
              margin: 0mm;
            }
          </style>
          <style>
            ${printStyles}
          </style>
        </head>
        <body>
          <div id="thermal-sheet" class="thermal-sheet">
            ${receiptHtml}
          </div>
        </body>
      </html>
    `);
    frameDoc.close();

    // Measure exact rendered receipt height so Chrome locks 1:1 native scale without shrinking or clipping
    const executePrint = () => {
      try {
        const sheetEl = frameDoc.getElementById('thermal-sheet');
        const measuredPx = sheetEl ? sheetEl.scrollHeight : frameDoc.body.scrollHeight;
        // Convert CSS px (96 DPI) to mm cleanly; enforce min 105mm height (>80mm) so driver never flips to Landscape
        const computedMm = Math.max(105, Math.ceil((measuredPx * 25.4) / 96) + 6);
        const pageStyleEl = frameDoc.getElementById('thermal-page-size');
        if (pageStyleEl) {
          pageStyleEl.textContent = `@page { size: 80mm ${computedMm}mm; margin: 0mm; }`;
        }

        const win = iframe.contentWindow;
        if (!win) {
          window.print();
          return;
        }

        win.onafterprint = () => {
          setTimeout(() => {
            iframe.remove();
          }, 400);
        };

        setTimeout(() => {
          win.focus();
          win.print();
        }, 60);
      } catch (err) {
        console.error('Iframe print failed:', err);
        window.print();
      }
    };

    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => {
        setTimeout(executePrint, 80);
      });
    } else {
      setTimeout(executePrint, 120);
    }
  };

  if (!isOpen || !order) return null;

  const displayTable = order.tableNumber.toLowerCase().includes('room')
    ? `ROOM #${order.tableNumber.replace(/^room\s*#?/i, '')}`
    : `TABLE #${order.tableNumber.replace(/^#/, '')}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      {/* Shared Scoped Preview CSS + Ctrl+P Fallback Print Styles */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            ${getThermalCss(isLargePrint, false)}
            @media print {
              @page {
                size: 80mm 297mm !important;
                margin: 0mm !important;
              }
              body * {
                visibility: hidden !important;
              }
              #printable-receipt,
              #printable-receipt * {
                visibility: visible !important;
              }
              #printable-receipt {
                position: fixed !important;
                left: 0 !important;
                top: 0 !important;
                width: 68mm !important;
                max-width: 68mm !important;
                margin: 0 !important;
                padding: 2mm 1mm 14mm 1mm !important;
                border: none !important;
                border-radius: 0 !important;
                box-shadow: none !important;
                background: #ffffff !important;
                color: #000000 !important;
                -webkit-font-smoothing: none !important;
                text-rendering: optimizeSpeed !important;
              }
              .no-print,
              .print-hide {
                display: none !important;
              }
            }
          `,
        }}
      />

      <div className="relative w-full max-w-xl bg-white text-stone-900 rounded-2xl shadow-2xl overflow-hidden border border-stone-200 my-auto">
        
        {/* ==================================================================== */}
        {/* MODAL CONTROL HEADER                                                 */}
        {/* ==================================================================== */}
        <div className="px-5 py-3.5 bg-stone-900 text-white flex items-center justify-between no-print">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Printer className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-serif font-bold text-xs tracking-wider uppercase text-white">
                  Thermal Receipt & KOT Hub
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  80mm Thermal
                </span>
              </div>
              <p className="text-[10px] text-stone-400">High-contrast 203 DPI crisp print • Auto-Cutter ready</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              disabled={isSaving}
              className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-xl transition flex items-center space-x-1.5 shadow-md active:scale-95"
              title="Print Receipt"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Slip</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ==================================================================== */}
        {/* MODE SELECTOR TABS & CONFIGURATION                                   */}
        {/* ==================================================================== */}
        <div className="bg-stone-50 border-b border-stone-200 px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs no-print">
          {/* Slip Mode Switcher: Bill vs KOT */}
          <div className="flex items-center bg-stone-200 p-0.5 rounded-xl text-xs font-semibold">
            <button
              type="button"
              onClick={() => setPrintMode('bill')}
              className={`px-3 py-1 rounded-lg transition flex items-center space-x-1.5 ${
                printMode === 'bill'
                  ? 'bg-white text-stone-900 font-bold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Receipt className="w-3.5 h-3.5 text-amber-600" />
              <span>Customer Bill (Receipt)</span>
            </button>
            <button
              type="button"
              onClick={() => setPrintMode('kot')}
              className={`px-3 py-1 rounded-lg transition flex items-center space-x-1.5 ${
                printMode === 'kot'
                  ? 'bg-amber-600 text-white font-bold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <ChefHat className="w-3.5 h-3.5" />
              <span>Kitchen Ticket (KOT)</span>
            </button>
          </div>

          {/* Quick Toggle for Hotel PAN / VAT & Info */}
          <button
            type="button"
            onClick={() => setIsConfigOpen(!isConfigOpen)}
            className="flex items-center space-x-1 text-stone-600 hover:text-amber-700 font-medium text-[11px]"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{isConfigOpen ? 'Hide Header Config' : 'Configure PAN / Cashier'}</span>
          </button>
        </div>

        {/* Header Config Panel */}
        {isConfigOpen && (
          <div className="p-3 bg-amber-50/60 border-b border-amber-200 text-xs space-y-2 no-print">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-bold text-stone-600 block mb-1">
                  Restaurant PAN / VAT No:
                </label>
                <input
                  type="text"
                  value={customPan}
                  onChange={(e) => handleSavePan(e.target.value)}
                  placeholder="e.g. 601234567"
                  className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1 text-xs text-stone-900 font-mono focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-stone-600 block mb-1">
                  Active Billed By (Cashier):
                </label>
                <input
                  type="text"
                  value={activeStaffName}
                  onChange={(e) => setActiveStaffName(e.target.value)}
                  placeholder="e.g. Sunita Rai"
                  className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1 text-xs text-stone-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-amber-200/70">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-bold text-stone-700">Print Font Size:</span>
                <div className="flex items-center bg-white border border-stone-300 rounded-lg p-0.5 text-[10px] font-semibold">
                  <button
                    type="button"
                    onClick={() => handleToggleLargePrint(false)}
                    className={`px-2 py-0.5 rounded transition ${
                      !isLargePrint ? 'bg-stone-900 text-white font-bold' : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Standard Bold
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleLargePrint(true)}
                    className={`px-2 py-0.5 rounded transition ${
                      isLargePrint ? 'bg-amber-600 text-white font-bold' : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Extra Large
                  </button>
                </div>
              </div>
              <p className="text-[10px] text-stone-500">
                * Saved in browser • High-contrast crisp thermal output
              </p>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* DISCOUNT CONTROL PANEL (Customer Bill Only)                          */}
        {/* ==================================================================== */}
        {printMode === 'bill' && (
          <div className="px-5 py-3.5 bg-stone-50/70 border-b border-stone-200 space-y-2.5 no-print">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-stone-700">
                <Tag className="w-3.5 h-3.5 text-amber-600" />
                <span>Bill Discount</span>
                {savedDiscount > 0 && (
                  <span className="ml-1.5 text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-300 px-2 py-0.5 rounded-md font-bold">
                    Active: -{formatNPR(savedDiscount)}
                  </span>
                )}
              </div>

              {/* Mode Switcher (% vs Rs) */}
              <div className="flex items-center bg-stone-200/80 p-0.5 rounded-lg border border-stone-300 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setDiscountMode('percent')}
                  className={`px-2.5 py-0.5 rounded-md transition ${
                    discountMode === 'percent'
                      ? 'bg-amber-600 text-white font-bold shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  % Percent
                </button>
                <button
                  type="button"
                  onClick={() => setDiscountMode('fixed')}
                  className={`px-2.5 py-0.5 rounded-md transition ${
                    discountMode === 'fixed'
                      ? 'bg-amber-600 text-white font-bold shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Rs Flat (NPR)
                </button>
              </div>
            </div>

            {/* Quick Preset Buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[0, 5, 10, 15, 20].map((pct) => {
                const isSelected = discountMode === 'percent' && parseFloat(discountInput) === pct;
                return (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => {
                      setDiscountMode('percent');
                      setDiscountInput(String(pct));
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                      isSelected
                        ? 'bg-amber-50 border-amber-400 text-amber-800 shadow-xs'
                        : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    {pct === 0 ? 'No Discount (0%)' : `${pct}% Off`}
                  </button>
                );
              })}
            </div>

            {/* Custom Discount Input + Reason + Save */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-0.5">
              <div className="sm:col-span-4 relative">
                <input
                  type="number"
                  min="0"
                  max={discountMode === 'percent' ? 100 : subtotal}
                  step="any"
                  value={discountInput}
                  onChange={(e) => setDiscountInput(e.target.value)}
                  placeholder={discountMode === 'percent' ? 'e.g. 10' : 'e.g. 150'}
                  className="w-full bg-white border border-stone-300 rounded-xl px-3 py-1.5 text-xs text-stone-900 font-mono focus:outline-none focus:border-amber-500 placeholder:text-stone-400"
                />
                <span className="absolute right-3 top-1.5 text-xs font-bold text-stone-400 pointer-events-none">
                  {discountMode === 'percent' ? '%' : 'NPR'}
                </span>
              </div>

              <div className="sm:col-span-5">
                <input
                  type="text"
                  value={discountReason}
                  onChange={(e) => setDiscountReason(e.target.value)}
                  placeholder="Reason (e.g. Regular, Promo)"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3 py-1.5 text-xs text-stone-900 focus:outline-none focus:border-amber-500 placeholder:text-stone-400"
                />
              </div>

              <div className="sm:col-span-3 flex items-center">
                <button
                  type="button"
                  onClick={() => handleSaveDiscount()}
                  disabled={isSaving}
                  className={`w-full py-1.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition ${
                    hasUnsavedDiscountChanges
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20 active:scale-95'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {isSaving ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  )}
                  <span>{hasUnsavedDiscountChanges ? 'Save' : 'Saved'}</span>
                </button>
              </div>
            </div>

            {saveMessage && (
              <div className="text-[11px] font-medium text-emerald-700 flex items-center space-x-1.5 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>{saveMessage}</span>
              </div>
            )}
          </div>
        )}

        {/* ==================================================================== */}
        {/* THERMAL RECEIPT DISPLAY CONTAINER (Screen Preview & Print Source)    */}
        {/* ==================================================================== */}
        <div className="bg-stone-200/70 p-3 sm:p-5 max-h-[65vh] overflow-y-auto flex justify-center">
          
          <div
            id="printable-receipt"
            className="w-full max-w-[330px] bg-white text-black p-4 rounded-lg shadow-md border border-stone-300"
          >

            {/* ================================================================ */}
            {/* VIEW A: CUSTOMER BILL / TAX INVOICE                              */}
            {/* ================================================================ */}
            {printMode === 'bill' && (
              <div>
                {/* Restaurant Brand Header */}
                <div className="r-header">
                  <h1 className="r-store-title">{hotelName}</h1>
                  {hotelAddress && <p className="r-store-sub">{hotelAddress}</p>}
                  {hotelPhone && <p className="r-store-sub">Tel: {hotelPhone}</p>}
                  {customPan && <p className="r-store-pan">PAN / VAT NO: {customPan}</p>}
                  <div className="r-badge">
                    {isTableBill ? 'FINAL TABLE INVOICE' : 'TAX INVOICE / RECEIPT'}
                  </div>
                </div>

                <hr className="r-rule-dashed" />

                {/* Receipt Metadata */}
                <div className="r-meta">
                  <div className="r-meta-top">
                    <span>{displayTable}</span>
                    <span>#{order.id.slice(-6).toUpperCase()}</span>
                  </div>
                  <div className="r-meta-row">
                    <span>Date: {formatDate(order.createdAt)}</span>
                  </div>
                  <div className="r-meta-row">
                    <span>Billed By: {activeStaffName}</span>
                  </div>
                  {order.customerName && (
                    <div className="r-meta-row">
                      <span>Guest: {order.customerName}</span>
                    </div>
                  )}
                  {order.customerPhone && (
                    <div className="r-meta-row">
                      <span>Phone: {order.customerPhone}</span>
                    </div>
                  )}
                </div>

                <hr className="r-rule-dashed" />

                {/* Line Items Table (Crisp 4-column Thermal Grid) */}
                <table className="r-items-table">
                  <thead>
                    <tr>
                      <th className="col-qty">QTY</th>
                      <th className="col-item">ITEM</th>
                      <th className="col-rate">RATE</th>
                      <th className="col-total">TOTAL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item, idx) => {
                      const lineTotal = Number(item.price) * Number(item.quantity);
                      return (
                        <tr key={idx}>
                          <td className="col-qty">{item.quantity}x</td>
                          <td className="col-item">
                            <span>{item.name}</span>
                            {item.notes && (
                              <span className="r-item-note">* {item.notes}</span>
                            )}
                          </td>
                          <td className="col-rate">{item.price}</td>
                          <td className="col-total">{lineTotal}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {/* Special Instructions (if any) */}
                {order.notes && (
                  <div className="r-note-box">
                    <span>NOTE: </span>
                    {order.notes}
                  </div>
                )}

                <hr className="r-rule-dashed" />

                {/* Financial Summary */}
                <div>
                  <div className="r-summary-row">
                    <span>Total Items ({totalItemCount}):</span>
                    <span>{formatNPR(subtotal)}</span>
                  </div>

                  {calculatedDiscount > 0 && (
                    <div className="r-summary-row">
                      <span>Discount ({discountPercent}%{discountReason ? ` - ${discountReason}` : ''}):</span>
                      <span>-{formatNPR(calculatedDiscount)}</span>
                    </div>
                  )}

                  {/* Grand Net Total */}
                  <div className="r-net-box">
                    <span className="r-net-label">NET PAYABLE:</span>
                    <span className="r-net-val">{formatNPR(finalTotal)}</span>
                  </div>

                  {/* Payment Details */}
                  <div className="r-payment-row">
                    <span>PAYMENT:</span>
                    <span>
                      {order.status === 'done' ||
                      (order.status as string) === 'settled' ||
                      (order.status as string) === 'completed'
                        ? String(order.paymentMethod || '').toLowerCase().includes('online')
                          ? 'PAID VIA ONLINE (QR)'
                          : 'PAID VIA CASH'
                        : 'PENDING SETTLEMENT'}
                    </span>
                  </div>
                </div>

                {/* Bill Footer */}
                <div className="r-footer">
                  <p className="r-footer-main">Thank You For Dining With Us!</p>
                  <p className="r-footer-sub">Please Visit Again</p>
                  <p className="r-footer-sub">RestroAstra Digital POS</p>
                </div>
              </div>
            )}

            {/* ================================================================ */}
            {/* VIEW B: KITCHEN ORDER TICKET (KOT)                               */}
            {/* ================================================================ */}
            {printMode === 'kot' && (
              <div>
                {/* KOT Header */}
                <div className="r-header">
                  <div className="r-kot-badge">*** KITCHEN ORDER TICKET ***</div>
                  <p className="r-store-sub">{hotelName}</p>
                </div>

                {/* Crisp High-Contrast Table / Room Banner */}
                <div className="r-kot-banner">
                  <span className="r-kot-banner-text">&gt;&gt;&gt; {displayTable} &lt;&lt;&lt;</span>
                </div>

                {/* KOT Metadata */}
                <div className="r-meta">
                  <div className="r-meta-top">
                    <span>KOT: #{order.id.slice(-6).toUpperCase()}</span>
                    <span>{formatDate(order.createdAt)}</span>
                  </div>
                  <div className="r-meta-row">
                    <span>Staff: {activeStaffName}</span>
                    <span>Status: {order.status.toUpperCase()}</span>
                  </div>
                </div>

                <hr className="r-rule-solid" />

                {/* Kitchen Items - Extra Bold for Rapid Chef Reading */}
                <div>
                  {items.map((item, idx) => (
                    <div key={idx} className="r-kot-item">
                      <div className="r-kot-item-row">
                        <span className="r-kot-qty">[ {item.quantity}x ]</span>
                        <span className="r-kot-name">{item.name}</span>
                      </div>
                      {item.notes && (
                        <div className="r-kot-prep">*** PREP NOTE: {item.notes}</div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Kitchen Order Instructions */}
                {order.notes && (
                  <div className="r-kot-chef-box">
                    <span>CHEF INSTRUCTION: </span>
                    <span>{order.notes}</span>
                  </div>
                )}

                {/* KOT Footer */}
                <div className="r-kot-footer">*** KITCHEN DISPATCH ***</div>
              </div>
            )}

            {/* ================================================================ */}
            {/* AUTO-CUTTER FEED MARGIN                                          */}
            {/* ================================================================ */}
            <div className="r-cutter">
              <div>- - - - - - - - - - - - - - - - - - ✂</div>
              <p className="print-hide" style={{ fontSize: '9px', marginTop: '4px', fontWeight: 600 }}>
                Auto-Cutter Clearance
              </p>
            </div>

          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="px-5 py-3 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs no-print">
          <div className="flex items-center space-x-1.5 text-stone-600 text-[11px]">
            <Printer className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>80mm Thermal • Use Scale: 100% &amp; Margins: None</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handlePrint}
              disabled={isSaving}
              className="px-4 py-1.5 bronze-btn text-white text-xs font-bold rounded-xl transition flex items-center space-x-1.5 shadow-sm active:scale-95"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print {printMode === 'kot' ? 'KOT' : 'Bill'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
