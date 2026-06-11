import QRCode from "qrcode";

export async function generateQrCode(text: string): Promise<{ dataUrl: string }> {
  const dataUrl = await QRCode.toDataURL(text, {
    errorCorrectionLevel: "M",
    margin: 2,
    width: 256,
  });
  return { dataUrl };
}
