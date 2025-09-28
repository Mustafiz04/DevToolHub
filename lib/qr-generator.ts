import QRCodeStyling from "qr-code-styling";

export function generateQRData(
  type: string,
  data: Record<string, any>
): string {
  if (!data || Object.keys(data).length === 0) {
    return "";
  }

  switch (type) {
    case "url":
      return data.url || "";

    case "text":
      return data.text || "";

    case "email":
      const emailParts = [`mailto:${data.email || ""}`];
      if (data.subject)
        emailParts.push(`subject=${encodeURIComponent(data.subject)}`);
      if (data.body) emailParts.push(`body=${encodeURIComponent(data.body)}`);
      return (
        emailParts.join(emailParts.length > 1 ? "?" : "") +
        (emailParts.length > 2 ? emailParts.slice(2).join("&") : "")
      );

    case "sms":
      return `sms:${data.phone || ""}${
        data.message ? `?body=${encodeURIComponent(data.message)}` : ""
      }`;

    case "phone":
      return `tel:${data.countryCode || ""}${data.phone || ""}`;

    case "wifi":
      return `WIFI:T:${data.security || "WPA2"};S:${data.ssid || ""};P:${
        data.password || ""
      };H:${data.hidden ? "true" : "false"};;`;

    case "vcard":
      const vcard = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${data.firstName || ""} ${data.lastName || ""}`,
        data.organization ? `ORG:${data.organization}` : "",
        data.title ? `TITLE:${data.title}` : "",
        data.phone ? `TEL:${data.phone}` : "",
        data.email ? `EMAIL:${data.email}` : "",
        data.website ? `URL:${data.website}` : "",
        data.address ? `ADR:;;${data.address}` : "",
        "END:VCARD",
      ]
        .filter(Boolean)
        .join("\\n");
      return vcard;

    case "bitcoin":
      const bitcoinParts = [`bitcoin:${data.address || ""}`];
      const params = [];
      if (data.amount) params.push(`amount=${data.amount}`);
      if (data.label) params.push(`label=${encodeURIComponent(data.label)}`);
      if (data.message)
        params.push(`message=${encodeURIComponent(data.message)}`);
      return (
        bitcoinParts[0] + (params.length > 0 ? "?" + params.join("&") : "")
      );

    case "twitter":
      return (
        data.url ||
        `https://twitter.com/${(data.username || "").replace("@", "")}`
      );

    case "facebook":
      return data.url || `https://facebook.com/${data.username || ""}`;

    case "pdf":
    case "mp3":
    case "images":
      return data.url || "";

    case "appstore":
      if (data.platform === "iOS" && data.iosUrl) return data.iosUrl;
      if (data.platform === "Android" && data.androidUrl)
        return data.androidUrl;
      return data.iosUrl || data.androidUrl || "";

    case "barcode":
      return data.data || "";

    default:
      return JSON.stringify(data);
  }
}

export async function exportQRCode(
  qrInstance: any,
  format: string,
  options: { size?: number; filename?: string } = {}
): Promise<void> {
  if (!qrInstance) {
    throw new Error("No QR code instance available");
  }

  const { size = 800, filename } = options;
  const timestamp = new Date().toISOString().slice(0, 19).replace(/[:.]/g, "-");
  const defaultFilename = `qr-code-${timestamp}`;

  try {
    switch (format) {
      case "png":
      case "jpg":
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;

        // Update QR code size temporarily for export
        await qrInstance.update({
          width: size,
          height: size,
        });

        await qrInstance.download({
          name: filename || defaultFilename,
          extension: format,
        });
        break;

      case "svg":
        await qrInstance.download({
          name: filename || defaultFilename,
          extension: "svg",
        });
        break;

      case "pdf":
        // For PDF export, we'll use jsPDF if available
        if (typeof window !== "undefined" && (window as any).jsPDF) {
          const { jsPDF } = window as any;
          const pdf = new jsPDF();

          // Get SVG data
          const svgElement = qrInstance._svg;
          if (svgElement) {
            const svgData = new XMLSerializer().serializeToString(svgElement);
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            const img = new Image();

            const svgBlob = new Blob([svgData], {
              type: "image/svg+xml;charset=utf-8",
            });
            const url = URL.createObjectURL(svgBlob);

            img.onload = () => {
              canvas.width = size;
              canvas.height = size;
              ctx?.drawImage(img, 0, 0, size, size);

              const imgData = canvas.toDataURL("image/png");
              pdf.addImage(imgData, "PNG", 10, 10, 100, 100);
              pdf.save(`${filename || defaultFilename}.pdf`);

              URL.revokeObjectURL(url);
            };

            img.src = url;
          }
        } else {
          throw new Error("PDF export not available");
        }
        break;

      default:
        throw new Error(`Unsupported format: ${format}`);
    }
  } catch (error) {
    console.error("Export error:", error);
    throw new Error(`Failed to export as ${format.toUpperCase()}`);
  }
}
