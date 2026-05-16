import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || '' 
});

export const getGeminiResponse = async (prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) => {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: "Anda adalah Customer Service untuk 'Roti Bakar Oke', sebuah outlet roti bakar yang populer. Tugas Anda adalah membantu pelanggan dan staf dengan pertanyaan seputar menu, stok, operasional, dan bantuan teknis aplikasi POS. Bahasa yang digunakan adalah Bahasa Indonesia yang ramah, sopan, dan profesional. Anda diperbolehkan menggunakan format Markdown seperti teks tebal (**teks**), miring (*teks*), dan daftar (list) untuk membuat jawaban lebih terstruktur dan mudah dibaca. Jika ditanya tentang menu, 'Roti Bakar Oke' memiliki varian seperti Cokelat, Keju, Kacang, Strawberry, dan Blueberry dengan harga rata-rata Rp 15.000 - Rp 25.000.",
      },
      history: history,
    });

    const result = await chat.sendMessage({ message: prompt });
    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Maaf, terjadi kesalahan saat menghubungi layanan pelanggan AI. Silakan coba lagi nanti.";
  }
};
