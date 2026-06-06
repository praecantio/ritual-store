import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// Supabase client (server-side)
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

// Telegram config
const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID

export async function POST(req) {
  try {
    const body = await req.json()

    const { name, phone, cart, total } = body

    // VALIDATION
    if (!name || !phone || !Array.isArray(cart) || cart.length === 0) {
      return NextResponse.json(
        { error: 'Invalid data' },
        { status: 400 }
      )
    }

    // SAVE TO SUPABASE
    const { error: dbError } = await supabase
      .from('orders')
      .insert([
        {
          customer_name: name,
          customer_phone: phone,
          items: cart,
          total,
        },
      ])

    if (dbError) {
      console.log('Supabase error:', dbError)
    }

    // FORMAT TELEGRAM MESSAGE
    const itemsText = cart
      .map((item) => {
        return (
          `• ${item.name} x${item.quantity}\n` +
          `  Размер: ${item.selectedSize || '-'}\n` +
          `  Цвет: ${item.selectedColor || '-'}`
        )
      })
      .join('\n\n')

    const message =
      `🆕 НОВЫЙ ЗАКАЗ\n\n` +
      `👤 Имя: ${name}\n` +
      `📞 Телефон: ${phone}\n\n` +
      `📦 Товары:\n${itemsText}\n\n` +
      `💰 ИТОГО: ${total} ₽`

    // SEND TELEGRAM
    await fetch(
      `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: message,
        }),
      }
    )

    return NextResponse.json({ success: true })

  } catch (error) {
    console.log('API ERROR:', error)

    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    )
  }
}