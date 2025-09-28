import { QRType } from "@/types/qr";

export const qrTypes: Record<string, QRType> = {
  url: {
    id: "url",
    name: "URL",
    icon: "🌐",
    category: "basic",
    description: "Website links and URLs",
    fields: [
      {
        name: "url",
        type: "url",
        label: "Website URL",
        placeholder: "https://example.com",
        required: true,
      },
    ],
  },

  vcard: {
    id: "vcard",
    name: "VCARD",
    icon: "👤",
    category: "contact",
    description: "Contact information card",
    fields: [
      {
        name: "firstName",
        type: "text",
        label: "First Name",
        placeholder: "John",
        required: true,
      },
      {
        name: "lastName",
        type: "text",
        label: "Last Name",
        placeholder: "Doe",
      },
      {
        name: "organization",
        type: "text",
        label: "Organization",
        placeholder: "Company Name",
      },
      {
        name: "title",
        type: "text",
        label: "Job Title",
        placeholder: "Software Engineer",
      },
      {
        name: "phone",
        type: "tel",
        label: "Phone",
        placeholder: "+1234567890",
      },
      {
        name: "email",
        type: "email",
        label: "Email",
        placeholder: "john@example.com",
      },
      {
        name: "website",
        type: "url",
        label: "Website",
        placeholder: "https://example.com",
      },
      {
        name: "address",
        type: "textarea",
        label: "Address",
        placeholder: "123 Main St, City, State 12345",
      },
    ],
  },

  text: {
    id: "text",
    name: "TEXT",
    icon: "📝",
    category: "basic",
    description: "Plain text content",
    fields: [
      {
        name: "text",
        type: "textarea",
        label: "Text Content",
        placeholder: "Enter your text here",
        required: true,
        maxLength: 1000,
      },
    ],
  },

  email: {
    id: "email",
    name: "E-MAIL",
    icon: "📧",
    category: "contact",
    description: "Email with subject and message",
    fields: [
      {
        name: "email",
        type: "email",
        label: "Email Address",
        placeholder: "example@email.com",
        required: true,
      },
      {
        name: "subject",
        type: "text",
        label: "Subject",
        placeholder: "Email subject",
      },
      {
        name: "body",
        type: "textarea",
        label: "Message",
        placeholder: "Email body content",
      },
    ],
  },

  sms: {
    id: "sms",
    name: "SMS",
    icon: "💬",
    category: "contact",
    description: "Text message with phone number",
    fields: [
      {
        name: "phone",
        type: "tel",
        label: "Phone Number",
        placeholder: "+1234567890",
        required: true,
      },
      {
        name: "message",
        type: "textarea",
        label: "Message",
        placeholder: "Your message here",
        maxLength: 160,
      },
    ],
  },

  wifi: {
    id: "wifi",
    name: "WIFI",
    icon: "📶",
    category: "network",
    description: "WiFi network credentials",
    fields: [
      {
        name: "ssid",
        type: "text",
        label: "Network Name (SSID)",
        placeholder: "MyWiFiNetwork",
        required: true,
      },
      {
        name: "password",
        type: "password",
        label: "Password",
        placeholder: "NetworkPassword",
      },
      {
        name: "security",
        type: "select",
        label: "Security Type",
        options: ["WPA", "WPA2", "WEP", "Open"],
        default: "WPA2",
      },
      { name: "hidden", type: "checkbox", label: "Hidden Network" },
    ],
  },

  bitcoin: {
    id: "bitcoin",
    name: "BITCOIN",
    icon: "₿",
    category: "crypto",
    description: "Bitcoin wallet address",
    fields: [
      {
        name: "address",
        type: "text",
        label: "Bitcoin Address",
        placeholder: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
        required: true,
      },
      {
        name: "amount",
        type: "number",
        label: "Amount (BTC)",
        placeholder: "0.001",
        step: "0.00000001",
      },
      {
        name: "label",
        type: "text",
        label: "Label",
        placeholder: "Payment for...",
      },
      {
        name: "message",
        type: "text",
        label: "Message",
        placeholder: "Thank you",
      },
    ],
  },

  twitter: {
    id: "twitter",
    name: "TWITTER",
    icon: "🐦",
    category: "social",
    description: "Twitter profile link",
    fields: [
      {
        name: "username",
        type: "text",
        label: "Twitter Handle",
        placeholder: "@username",
        required: true,
      },
      {
        name: "url",
        type: "url",
        label: "Profile URL",
        placeholder: "https://twitter.com/username",
      },
    ],
  },

  facebook: {
    id: "facebook",
    name: "FACEBOOK",
    icon: "👍",
    category: "social",
    description: "Facebook profile link",
    fields: [
      {
        name: "username",
        type: "text",
        label: "Facebook Username",
        placeholder: "username",
        required: true,
      },
      {
        name: "url",
        type: "url",
        label: "Profile URL",
        placeholder: "https://facebook.com/username",
      },
    ],
  },

  pdf: {
    id: "pdf",
    name: "PDF",
    icon: "📄",
    category: "files",
    description: "PDF document link",
    fields: [
      {
        name: "url",
        type: "url",
        label: "PDF URL",
        placeholder: "https://example.com/document.pdf",
        required: true,
      },
      {
        name: "title",
        type: "text",
        label: "Document Title",
        placeholder: "My Document",
      },
      {
        name: "description",
        type: "text",
        label: "Description",
        placeholder: "Brief description",
      },
    ],
  },

  mp3: {
    id: "mp3",
    name: "MP3",
    icon: "🎵",
    category: "files",
    description: "Audio file link",
    fields: [
      {
        name: "url",
        type: "url",
        label: "MP3 URL",
        placeholder: "https://example.com/audio.mp3",
        required: true,
      },
      {
        name: "title",
        type: "text",
        label: "Song Title",
        placeholder: "My Song",
      },
      {
        name: "artist",
        type: "text",
        label: "Artist",
        placeholder: "Artist Name",
      },
    ],
  },

  appstore: {
    id: "appstore",
    name: "APP STORES",
    icon: "📱",
    category: "apps",
    description: "App store links",
    fields: [
      {
        name: "appName",
        type: "text",
        label: "App Name",
        placeholder: "My Awesome App",
        required: true,
      },
      {
        name: "platform",
        type: "select",
        label: "Platform",
        options: ["iOS", "Android", "Both"],
        default: "Both",
      },
      {
        name: "iosUrl",
        type: "url",
        label: "iOS App Store URL",
        placeholder: "https://apps.apple.com/...",
      },
      {
        name: "androidUrl",
        type: "url",
        label: "Google Play URL",
        placeholder: "https://play.google.com/...",
      },
    ],
  },

  images: {
    id: "images",
    name: "IMAGES",
    icon: "🖼️",
    category: "files",
    description: "Image file link",
    fields: [
      {
        name: "url",
        type: "url",
        label: "Image URL",
        placeholder: "https://example.com/image.jpg",
        required: true,
      },
      {
        name: "title",
        type: "text",
        label: "Image Title",
        placeholder: "My Image",
      },
      {
        name: "description",
        type: "text",
        label: "Description",
        placeholder: "Image description",
      },
    ],
  },

  barcode: {
    id: "barcode",
    name: "2D BARCODES",
    icon: "▤",
    category: "barcode",
    description: "Various barcode formats",
    fields: [
      {
        name: "type",
        type: "select",
        label: "Barcode Type",
        options: ["Code128", "Code39", "EAN13", "UPC"],
        default: "Code128",
      },
      {
        name: "data",
        type: "text",
        label: "Barcode Data",
        placeholder: "123456789",
        required: true,
      },
    ],
  },
};
