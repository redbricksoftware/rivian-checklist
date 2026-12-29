import type { DeliveryMeta, FlaggedItemEntry } from '../types';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDateStamp(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function buildIssuesPdfFilename(
  deliveryMeta: DeliveryMeta,
  date: Date = new Date()
): string {
  const dateStamp = formatDateStamp(date);
  const cleanedVin = deliveryMeta.vin.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  if (cleanedVin.length > 0) {
    const suffix = cleanedVin.slice(-6);
    return `Rivian-R2-Issues-${suffix}-${dateStamp}.pdf`;
  }
  return `Rivian-R2-Issues-${dateStamp}.pdf`;
}

export interface BuildIssuesPdfHtmlInput {
  deliveryMeta: DeliveryMeta;
  flaggedItems: FlaggedItemEntry[];
  generatedAt: string;
  photoDataUris?: Record<string, string>;
}

export function buildIssuesPdfHtml({
  deliveryMeta,
  flaggedItems,
  generatedAt,
  photoDataUris = {}
}: BuildIssuesPdfHtmlInput): string {
  const totalPhotos = flaggedItems.reduce(
    (sum, entry) => sum + entry.record.photos.length,
    0
  );

  const metaFields: Array<{ label: string; value: string }> = [];
  if (deliveryMeta.vin.trim()) {
    metaFields.push({ label: 'VIN', value: deliveryMeta.vin.trim() });
  }
  if (deliveryMeta.deliveryDate.trim()) {
    metaFields.push({
      label: 'Delivery Date',
      value: deliveryMeta.deliveryDate.trim()
    });
  }
  if (deliveryMeta.deliveryAddress.trim()) {
    metaFields.push({
      label: 'Delivery Location',
      value: deliveryMeta.deliveryAddress.trim()
    });
  }
  if (deliveryMeta.vehicleConfig.trim()) {
    metaFields.push({
      label: 'Configuration',
      value: deliveryMeta.vehicleConfig.trim()
    });
  }

  const metaHtml =
    metaFields.length > 0
      ? `<div class="meta-grid">${metaFields
          .map(
            (field) =>
              `<div class="meta-item"><div class="meta-label">${escapeHtml(field.label)}</div><div class="meta-value">${escapeHtml(field.value)}</div></div>`
          )
          .join('')}</div>`
      : '';

  const grouped = new Map<string, FlaggedItemEntry[]>();
  for (const entry of flaggedItems) {
    const existing = grouped.get(entry.sectionTitle) ?? [];
    existing.push(entry);
    grouped.set(entry.sectionTitle, existing);
  }

  const bodyHtml =
    flaggedItems.length === 0
      ? `<div class="empty-box">No issues flagged during delivery inspection.</div>`
      : Array.from(grouped.entries())
          .map(([sectionTitle, entries]) => {
            const cardsHtml = entries
              .map((entry) => {
                const noteText = entry.record.note.trim();
                const noteHtml = noteText
                  ? `<div class="issue-note">${escapeHtml(noteText).replace(/\n/g, '<br />')}</div>`
                  : `<div class="issue-note empty">No additional notes recorded.</div>`;

                const embeddedPhotos = entry.record.photos
                  .map((photo) => {
                    const dataUri = photoDataUris[photo.id];
                    if (!dataUri) return '';
                    return `<figure class="photo-card"><img src="${escapeHtml(dataUri)}" alt="${escapeHtml(entry.item.title)}" /></figure>`;
                  })
                  .filter(Boolean)
                  .join('');

                const omittedCount =
                  entry.record.photos.length -
                  entry.record.photos.filter((p) => Boolean(photoDataUris[p.id])).length;

                const photosBlock =
                  embeddedPhotos || omittedCount > 0
                    ? `<div class="photo-section">${embeddedPhotos ? `<div class="photo-grid">${embeddedPhotos}</div>` : ''}${
                        omittedCount > 0
                          ? `<div class="photo-note">${omittedCount} local photo${omittedCount === 1 ? '' : 's'} attached on device (unavailable for embedding).</div>`
                          : ''
                      }</div>`
                    : '';

                return `
                  <div class="issue-card">
                    <div class="issue-header">
                      <span class="issue-badge">ISSUE</span>
                      <span class="issue-title">${escapeHtml(entry.item.title)}</span>
                      <span class="issue-id">${escapeHtml(entry.item.id)}</span>
                    </div>
                    ${noteHtml}
                    ${photosBlock}
                  </div>
                `;
              })
              .join('');

            return `
              <section class="section-block">
                <h2 class="section-title">${escapeHtml(sectionTitle)}</h2>
                ${cardsHtml}
              </section>
            `;
          })
          .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Rivian R2 Delivery Issues Report</title>
  <style>
    @page {
      margin: 16mm;
    }
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #18201C;
      background: #FFFFFF;
      font-size: 12.5px;
      line-height: 1.45;
    }
    .accent-bar {
      height: 5px;
      background: #B31B25;
      border-radius: 3px;
      margin-bottom: 14px;
    }
    .report-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      border-bottom: 1.5px solid #E2E0D8;
      padding-bottom: 12px;
      margin-bottom: 14px;
    }
    .brand {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1.8px;
      color: #B31B25;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    h1 {
      margin: 0;
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.3px;
      color: #18201C;
    }
    .generated {
      font-size: 11px;
      color: #6F7A73;
      text-align: right;
      white-space: nowrap;
    }
    .summary-strip {
      display: inline-block;
      background: #FCEBE8;
      color: #9E1821;
      border: 1px solid #E7B7AF;
      border-radius: 999px;
      padding: 4px 12px;
      font-size: 11.5px;
      font-weight: 700;
      margin-bottom: 14px;
    }
    .meta-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      background: #F4F3EE;
      border: 1px solid #E2E0D8;
      border-radius: 10px;
      padding: 10px 14px;
      margin-bottom: 16px;
    }
    .meta-item {
      min-width: 140px;
    }
    .meta-label {
      font-size: 9.5px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.7px;
      color: #6F7A73;
    }
    .meta-value {
      font-size: 12.5px;
      font-weight: 700;
      color: #18201C;
      margin-top: 1px;
    }
    .section-block {
      margin-bottom: 18px;
    }
    .section-title {
      margin: 0 0 8px 0;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.8px;
      color: #1E4D3B;
      text-transform: uppercase;
      border-bottom: 1px solid #E2E0D8;
      padding-bottom: 4px;
    }
    .issue-card {
      border: 1px solid #E7B7AF;
      background: #FFFDFC;
      border-radius: 10px;
      padding: 10px 12px;
      margin-bottom: 10px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .issue-header {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin-bottom: 5px;
    }
    .issue-badge {
      background: #B31B25;
      color: #FFFFFF;
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 0.5px;
      padding: 2px 6px;
      border-radius: 4px;
      flex-shrink: 0;
    }
    .issue-title {
      font-size: 13.5px;
      font-weight: 700;
      color: #18201C;
      flex: 1;
    }
    .issue-id {
      font-size: 10px;
      font-weight: 600;
      color: #6F7A73;
      flex-shrink: 0;
    }
    .issue-note {
      font-size: 12px;
      color: #36413B;
      padding-left: 2px;
    }
    .issue-note.empty {
      color: #828E87;
      font-style: italic;
    }
    .photo-section {
      margin-top: 8px;
    }
    .photo-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .photo-card {
      margin: 0;
      border: 1px solid #E2E0D8;
      border-radius: 6px;
      overflow: hidden;
      width: 155px;
      height: 116px;
      background: #F4F3EE;
    }
    .photo-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .photo-note {
      font-size: 10.5px;
      color: #6F7A73;
      margin-top: 4px;
      font-style: italic;
    }
    .empty-box {
      background: #E3EFE9;
      border: 1px solid #C2D9CE;
      border-radius: 10px;
      padding: 18px;
      color: #1E4D3B;
      font-weight: 700;
      text-align: center;
    }
    footer {
      margin-top: 22px;
      padding-top: 10px;
      border-top: 1px solid #E2E0D8;
      font-size: 10px;
      color: #6F7A73;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="accent-bar"></div>
  <header class="report-header">
    <div>
      <div class="brand">RedBrick Software</div>
      <h1>Rivian R2 Delivery Issues Report</h1>
    </div>
    <div class="generated">Generated<br />${escapeHtml(generatedAt)}</div>
  </header>

  <div class="summary-strip">
    ${flaggedItems.length} Flagged Issue${flaggedItems.length === 1 ? '' : 's'} &bull; ${totalPhotos} Local Photo${totalPhotos === 1 ? '' : 's'}
  </div>

  ${metaHtml}
  ${bodyHtml}

  <footer>
    <span>Rivian Delivery Checklist &bull; com.redbricksoftware.riviandelivery</span>
    <span>Generated locally on device &bull; No cloud sync</span>
  </footer>
</body>
</html>`;
}
