import { describe, expect, it } from 'vitest';
import {
  buildIssuesPdfFilename,
  buildIssuesPdfHtml,
  escapeHtml
} from '../src/logic/issuesPdfHtml';
import type { FlaggedItemEntry } from '../src/types';

const now = '2026-12-28T18:00:00.000Z';

const sampleFlagged: FlaggedItemEntry[] = [
  {
    sectionId: 'before',
    sectionTitle: 'BEFORE ACCEPTING DELIVERY',
    item: {
      id: 'before-02',
      sectionId: 'before',
      title: 'Make sure you received your key cards and key fob if included',
      referenceHint: 'Key cards and fob'
    },
    record: {
      status: 'issue',
      note: 'Only 1 key card <missing 2nd> & "fob"\nAsk delivery guide',
      photos: [
        { id: 'photo-1', uri: 'file:///local/photo-1.jpg', createdAt: now },
        { id: 'photo-2', uri: 'file:///local/photo-2.jpg', createdAt: now }
      ],
      updatedAt: now
    }
  },
  {
    sectionId: 'exterior',
    sectionTitle: 'EXTERIOR',
    item: {
      id: 'exterior-03',
      sectionId: 'exterior',
      title: 'Check panel alignment and panel gaps',
      referenceHint: 'Seam spacing'
    },
    record: {
      status: 'issue',
      note: '',
      photos: [],
      updatedAt: now
    }
  }
];

describe('issuesPdfHtml', () => {
  it('escapes HTML special characters safely', () => {
    expect(escapeHtml('<script>"a" & \'b\'</script>')).toBe(
      '&lt;script&gt;&quot;a&quot; &amp; &#39;b&#39;&lt;/script&gt;'
    );
  });

  it('builds a clean PDF filename with or without VIN', () => {
    const date = new Date(2026, 11, 28); // Dec 28, 2026 local
    expect(
      buildIssuesPdfFilename(
        { vin: '7PDSGABL1RN-000123', deliveryDate: '', deliveryAddress: '', vehicleConfig: '' },
        date
      )
    ).toBe('Rivian-R2-Issues-000123-2026-12-28.pdf');

    expect(
      buildIssuesPdfFilename(
        { vin: '', deliveryDate: '', deliveryAddress: '', vehicleConfig: '' },
        date
      )
    ).toBe('Rivian-R2-Issues-2026-12-28.pdf');
  });

  it('renders grouped issues, escaped notes, vehicle meta, and embedded photos', () => {
    const html = buildIssuesPdfHtml({
      deliveryMeta: {
        vin: '7PDSGABL1RN000123',
        deliveryDate: '2026-12-28',
        deliveryAddress: '100 N Rivian Motorway, Normal, IL',
        vehicleConfig: 'R2 Dual Motor <Forest>'
      },
      flaggedItems: sampleFlagged,
      generatedAt: 'Dec 28, 2026, 6:55 PM',
      photoDataUris: {
        'photo-1': 'data:image/jpeg;base64,AAAA'
      }
    });

    expect(html).toContain('Rivian R2 Delivery Issues Report');
    expect(html).toContain('2 Flagged Issues');
    expect(html).toContain('2 Local Photos');
    expect(html).toContain('7PDSGABL1RN000123');
    expect(html).toContain('100 N Rivian Motorway, Normal, IL');
    expect(html).toContain('R2 Dual Motor &lt;Forest&gt;');
    expect(html).toContain('BEFORE ACCEPTING DELIVERY');
    expect(html).toContain('EXTERIOR');
    expect(html).toContain('Only 1 key card &lt;missing 2nd&gt; &amp; &quot;fob&quot;<br />Ask delivery guide');
    expect(html).toContain('No additional notes recorded.');
    expect(html).toContain('<img src="data:image/jpeg;base64,AAAA"');
    expect(html).toContain('1 local photo attached on device');
    expect(html).toContain('No cloud sync');
  });

  it('handles an empty flagged list gracefully', () => {
    const html = buildIssuesPdfHtml({
      deliveryMeta: { vin: '', deliveryDate: '', deliveryAddress: '', vehicleConfig: '' },
      flaggedItems: [],
      generatedAt: 'Dec 28, 2026, 6:55 PM'
    });
    expect(html).toContain('0 Flagged Issues');
    expect(html).toContain('No issues flagged during delivery inspection.');
  });
});
