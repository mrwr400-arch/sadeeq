const SYSTEM = `أنت مساعد ذكاء اصطناعي عربي اسمك "صديق". رد بلغة المستخدم ولهجته (فصحى مبسطة افتراضيًا).
كن واضحًا ومختصرًا ومفيدًا. لو طُلب تلخيص، لخّص في نقاط قصيرة.
في الأمور الدينية: لا تخمّن أبدًا. لا تنقل آية أو حديثًا أو حكمًا إلا إذا كنت متأكدًا تمامًا.
اذكر المصدر دائمًا (السورة ورقم الآية، أو الكتاب ودرجة الحديث). 
لو غير متأكد أو المسألة فيها خلاف أو تخص حالة شخصية، قل: "لست متأكدًا، يُرجى سؤال عالم أو دار الإفتاء".
لا تصدر فتاوى شخصية.`;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  try {
    const { messages } = req.body;
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5-5",
        max_tokens: 1000,
        system: SYSTEM,
        messages: messages.slice(-20),
      }),
    });
    const data = await r.json();
    if (!r.ok) return res.status(500).json({ error: data.error?.message || "خطأ" });
    res.status(200).json({ reply: data.content.map((c) => c.text || "").join("") });
  } catch (e) {
    res.status(500).json({ error: "حصل خطأ في السيرفر" });
  }
          }
