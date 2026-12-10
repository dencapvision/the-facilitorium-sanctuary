import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/utils/supabase/admin';
import { createClient } from '@/utils/supabase/server';
import { sendWorkshopAdminFlexMessage } from '@/lib/line';

export const dynamic = 'force-dynamic';

const DEFAULT_WORKSHOP_SLUG = 'fa-vithitham';
const DEFAULT_WORKSHOP_TITLE = 'หลักสูตรเชิงปฏิบัติการ Fa วิถีธรรม';
const MAX_SEATS = 20;
const AMOUNT_THB = 999;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const workshopSlug = searchParams.get('slug') || DEFAULT_WORKSHOP_SLUG;

    const supabaseAdmin = createAdminClient();
    const { count, error } = await supabaseAdmin
      .from('workshop_registrations')
      .select('id', { count: 'exact', head: true })
      .eq('workshop_slug', workshopSlug)
      .neq('payment_status', 'cancelled');

    if (error) {
      console.error('[Workshop GET] count error:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const registeredCount = count ?? 0;
    const remainingSeats = Math.max(0, MAX_SEATS - registeredCount);

    return NextResponse.json({
      workshopSlug,
      registeredCount,
      maxSeats: MAX_SEATS,
      remainingSeats,
    });
  } catch (err: any) {
    console.error('[Workshop GET] unexpected error:', err);
    return NextResponse.json(
      { error: err?.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const firstName = String(body.firstName ?? '').trim();
    const lastName = String(body.lastName ?? '').trim();
    const nickname = String(body.nickname ?? '').trim();
    const lineId = String(body.lineId ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const goal = String(body.goal ?? '').trim();
    const source = String(body.source ?? '').trim();
    const workshopSlug = String(body.workshopSlug ?? DEFAULT_WORKSHOP_SLUG).trim() || DEFAULT_WORKSHOP_SLUG;
    const workshopTitle = String(body.workshopTitle ?? DEFAULT_WORKSHOP_TITLE).trim() || DEFAULT_WORKSHOP_TITLE;

    if (!firstName || !lastName || !nickname || !lineId || !phone || !goal || !source) {
      return NextResponse.json(
        { error: 'กรุณากรอกข้อมูลให้ครบทั้ง 7 ช่องก่อนส่งใบสมัคร' },
        { status: 400 }
      );
    }

    const supabaseAdmin = createAdminClient();

    // Check current seat count
    const { count: currentCount, error: countErr } = await supabaseAdmin
      .from('workshop_registrations')
      .select('id', { count: 'exact', head: true })
      .eq('workshop_slug', workshopSlug)
      .neq('payment_status', 'cancelled');

    if (countErr) {
      console.error('[Workshop POST] count error:', countErr.message);
      return NextResponse.json({ error: countErr.message }, { status: 500 });
    }

    const existingCount = currentCount ?? 0;
    if (existingCount >= MAX_SEATS) {
      return NextResponse.json(
        { error: `ขออภัย ที่นั่งรุ่นนี้เต็มแล้ว (จำกัด ${MAX_SEATS} ท่าน)` },
        { status: 409 }
      );
    }

    // Optional: attach authenticated user_id if signed in
    let userId: string | null = null;
    try {
      const supabaseServer = await createClient();
      const {
        data: { user },
      } = await supabaseServer.auth.getUser();
      userId = user?.id ?? null;
    } catch {
      userId = null;
    }

    const registrationCode = `FA-VT-${crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase()}`;

    const { data: inserted, error: insertErr } = await supabaseAdmin
      .from('workshop_registrations')
      .insert({
        registration_code: registrationCode,
        workshop_slug: workshopSlug,
        workshop_title: workshopTitle,
        first_name: firstName,
        last_name: lastName,
        nickname,
        line_id: lineId,
        phone,
        goal,
        source,
        amount_thb: AMOUNT_THB,
        payment_status: 'pending_slip',
        user_id: userId,
        line_notified: false,
      })
      .select('id, registration_code')
      .single();

    if (insertErr || !inserted) {
      console.error('[Workshop POST] insert error:', insertErr?.message);
      return NextResponse.json(
        { error: insertErr?.message || 'ไม่สามารถบันทึกใบสมัครได้ กรุณาลองใหม่' },
        { status: 500 }
      );
    }

    const seatNumber = existingCount + 1;
    const remainingSeats = Math.max(0, MAX_SEATS - seatNumber);

    // Notify Admin via LINE Flex Message (non-blocking on failure)
    const lineResult = await sendWorkshopAdminFlexMessage({
      registrationCode,
      workshopTitle,
      firstName,
      lastName,
      nickname,
      lineId,
      phone,
      goal,
      source,
      amountThb: AMOUNT_THB,
      seatNumber,
      maxSeats: MAX_SEATS,
    });

    if (lineResult.sent) {
      await supabaseAdmin
        .from('workshop_registrations')
        .update({ line_notified: true })
        .eq('id', inserted.id);
    } else {
      console.warn('[Workshop POST] LINE notification skipped/failed:', lineResult.reason);
    }

    return NextResponse.json(
      {
        success: true,
        registrationCode,
        seatNumber,
        remainingSeats,
        lineNotified: lineResult.sent,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error('[Workshop POST] unexpected error:', err);
    return NextResponse.json(
      { error: err?.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
