import { createAdminClient } from '@/utils/supabase/admin';

const LINE_PUSH_API = 'https://api.line.me/v2/bot/message/push';

/**
 * Send a LINE Flex Message to a specific user.
 * Requires LINE_CHANNEL_ACCESS_TOKEN env var (LINE Messaging API channel).
 */
export async function sendLineWelcomeMessage(
  lineUserId: string,
  name: string,
  expiryDate: string
): Promise<boolean> {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) {
    console.warn('LINE_CHANNEL_ACCESS_TOKEN not set — skipping LINE notification');
    return false;
  }

  const res = await fetch(LINE_PUSH_API, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      to: lineUserId,
      messages: [buildWelcomeFlex(name, expiryDate)],
    }),
  });

  if (!res.ok) {
    console.error('LINE push failed:', await res.text());
  }

  return res.ok;
}

/**
 * Verify incoming LINE webhook signature (Web Crypto — works on Cloudflare Workers).
 */
export async function verifyLineSignature(
  body: string,
  signature: string,
  channelSecret: string
): Promise<boolean> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(channelSecret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signed = await crypto.subtle.sign('HMAC', key, encoder.encode(body));
  const computed = btoa(String.fromCharCode(...new Uint8Array(signed)));
  return computed === signature;
}

// ──────────────────────────────────────────────
// Flex Message builder — Welcome notification
// ──────────────────────────────────────────────
function buildWelcomeFlex(name: string, expiryDate: string) {
  return {
    type: 'flex',
    altText: `ยินดีต้อนรับสู่ FA-OS คุณ ${name}! 🎉`,
    contents: {
      type: 'bubble',
      size: 'mega',
      header: {
        type: 'box',
        layout: 'vertical',
        contents: [
          {
            type: 'text',
            text: 'THE FACILITORIUM',
            color: '#C5A059',
            size: 'xs',
            weight: 'bold',
            letterspacing: '4px',
          },
          {
            type: 'text',
            text: 'FA-OS Access Granted ✓',
            color: '#FFFFFF',
            size: 'xl',
            weight: 'bold',
            margin: 'sm',
          },
          {
            type: 'text',
            text: 'Facilitation Operating System',
            color: 'rgba(255,255,255,0.5)',
            size: 'xxs',
            margin: 'xs',
          },
        ],
        backgroundColor: '#002366',
        paddingAll: '20px',
      },
      body: {
        type: 'box',
        layout: 'vertical',
        spacing: 'md',
        paddingAll: '20px',
        contents: [
          {
            type: 'text',
            text: `ยินดีต้อนรับ ${name}!`,
            size: 'lg',
            weight: 'bold',
            color: '#002366',
          },
          {
            type: 'text',
            text: 'สมาชิก VIP ของคุณพร้อมใช้งานแล้ว เข้าเรียน ใช้ AI Coach และ Community ได้เลย',
            size: 'sm',
            color: '#666666',
            wrap: true,
          },
          { type: 'separator', margin: 'lg', color: '#F0EEE8' },
          {
            type: 'box',
            layout: 'horizontal',
            margin: 'lg',
            contents: [
              { type: 'text', text: 'หมดอายุ', size: 'sm', color: '#999999', flex: 1 },
              { type: 'text', text: expiryDate, size: 'sm', color: '#002366', weight: 'bold', align: 'end' },
            ],
          },
          {
            type: 'box',
            layout: 'vertical',
            margin: 'lg',
            spacing: 'xs',
            contents: [
              ['📚', 'Knowledge Library — คลังวิดีโอเชิงลึก'],
              ['🤖', 'Wise Brother AI — ออกแบบ Workshop'],
              ['👥', 'Community — เครือข่ายวิทยากร'],
              ['🏆', 'Certification Track — ใบ Certificate'],
            ].map(([icon, text]) => ({
              type: 'text',
              text: `${icon}  ${text}`,
              size: 'xs',
              color: '#555555',
              wrap: true,
            })),
          },
        ],
      },
      footer: {
        type: 'box',
        layout: 'vertical',
        paddingAll: '12px',
        contents: [
          {
            type: 'button',
            action: {
              type: 'uri',
              label: 'เข้าสู่ FA-OS Dashboard',
              uri: 'https://facilitorium.denmasterfa.com/dashboard',
            },
            style: 'primary',
            color: '#002366',
            height: 'sm',
          },
        ],
      },
    },
  };
}

export interface WorkshopRegistrationPayload {
  registrationCode: string;
  workshopTitle: string;
  firstName: string;
  lastName: string;
  nickname: string;
  lineId: string;
  phone: string;
  goal: string;
  source: string;
  amountThb: number;
  seatNumber: number;
  maxSeats: number;
}

/**
 * Send a Royal Navy + Gold LINE Flex Message to Admin when a participant registers for a workshop.
 * Never throws; returns { sent, reason } for clean API logging.
 */
export async function sendWorkshopAdminFlexMessage(
  reg: WorkshopRegistrationPayload
): Promise<{ sent: boolean; reason?: string }> {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) {
    return { sent: false, reason: 'LINE_CHANNEL_ACCESS_TOKEN is not set' };
  }

  let targetUserIds: string[] = [];
  if (process.env.LINE_ADMIN_USER_ID) {
    targetUserIds = process.env.LINE_ADMIN_USER_ID.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  } else {
    try {
      const supabaseAdmin = createAdminClient();
      const { data } = await supabaseAdmin
        .from('users')
        .select('line_user_id')
        .eq('role', 'admin')
        .not('line_user_id', 'is', null);

      targetUserIds = (data ?? [])
        .map((row: { line_user_id: string | null }) => row.line_user_id)
        .filter((id): id is string => Boolean(id));
    } catch (err: any) {
      return { sent: false, reason: err?.message || 'Failed to resolve admin LINE user' };
    }
  }

  if (targetUserIds.length === 0) {
    return { sent: false, reason: 'No LINE_ADMIN_USER_ID or admin line_user_id configured' };
  }

  const flexMsg = buildWorkshopAdminFlex(reg);
  let anySent = false;
  let lastError: string | undefined;

  for (const adminLineId of targetUserIds) {
    try {
      const res = await fetch(LINE_PUSH_API, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: adminLineId,
          messages: [flexMsg],
        }),
      });

      if (res.ok) {
        anySent = true;
      } else {
        lastError = await res.text();
        console.error('[LINE Workshop Admin Push] failed:', lastError);
      }
    } catch (err: any) {
      lastError = err?.message || 'Network error calling LINE Push API';
      console.error('[LINE Workshop Admin Push] exception:', lastError);
    }
  }

  return anySent ? { sent: true } : { sent: false, reason: lastError || 'Push failed' };
}

function buildWorkshopAdminFlex(reg: WorkshopRegistrationPayload) {
  const detailRows: Array<[string, string]> = [
    ['รหัสใบสมัคร', reg.registrationCode],
    ['ชื่อ-สกุล', `${reg.firstName} ${reg.lastName} (${reg.nickname})`],
    ['ID Line', reg.lineId],
    ['เบอร์โทร', reg.phone],
    ['ที่นั่ง', `${reg.seatNumber} / ${reg.maxSeats} ท่าน`],
    ['ค่าลงทะเบียน', `${reg.amountThb.toLocaleString('th-TH')} บาท`],
    ['ทราบข่าวจาก', reg.source],
  ];

  return {
    type: 'flex',
    altText: `[สมัครใหม่ ${reg.seatNumber}/${reg.maxSeats}] ${reg.workshopTitle} - คุณ${reg.nickname} (${reg.registrationCode})`,
    contents: {
      type: 'bubble',
      size: 'mega',
      header: {
        type: 'box',
        layout: 'vertical',
        backgroundColor: '#0B1D3A',
        paddingAll: '20px',
        contents: [
          {
            type: 'text',
            text: 'THE FACILITORIUM • WORKSHOP',
            color: '#C59B38',
            size: 'xxs',
            weight: 'bold',
          },
          {
            type: 'text',
            text: reg.workshopTitle,
            color: '#FFFFFF',
            size: 'lg',
            weight: 'bold',
            margin: 'sm',
            wrap: true,
          },
          {
            type: 'text',
            text: `ผู้สมัครใหม่คนที่ ${reg.seatNumber} / ${reg.maxSeats} • รอตรวจสลิป`,
            color: '#E2E8F0',
            size: 'xs',
            margin: 'xs',
          },
        ],
      },
      body: {
        type: 'box',
        layout: 'vertical',
        spacing: 'sm',
        paddingAll: '20px',
        contents: [
          ...detailRows.map(([label, value]) => ({
            type: 'box',
            layout: 'horizontal',
            contents: [
              { type: 'text', text: label, size: 'xs', color: '#64748B', flex: 2 },
              {
                type: 'text',
                text: value,
                size: 'xs',
                color: '#0B1D3A',
                weight: 'bold',
                align: 'end',
                flex: 3,
                wrap: true,
              },
            ],
          })),
          { type: 'separator', margin: 'md', color: '#E2E8F0' },
          {
            type: 'text',
            text: 'เป้าหมายในการเข้าร่วม:',
            size: 'xs',
            weight: 'bold',
            color: '#0B1D3A',
            margin: 'md',
          },
          {
            type: 'text',
            text: reg.goal,
            size: 'xs',
            color: '#334155',
            wrap: true,
          },
        ],
      },
      footer: {
        type: 'box',
        layout: 'vertical',
        paddingAll: '12px',
        contents: [
          {
            type: 'text',
            text: `FA-OS Workshop Registration • ${new Date().toLocaleString('th-TH', { timeZone: 'Asia/Bangkok' })}`,
            size: 'xxs',
            color: '#94A3B8',
            align: 'center',
          },
        ],
      },
    },
  };
}
