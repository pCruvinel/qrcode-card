export default {
  editor: {
    label: {
      en: "QR Code Scanner",
    },
  },
  properties: {
    // Content Settings
    title: {
      label: { en: "Title" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "Scan QR code",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Main title text",
      },
      /* wwEditor:end */
    },

    subtitle: {
      label: { en: "Subtitle" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "Scan this code to verify your account.",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Subtitle text below the title",
      },
      /* wwEditor:end */
    },

    qrCodeUrl: {
      label: { en: "QR Code Image URL" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=HLA8G4L1B9ZX4",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "URL of the QR code image to display",
      },
      /* wwEditor:end */
    },

    manualCode: {
      label: { en: "Manual Code" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "HLA8G4L1B9ZX4",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Code that can be entered manually",
      },
      /* wwEditor:end */
    },

    manualCodeLabel: {
      label: { en: "Manual Code Label" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "or enter the code manually",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Label for manual code section",
      },
      /* wwEditor:end */
    },

    verifyButtonText: {
      label: { en: "Verify Button Text" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "Verify account",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Text for the verify button",
      },
      /* wwEditor:end */
    },

    successMessage: {
      label: { en: "Success Message" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "Successfully connected!",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Message shown when verification is successful",
      },
      /* wwEditor:end */
    },

    continueButtonText: {
      label: { en: "Continue Button Text" },
      type: "Text",
      section: "settings",
      bindable: true,
      defaultValue: "Continue",
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Text for continue button after verification",
      },
      /* wwEditor:end */
    },

    // State
    isVerified: {
      label: { en: "Initial Verified State" },
      type: "OnOff",
      section: "settings",
      bindable: true,
      defaultValue: false,
      /* wwEditor:start */
      bindingValidation: {
        type: "boolean",
        tooltip: "Set to true to show verified state",
      },
      /* wwEditor:end */
    },

    autoVerifyDelay: {
      label: { en: "Auto Verify Delay (seconds)" },
      type: "Number",
      section: "settings",
      min: 0,
      max: 60,
      step: 1,
      defaultValue: 0,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "number",
        tooltip: "Automatically verify after X seconds (0 = disabled)",
      },
      /* wwEditor:end */
    },

    // Features
    showManualCode: {
      label: { en: "Show Manual Code" },
      type: "OnOff",
      section: "settings",
      defaultValue: true,
      bindable: true,
    },

    showCopyButton: {
      label: { en: "Show Copy Button" },
      type: "OnOff",
      section: "settings",
      defaultValue: true,
      bindable: true,
      hidden: (content) => !content?.showManualCode,
    },

    showVerifyButton: {
      label: { en: "Show Verify Button" },
      type: "OnOff",
      section: "settings",
      defaultValue: true,
      bindable: true,
    },

    enableManualInput: {
      label: { en: "Enable Manual Code Input" },
      type: "OnOff",
      section: "settings",
      defaultValue: false,
      bindable: true,
      hidden: (content) => !content?.showManualCode,
    },

    showIconTop: {
      label: { en: "Show Icon at Top" },
      type: "OnOff",
      section: "settings",
      defaultValue: true,
      bindable: true,
    },

    // Styling
    cardBackground: {
      label: { en: "Card Background" },
      type: "Color",
      section: "style",
      defaultValue: "#ffffff",
      bindable: true,
    },

    cardBorderRadius: {
      label: { en: "Card Border Radius" },
      type: "Length",
      section: "style",
      defaultValue: "16px",
      bindable: true,
    },

    cardShadow: {
      label: { en: "Card Shadow" },
      type: "Text",
      section: "style",
      defaultValue: "0 4px 24px rgba(0, 0, 0, 0.08)",
      bindable: true,
    },

    primaryColor: {
      label: { en: "Primary Color" },
      type: "Color",
      section: "style",
      defaultValue: "#5b5ff9",
      bindable: true,
    },

    successColor: {
      label: { en: "Success Color" },
      type: "Color",
      section: "style",
      defaultValue: "#10b981",
      bindable: true,
    },

    textColor: {
      label: { en: "Text Color" },
      type: "Color",
      section: "style",
      defaultValue: "#1f2937",
      bindable: true,
    },

    subtitleColor: {
      label: { en: "Subtitle Color" },
      type: "Color",
      section: "style",
      defaultValue: "#6b7280",
      bindable: true,
    },

    iconBackgroundColor: {
      label: { en: "Icon Background Color" },
      type: "Color",
      section: "style",
      defaultValue: "#e8eaf6",
      bindable: true,
    },

    inputBackground: {
      label: { en: "Input Background" },
      type: "Color",
      section: "style",
      defaultValue: "#f9fafb",
      bindable: true,
    },

    inputBorder: {
      label: { en: "Input Border Color" },
      type: "Color",
      section: "style",
      defaultValue: "#e5e7eb",
      bindable: true,
    },

    // Advanced
    cardWidth: {
      label: { en: "Card Width" },
      type: "Length",
      section: "style",
      defaultValue: "380px",
      bindable: true,
    },

    cardPadding: {
      label: { en: "Card Padding" },
      type: "Length",
      section: "style",
      defaultValue: "32px",
      bindable: true,
    },

    qrCodeSize: {
      label: { en: "QR Code Size" },
      type: "Length",
      section: "style",
      defaultValue: "200px",
      bindable: true,
    },

    animationDuration: {
      label: { en: "Animation Duration (ms)" },
      type: "Number",
      section: "style",
      min: 0,
      max: 2000,
      step: 100,
      defaultValue: 600,
      bindable: true,
    },

    // Dropzone
    customContentDropzone: {
      hidden: true,
      defaultValue: [],
      /* wwEditor:start */
      bindingValidation: {
        type: "array",
        tooltip: "Custom content to show below the card",
      },
      /* wwEditor:end */
    },
  },

  triggerEvents: [
    {
      name: "verify-clicked",
      label: { en: "Verify Button Clicked" },
      event: {
        manualCode: "",
      },
    },
    {
      name: "verified",
      label: { en: "Verification Successful" },
      event: {
        timestamp: "",
      },
    },
    {
      name: "continue-clicked",
      label: { en: "Continue Button Clicked" },
      event: {},
    },
    {
      name: "code-copied",
      label: { en: "Code Copied" },
      event: {
        code: "",
      },
    },
    {
      name: "manual-code-changed",
      label: { en: "Manual Code Changed" },
      event: {
        code: "",
      },
    },
  ],
};