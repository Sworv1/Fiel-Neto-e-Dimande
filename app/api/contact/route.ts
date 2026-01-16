import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { nome, email, telefone, mensagem } = body

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Fiel Neto e Dimande <onboarding@resend.dev>",
        to: ["fieldimande.pt@gmail.com"],
        subject: `Novo Pedido de Orçamento - ${nome}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
            <div style="background-color: #000; padding: 30px; text-align: center; border-bottom: 4px solid #D4AF37;">
              <h1 style="color: #D4AF37; margin: 0; font-size: 24px;">Novo Pedido de Orçamento</h1>
            </div>
            
            <div style="background-color: #fff; padding: 30px; margin-top: 20px; border-radius: 8px;">
              <h2 style="color: #333; margin-top: 0;">Informações do Cliente</h2>
              
              <div style="margin: 20px 0; padding: 15px; background-color: #f5f5f5; border-left: 3px solid #D4AF37;">
                <p style="margin: 5px 0;"><strong style="color: #D4AF37;">Nome:</strong> ${nome}</p>
                <p style="margin: 5px 0;"><strong style="color: #D4AF37;">Email:</strong> <a href="mailto:${email}" style="color: #333;">${email}</a></p>
                <p style="margin: 5px 0;"><strong style="color: #D4AF37;">Telefone:</strong> <a href="tel:${telefone}" style="color: #333;">${telefone}</a></p>
              </div>
              
              <h3 style="color: #333; margin-top: 30px;">Mensagem:</h3>
              <div style="padding: 20px; background-color: #f9f9f9; border-radius: 5px; line-height: 1.6;">
                ${mensagem.replace(/\n/g, "<br>")}
              </div>
            </div>
            
            <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
              <p>Este email foi enviado através do formulário de contacto do website Fiel Neto e Dimande</p>
              <p style="color: #D4AF37;">© 2026 Fiel Neto e Dimande - Construções e Remodelações</p>
            </div>
          </div>
        `,
      }),
    })

    if (!response.ok) {
      throw new Error("Failed to send email")
    }

    return NextResponse.json({ success: true, message: "Email enviado com sucesso!" })
  } catch (error) {
    console.error("Error sending email:", error)
    return NextResponse.json({ success: false, message: "Erro ao enviar email" }, { status: 500 })
  }
}
