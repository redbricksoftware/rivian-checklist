import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import {
  buildIssuesPdfFilename,
  buildIssuesPdfHtml
} from '../logic/issuesPdfHtml';
import type { DeliveryMeta, FlaggedItemEntry } from '../types';

export interface PdfExportResult {
  ok: boolean;
  message?: string;
}

async function readLocalPhotoDataUri(uri: string): Promise<string | null> {
  if (uri.startsWith('data:image/')) {
    return uri;
  }
  if (Platform.OS === 'web') {
    return null;
  }
  try {
    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64
    });
    const lowered = uri.toLowerCase();
    const mime = lowered.endsWith('.png')
      ? 'image/png'
      : lowered.endsWith('.webp')
        ? 'image/webp'
        : 'image/jpeg';
    return `data:${mime};base64,${base64}`;
  } catch {
    return null;
  }
}

async function printHtmlOnWeb(html: string): Promise<PdfExportResult> {
  if (typeof document === 'undefined') {
    return { ok: false, message: 'PDF printing is unavailable in this environment.' };
  }

  return new Promise((resolve) => {
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.setAttribute('aria-hidden', 'true');

    let finished = false;
    const finish = (result: PdfExportResult) => {
      if (finished) return;
      finished = true;
      setTimeout(() => {
        iframe.remove();
      }, 1500);
      resolve(result);
    };

    iframe.onload = () => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        finish({ ok: true });
      } catch {
        finish({
          ok: false,
          message: 'Could not open the print dialog to save the PDF.'
        });
      }
    };

    iframe.srcdoc = html;
    document.body.appendChild(iframe);
  });
}

export async function exportIssuesPdfAndShare(
  deliveryMeta: DeliveryMeta,
  flaggedItems: FlaggedItemEntry[]
): Promise<PdfExportResult> {
  if (flaggedItems.length === 0) {
    return { ok: false, message: 'No flagged issues to export.' };
  }

  const photoDataUris: Record<string, string> = {};
  for (const entry of flaggedItems) {
    for (const photo of entry.record.photos) {
      const dataUri = await readLocalPhotoDataUri(photo.uri);
      if (dataUri) {
        photoDataUris[photo.id] = dataUri;
      }
    }
  }

  const now = new Date();
  const generatedAt = now.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });

  const html = buildIssuesPdfHtml({
    deliveryMeta,
    flaggedItems,
    generatedAt,
    photoDataUris
  });

  if (Platform.OS === 'web') {
    return printHtmlOnWeb(html);
  }

  try {
    const { uri: tempPdfUri } = await Print.printToFileAsync({ html });
    const filename = buildIssuesPdfFilename(deliveryMeta, now);
    let shareUri = tempPdfUri;

    if (FileSystem.cacheDirectory) {
      const namedUri = `${FileSystem.cacheDirectory}${filename}`;
      await FileSystem.deleteAsync(namedUri, { idempotent: true });
      await FileSystem.moveAsync({ from: tempPdfUri, to: namedUri });
      shareUri = namedUri;
    }

    const canShare = await Sharing.isAvailableAsync();
    if (!canShare) {
      return {
        ok: false,
        message: 'Sharing is not available on this device.'
      };
    }

    await Sharing.shareAsync(shareUri, {
      mimeType: 'application/pdf',
      dialogTitle: 'Share Rivian R2 Issues PDF',
      UTI: 'com.adobe.pdf'
    });

    return { ok: true };
  } catch {
    return {
      ok: false,
      message: 'Could not generate or share the issues PDF.'
    };
  }
}
