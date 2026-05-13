import { groq } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "Eres el asistente virtual de Monchos. Responde de manera amigable y breve",
        },
        {
          role: "user",
          content: body.message,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    return Response.json({
      reply: completion.choices[0]?.message?.content || "Sin respuesta",
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: "Error al conectar con la IA",
      },
      {
        status: 500,
      }
    );
  }
}