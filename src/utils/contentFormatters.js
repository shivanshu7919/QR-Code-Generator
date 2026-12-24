/**
 * Formats structured input into standard QR code string payloads
 */

export function formatContent(type, data) {
  switch (type) {
    case 'url': {
      let url = (data.url || '').trim();
      if (!url) return '';
      if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
      }
      return url;
    }

    case 'text':
      return data.text || '';

    case 'wifi': {
      const { ssid = '', password = '', encryption = 'WPA', hidden = false } = data;
      if (!ssid) return '';
      const enc = encryption === 'none' ? 'nopass' : encryption;
      return `WIFI:T:${enc};S:${ssid};P:${password};H:${hidden ? 'true' : 'false'};;`;
    }

    case 'email': {
      const { to = '', subject = '', body = '' } = data;
      if (!to) return '';
      const params = [];
      if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
      if (body) params.push(`body=${encodeURIComponent(body)}`);
      return `mailto:${to}${params.length ? '?' + params.join('&') : ''}`;
    }

    case 'phone': {
      const phone = (data.phone || '').trim();
      return phone ? `tel:${phone}` : '';
    }

    case 'sms': {
      const { phone = '', message = '' } = data;
      if (!phone) return '';
      return `SMSTO:${phone}:${message}`;
    }

    case 'vcard': {
      const {
        firstName = '',
        lastName = '',
        phone = '',
        email = '',
        company = '',
        title = '',
        url = '',
      } = data;
      const fn = `${firstName} ${lastName}`.trim() || 'Contact';
      return [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${lastName};${firstName};;;`,
        `FN:${fn}`,
        company ? `ORG:${company}` : '',
        title ? `TITLE:${title}` : '',
        phone ? `TEL:${phone}` : '',
        email ? `EMAIL:${email}` : '',
        url ? `URL:${url}` : '',
        'END:VCARD'
      ].filter(Boolean).join('\n');
    }

    case 'social': {
      const { platform = 'instagram', handle = '' } = data;
      const cleanHandle = handle.replace(/^[@/]+/, '').trim();
      if (!cleanHandle) return '';

      switch (platform) {
        case 'instagram':
          return `https://instagram.com/${cleanHandle}`;
        case 'whatsapp': {
          const num = cleanHandle.replace(/[^0-9]/g, '');
          return `https://wa.me/${num}`;
        }
        case 'youtube':
          return cleanHandle.startsWith('http') ? cleanHandle : `https://youtube.com/@${cleanHandle}`;
        case 'x':
          return `https://x.com/${cleanHandle}`;
        case 'linkedin':
          return `https://linkedin.com/in/${cleanHandle}`;
        case 'github':
          return `https://github.com/${cleanHandle}`;
        default:
          return cleanHandle;
      }
    }

    default:
      return data.url || data.text || '';
  }
}
