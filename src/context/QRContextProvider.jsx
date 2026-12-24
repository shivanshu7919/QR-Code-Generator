import React, { useState, useEffect, useMemo, useCallback } from 'react';
import QRContext from './QRContext';
import { formatContent } from '../utils/contentFormatters';
import { processLogoImage } from '../utils/processLogo';
import { DESIGN_PRESETS } from '../utils/presets';
import { PRESET_LOGOS, svgToDataUrl } from '../utils/presetIcons';

const DEFAULT_CONTENT = {
  url: 'https://github.com',
  text: '',
  wifiSsid: 'MyHomeWiFi',
  wifiPassword: 'SuperSecretPassword',
  wifiEncryption: 'WPA',
  wifiHidden: false,
  emailTo: 'hello@example.com',
  emailSubject: 'Greetings!',
  emailBody: 'Hi there, nice to meet you.',
  phone: '+1 555 123 4567',
  smsPhone: '+1 555 123 4567',
  smsMessage: 'Hello! I scanned your QR code.',
  vcardFirstName: 'Alex',
  vcardLastName: 'Rivera',
  vcardPhone: '+1 (555) 234-5678',
  vcardEmail: 'alex.rivera@example.com',
  vcardCompany: 'Creative Labs',
  vcardTitle: 'Creative Director',
  vcardUrl: 'https://creativelabs.design',
  socialPlatform: 'instagram',
  socialHandle: 'creativelabs',
};

// Vibrant Yellow, Orange, Green & Blue default palette
const DEFAULT_LOGO_PROPS = {
  shape: 'circle',
  size: 0.22,
  margin: 4,
  hideBackgroundDots: true,
  bgColor: '#ffffff',
  padding: 10,
  border: true,
  borderWidth: 3,
  borderColor: '#f59e0b', // Sunshine yellow/gold
  shadow: 'subtle',
  opacity: 1.0,
};

const QRContextProvider = ({ children }) => {
  // Content
  const [contentType, setContentType] = useState('url');
  const [contentValues, setContentValues] = useState(DEFAULT_CONTENT);
  const [errorCorrectionLevel, setErrorCorrectionLevel] = useState('H');

  // Dot Pattern & QR Shape (Vibrant Orange to Blue & Green mixture)
  const [dotStyle, setDotStyle] = useState('rounded');
  const [qrShape, setQrShape] = useState('square');
  const [useDotGradient, setUseDotGradient] = useState(true);
  const [qrColor, setQrColor] = useState('#ea580c'); // Vivid Orange
  const [qrColor2, setQrColor2] = useState('#0284c7'); // Ocean Blue
  const [gradientType, setGradientType] = useState('linear');
  const [gradientRotation, setGradientRotation] = useState(45);

  // Corners (Vivid Blue outer frame with Fresh Green pupil)
  const [customCornerColors, setCustomCornerColors] = useState(true);
  const [cornerSquareStyle, setCornerSquareStyle] = useState('extra-rounded');
  const [cornerSquareColor, setCornerSquareColor] = useState('#0284c7'); // Vivid Blue
  const [cornerDotStyle, setCornerDotStyle] = useState('dot');
  const [cornerDotColor, setCornerDotColor] = useState('#16a34a'); // Fresh Green

  // Background (Crisp White with soft margin)
  const [bgColor, setBgColor] = useState('#ffffff');
  const [transparentBg, setTransparentBg] = useState(false);
  const [bgRound, setBgRound] = useState(0);
  const [margin, setMargin] = useState(10);

  // Logo Studio
  const [logoSource, setLogoSource] = useState(null);
  const [presetLogoId, setPresetLogoId] = useState(null);
  const [logoShape, setLogoShape] = useState(DEFAULT_LOGO_PROPS.shape);
  const [logoSize, setLogoSize] = useState(DEFAULT_LOGO_PROPS.size);
  const [logoMargin, setLogoMargin] = useState(DEFAULT_LOGO_PROPS.margin);
  const [hideBackgroundDots, setHideBackgroundDots] = useState(DEFAULT_LOGO_PROPS.hideBackgroundDots);
  const [logoBgColor, setLogoBgColor] = useState(DEFAULT_LOGO_PROPS.bgColor);
  const [logoBgPadding, setLogoBgPadding] = useState(DEFAULT_LOGO_PROPS.padding);
  const [logoBorder, setLogoBorder] = useState(DEFAULT_LOGO_PROPS.border);
  const [logoBorderWidth, setLogoBorderWidth] = useState(DEFAULT_LOGO_PROPS.borderWidth);
  const [logoBorderColor, setLogoBorderColor] = useState(DEFAULT_LOGO_PROPS.borderColor);
  const [logoShadow, setLogoShadow] = useState(DEFAULT_LOGO_PROPS.shadow);
  const [logoOpacity, setLogoOpacity] = useState(DEFAULT_LOGO_PROPS.opacity);
  const [processedLogoUrl, setProcessedLogoUrl] = useState('');

  // Frame & Presentation Card
  const [frameStyle, setFrameStyle] = useState('badge-bottom');
  const [frameText, setFrameText] = useState('SCAN ME');
  const [frameSubtext, setFrameSubtext] = useState('Point camera at QR code');
  const [frameBgColor, setFrameBgColor] = useState('#ea580c'); // Cheerful Orange
  const [frameTextColor, setFrameTextColor] = useState('#ffffff');

  // Export settings
  const [exportSize, setExportSize] = useState(1024);
  const [previewSize, setPreviewSize] = useState(280);
  const [activeTab, setActiveTab] = useState('content');

  // Update single content value helper
  const updateContentValue = (key, value) => {
    setContentValues((prev) => ({ ...prev, [key]: value }));
  };

  // Compute live formatted QR string
  const word = useMemo(() => {
    return formatContent(contentType, {
      url: contentValues.url,
      text: contentValues.text,
      ssid: contentValues.wifiSsid,
      password: contentValues.wifiPassword,
      encryption: contentValues.wifiEncryption,
      hidden: contentValues.wifiHidden,
      to: contentValues.emailTo,
      subject: contentValues.emailSubject,
      body: contentValues.emailBody,
      phone: contentValues.phone,
      smsPhone: contentValues.smsPhone,
      message: contentValues.smsMessage,
      firstName: contentValues.vcardFirstName,
      lastName: contentValues.vcardLastName,
      company: contentValues.vcardCompany,
      title: contentValues.vcardTitle,
      email: contentValues.vcardEmail,
      vcardPhone: contentValues.vcardPhone,
      website: contentValues.vcardUrl,
      platform: contentValues.socialPlatform,
      handle: contentValues.socialHandle,
    }) || 'https://github.com';
  }, [contentType, contentValues]);

  // Set a preset brand logo
  const selectPresetLogo = useCallback((presetId) => {
    const item = PRESET_LOGOS.find((l) => l.id === presetId);
    if (!item) return;
    const url = svgToDataUrl(item.svg);
    setPresetLogoId(presetId);
    setLogoSource(url);
    if (!logoBorderColor || logoBorderColor === '#f59e0b') {
      setLogoBorderColor(item.color || '#f59e0b');
    }
  }, [logoBorderColor]);

  // Upload custom logo file
  const handleLogoUpload = useCallback((file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setPresetLogoId(null);
      setLogoSource(e.target.result);
    };
    reader.readAsDataURL(file);
  }, []);

  // Remove logo
  const removeLogo = useCallback(() => {
    setLogoSource(null);
    setPresetLogoId(null);
    setProcessedLogoUrl('');
  }, []);

  // Process logo whenever styling options change
  useEffect(() => {
    let active = true;

    if (!logoSource) {
      setProcessedLogoUrl('');
      return;
    }

    processLogoImage({
      sourceUrl: logoSource,
      shape: logoShape,
      bgColor: logoBgColor,
      padding: logoBgPadding,
      border: logoBorder,
      borderWidth: logoBorderWidth,
      borderColor: logoBorderColor,
      shadow: logoShadow,
      opacity: logoOpacity,
    }).then((processed) => {
      if (active) {
        setProcessedLogoUrl(processed);
      }
    });

    return () => {
      active = false;
    };
  }, [
    logoSource,
    logoShape,
    logoBgColor,
    logoBgPadding,
    logoBorder,
    logoBorderWidth,
    logoBorderColor,
    logoShadow,
    logoOpacity,
  ]);

  // Apply a designer preset theme
  const applyPreset = useCallback((presetId) => {
    const preset = DESIGN_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    const s = preset.settings;

    if (s.dotStyle !== undefined) setDotStyle(s.dotStyle);
    if (s.useDotGradient !== undefined) setUseDotGradient(s.useDotGradient);
    if (s.qrColor !== undefined) setQrColor(s.qrColor);
    if (s.qrColor2 !== undefined) setQrColor2(s.qrColor2);
    if (s.gradientType !== undefined) setGradientType(s.gradientType);
    if (s.gradientRotation !== undefined) setGradientRotation(s.gradientRotation);

    if (s.customCornerColors !== undefined) setCustomCornerColors(s.customCornerColors);
    if (s.cornerSquareStyle !== undefined) setCornerSquareStyle(s.cornerSquareStyle);
    if (s.cornerSquareColor !== undefined) setCornerSquareColor(s.cornerSquareColor);
    if (s.cornerDotStyle !== undefined) setCornerDotStyle(s.cornerDotStyle);
    if (s.cornerDotColor !== undefined) setCornerDotColor(s.cornerDotColor);

    if (s.bgColor !== undefined) setBgColor(s.bgColor);
    if (s.transparentBg !== undefined) setTransparentBg(s.transparentBg);
    if (s.qrShape !== undefined) setQrShape(s.qrShape);

    if (s.logoShape !== undefined) setLogoShape(s.logoShape);
    if (s.logoBorderColor !== undefined) setLogoBorderColor(s.logoBorderColor);
    if (s.logoBgColor !== undefined) setLogoBgColor(s.logoBgColor);
    if (s.logoBorder !== undefined) setLogoBorder(s.logoBorder);
    if (s.logoBorderWidth !== undefined) setLogoBorderWidth(s.logoBorderWidth);
    if (s.logoShadow !== undefined) setLogoShadow(s.logoShadow);
    if (s.frameBgColor !== undefined) setFrameBgColor(s.frameBgColor);
  }, []);

  // Reset to clean bright defaults
  const resetToDefaults = useCallback(() => {
    setDotStyle('rounded');
    setQrShape('square');
    setUseDotGradient(true);
    setQrColor('#ea580c'); // Vivid Orange
    setQrColor2('#0284c7'); // Sky Blue
    setGradientType('linear');
    setGradientRotation(45);
    setCustomCornerColors(true);
    setCornerSquareStyle('extra-rounded');
    setCornerSquareColor('#0284c7'); // Blue
    setCornerDotStyle('dot');
    setCornerDotColor('#16a34a'); // Green
    setBgColor('#ffffff');
    setTransparentBg(false);
    setBgRound(0);
    setMargin(10);
    setLogoShape('circle');
    setLogoSize(0.22);
    setLogoMargin(4);
    setHideBackgroundDots(true);
    setLogoBgColor('#ffffff');
    setLogoBgPadding(10);
    setLogoBorder(true);
    setLogoBorderWidth(3);
    setLogoBorderColor('#f59e0b'); // Yellow/Gold
    setLogoShadow('subtle');
    setLogoOpacity(1.0);
    setFrameStyle('badge-bottom');
    setFrameBgColor('#ea580c');
  }, []);

  const value = {
    // Content
    contentType,
    setContentType,
    contentValues,
    setContentValues,
    updateContentValue,
    word,
    errorCorrectionLevel,
    setErrorCorrectionLevel,

    // Pattern & QR Shape
    dotStyle,
    setDotStyle,
    qrShape,
    setQrShape,
    useDotGradient,
    setUseDotGradient,
    qrColor,
    setQrColor,
    qrColor2,
    setQrColor2,
    gradientType,
    setGradientType,
    gradientRotation,
    setGradientRotation,

    // Corners
    customCornerColors,
    setCustomCornerColors,
    cornerSquareStyle,
    setCornerSquareStyle,
    cornerSquareColor,
    setCornerSquareColor,
    cornerDotStyle,
    setCornerDotStyle,
    cornerDotColor,
    setCornerDotColor,

    // Background
    bgColor,
    setBgColor,
    transparentBg,
    setTransparentBg,
    bgRound,
    setBgRound,
    margin,
    setMargin,

    // Logo Studio
    logoSource,
    setLogoSource,
    presetLogoId,
    selectPresetLogo,
    handleLogoUpload,
    removeLogo,
    logoShape,
    setLogoShape,
    logoSize,
    setLogoSize,
    logoMargin,
    setLogoMargin,
    hideBackgroundDots,
    setHideBackgroundDots,
    logoBgColor,
    setLogoBgColor,
    logoBgPadding,
    setLogoBgPadding,
    logoBorder,
    setLogoBorder,
    logoBorderWidth,
    setLogoBorderWidth,
    logoBorderColor,
    setLogoBorderColor,
    logoShadow,
    setLogoShadow,
    logoOpacity,
    setLogoOpacity,
    processedLogoUrl,

    // Frames
    frameStyle,
    setFrameStyle,
    frameText,
    setFrameText,
    frameSubtext,
    setFrameSubtext,
    frameBgColor,
    setFrameBgColor,
    frameTextColor,
    setFrameTextColor,

    // Export & Settings
    exportSize,
    setExportSize,
    previewSize,
    setPreviewSize,
    activeTab,
    setActiveTab,

    // Presets
    applyPreset,
    resetToDefaults,
  };

  return <QRContext.Provider value={value}>{children}</QRContext.Provider>;
};

export default QRContextProvider;
