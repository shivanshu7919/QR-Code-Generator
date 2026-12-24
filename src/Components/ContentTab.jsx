import React, { useContext, useState } from 'react';
import QRContext from '../context/QRContext';
import {
  IconLink,
  IconWifi,
  IconMail,
  IconPhone,
  IconVcard,
  IconCheck,
} from './Icons';

const CONTENT_TYPES = [
  { id: 'url', label: 'URL / Link', icon: IconLink, hint: 'Website, social media, or landing page' },
  { id: 'wifi', label: 'Wi-Fi Network', icon: IconWifi, hint: 'Auto-connect guests without typing passwords' },
  { id: 'vcard', label: 'vCard Contact', icon: IconVcard, hint: 'Digital business card with phone & email' },
  { id: 'email', label: 'Email', icon: IconMail, hint: 'Pre-filled recipient and message' },
  { id: 'phone', label: 'Phone Call', icon: IconPhone, hint: 'Direct one-tap dialer' },
  { id: 'sms', label: 'SMS Message', icon: IconMail, hint: 'Direct SMS with pre-written text' },
  { id: 'text', label: 'Plain Text', icon: IconLink, hint: 'Notes, promo codes, or serial numbers' },
  { id: 'social', label: 'Social Profile', icon: IconLink, hint: 'Instagram, WhatsApp, X, YouTube' },
];

function ContentTab() {
  const {
    contentType,
    setContentType,
    contentValues,
    updateContentValue,
    word,
    errorCorrectionLevel,
    setErrorCorrectionLevel,
  } = useContext(QRContext);

  const [pasteSuccess, setPasteSuccess] = useState(false);

  const handlePaste = async (field) => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          updateContentValue(field, text.trim());
          setPasteSuccess(true);
          setTimeout(() => setPasteSuccess(false), 2000);
        }
      }
    } catch {
      // Clipboard permissions denied
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Content Type Selector */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Step 1: Choose Type of Content
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {CONTENT_TYPES.map((t) => {
            const Icon = t.icon;
            const isSelected = contentType === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setContentType(t.id)}
                className={`flex items-center gap-2.5 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-blue-500/10 border-orange-500 text-slate-900 font-bold shadow-xs ring-1 ring-orange-500/30'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                  isSelected ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold block truncate">{t.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Main Input Box with High-Contrast Typography */}
      <div className="p-5 rounded-3xl bg-slate-50/70 border border-slate-200/90 space-y-4">
        {contentType === 'url' && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-800">
                Destination URL / Link
              </label>
              <button
                type="button"
                onClick={() => handlePaste('url')}
                className="text-xs font-semibold text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100/80 px-2.5 py-1 rounded-lg border border-orange-200 transition-colors cursor-pointer"
              >
                {pasteSuccess ? '✓ Pasted!' : 'Paste URL'}
              </button>
            </div>
            <div className="relative">
              <input
                type="url"
                value={contentValues.url}
                onChange={(e) => updateContentValue('url', e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-3 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-medium shadow-xs"
              />
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-slate-500">
              <span>Example: https://yourportfolio.com or instagram.com/brand</span>
              <span className="font-mono text-slate-400">{contentValues.url?.length || 0} chars</span>
            </div>
          </div>
        )}

        {contentType === 'text' && (
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-2">
              Plain Text or Message
            </label>
            <textarea
              rows={4}
              value={contentValues.text}
              onChange={(e) => updateContentValue('text', e.target.value)}
              placeholder="Type any message, coupon code, serial number, or instructions..."
              className="w-full px-4 py-3 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all resize-none shadow-xs font-medium"
            />
            <div className="text-right text-xs text-slate-400 font-mono mt-1">
              {contentValues.text?.length || 0} characters
            </div>
          </div>
        )}

        {contentType === 'wifi' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Wi-Fi Network Name (SSID)
              </label>
              <input
                type="text"
                value={contentValues.wifiSsid}
                onChange={(e) => updateContentValue('wifiSsid', e.target.value)}
                placeholder="e.g. Guest-WiFi"
                className="w-full px-4 py-2.5 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 shadow-xs font-medium"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Network Password
                </label>
                <input
                  type="text"
                  value={contentValues.wifiPassword}
                  onChange={(e) => updateContentValue('wifiPassword', e.target.value)}
                  placeholder="Enter Wi-Fi password"
                  className="w-full px-4 py-2.5 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 shadow-xs font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Security Encryption
                </label>
                <select
                  value={contentValues.wifiEncryption}
                  onChange={(e) => updateContentValue('wifiEncryption', e.target.value)}
                  className="w-full px-4 py-2.5 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-emerald-500 shadow-xs font-medium"
                >
                  <option value="WPA">WPA / WPA2 / WPA3 (Default)</option>
                  <option value="WEP">WEP</option>
                  <option value="none">Open / No Password</option>
                </select>
              </div>
            </div>
            <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={contentValues.wifiHidden}
                onChange={(e) => updateContentValue('wifiHidden', e.target.checked)}
                className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-4 h-4 cursor-pointer"
              />
              <span>This is a hidden network (SSID is not broadcasting)</span>
            </label>
          </div>
        )}

        {contentType === 'email' && (
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Recipient Email
              </label>
              <input
                type="email"
                value={contentValues.emailTo}
                onChange={(e) => updateContentValue('emailTo', e.target.value)}
                placeholder="contact@yourcompany.com"
                className="w-full px-4 py-2.5 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Email Subject
              </label>
              <input
                type="text"
                value={contentValues.emailSubject}
                onChange={(e) => updateContentValue('emailSubject', e.target.value)}
                placeholder="Inquiry from QR Code"
                className="w-full px-4 py-2.5 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 shadow-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Email Body
              </label>
              <textarea
                rows={2}
                value={contentValues.emailBody}
                onChange={(e) => updateContentValue('emailBody', e.target.value)}
                placeholder="Hello, I would like to get in touch..."
                className="w-full px-4 py-2.5 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 resize-none shadow-xs font-medium"
              />
            </div>
          </div>
        )}

        {contentType === 'phone' && (
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              value={contentValues.phone}
              onChange={(e) => updateContentValue('phone', e.target.value)}
              placeholder="+1 (555) 123-4567"
              className="w-full px-4 py-3 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 shadow-xs font-medium"
            />
            <p className="text-xs text-slate-500 mt-1.5">
              Include country code (e.g. +1 for US/Canada, +44 for UK, +91 for India).
            </p>
          </div>
        )}

        {contentType === 'sms' && (
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Recipient Phone Number
              </label>
              <input
                type="tel"
                value={contentValues.smsPhone}
                onChange={(e) => updateContentValue('smsPhone', e.target.value)}
                placeholder="+1 (555) 123-4567"
                className="w-full px-4 py-2.5 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 shadow-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Pre-written SMS Message
              </label>
              <textarea
                rows={2}
                value={contentValues.smsMessage}
                onChange={(e) => updateContentValue('smsMessage', e.target.value)}
                placeholder="Hi! I am interested in your services."
                className="w-full px-4 py-2.5 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 resize-none shadow-xs font-medium"
              />
            </div>
          </div>
        )}

        {contentType === 'vcard' && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">First Name</label>
                <input
                  type="text"
                  value={contentValues.vcardFirstName}
                  onChange={(e) => updateContentValue('vcardFirstName', e.target.value)}
                  placeholder="First name"
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Last Name</label>
                <input
                  type="text"
                  value={contentValues.vcardLastName}
                  onChange={(e) => updateContentValue('vcardLastName', e.target.value)}
                  placeholder="Last name"
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={contentValues.vcardPhone}
                  onChange={(e) => updateContentValue('vcardPhone', e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Email Address</label>
                <input
                  type="email"
                  value={contentValues.vcardEmail}
                  onChange={(e) => updateContentValue('vcardEmail', e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Company / Organization</label>
                <input
                  type="text"
                  value={contentValues.vcardCompany}
                  onChange={(e) => updateContentValue('vcardCompany', e.target.value)}
                  placeholder="Company name"
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Job Title</label>
                <input
                  type="text"
                  value={contentValues.vcardTitle}
                  onChange={(e) => updateContentValue('vcardTitle', e.target.value)}
                  placeholder="e.g. Marketing Director"
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Website URL</label>
              <input
                type="url"
                value={contentValues.vcardUrl}
                onChange={(e) => updateContentValue('vcardUrl', e.target.value)}
                placeholder="https://company.com"
                className="w-full px-3.5 py-2 text-sm rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
              />
            </div>
          </div>
        )}

        {contentType === 'social' && (
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Social Media Platform
              </label>
              <select
                value={contentValues.socialPlatform}
                onChange={(e) => updateContentValue('socialPlatform', e.target.value)}
                className="w-full px-4 py-2.5 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 shadow-xs font-medium"
              >
                <option value="instagram">Instagram Profile</option>
                <option value="whatsapp">WhatsApp Direct Chat</option>
                <option value="youtube">YouTube Channel</option>
                <option value="x">X / Twitter</option>
                <option value="linkedin">LinkedIn Profile</option>
                <option value="github">GitHub Profile</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Username, Handle, or Phone Number
              </label>
              <input
                type="text"
                value={contentValues.socialHandle}
                onChange={(e) => updateContentValue('socialHandle', e.target.value)}
                placeholder="e.g. @yourbrand"
                className="w-full px-4 py-2.5 text-sm rounded-2xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 shadow-xs font-medium"
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. Error Correction Level Badge */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-slate-800 block">Error Correction Level: {errorCorrectionLevel} (30%)</span>
          <span className="text-xs text-slate-500">High redundancy ensures your QR code scans flawlessly even with custom logos.</span>
        </div>
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl shrink-0">
          {['L', 'M', 'Q', 'H'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setErrorCorrectionLevel(lvl)}
              className={`text-xs px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                errorCorrectionLevel === lvl
                  ? 'bg-white text-orange-600 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ContentTab;
