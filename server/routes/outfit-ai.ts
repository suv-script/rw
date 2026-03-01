import { RequestHandler } from "express";

interface OutfitAIRequest {
  message: string;
  conversationHistory?: Array<{ role: string; content: string }>;
}

interface OutfitAIResponse {
  message: string;
  suggestions?: Array<{
    description: string;
    items: string[];
    occasion: string;
    ecoScore: number;
  }>;
}

export const handleOutfitAI: RequestHandler = async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body as OutfitAIRequest;

    if (!message) {
      res.status(400).json({ error: "Message is required" });
      return;
    }

    // Simulated AI responses - in production, use OpenAI/Claude API
    const response: OutfitAIResponse = generateOutfitSuggestion(
      message,
      conversationHistory
    );

    res.json(response);
  } catch (error) {
    console.error("Error in outfit AI:", error);
    res.status(500).json({ error: "Failed to generate outfit suggestion" });
  }
};

function generateOutfitSuggestion(
  message: string,
  _conversationHistory: Array<{ role: string; content: string }>
): OutfitAIResponse {
  const lowerMessage = message.toLowerCase();

  // Define response templates based on message patterns
  if (
    lowerMessage.includes("casual") ||
    lowerMessage.includes("everyday") ||
    lowerMessage.includes("comfortable")
  ) {
    return {
      message:
        "Great! I'd recommend a casual outfit perfect for everyday wear. Here's what I suggest:",
      suggestions: [
        {
          description: "Minimalist Casual Look",
          items: [
            "Cream Knit Sweater",
            "Black Jeans",
            "White Sneakers",
            "Canvas Tote Bag",
          ],
          occasion: "Casual hangout",
          ecoScore: 88,
        },
        {
          description: "Cottagecore Vibes",
          items: [
            "Linen Shirt Dress",
            "Vintage Denim Jacket",
            "Ankle Boots",
            "Woven Belt",
          ],
          occasion: "Casual outdoor",
          ecoScore: 92,
        },
      ],
    };
  }

  if (
    lowerMessage.includes("date") ||
    lowerMessage.includes("special") ||
    lowerMessage.includes("elegant")
  ) {
    return {
      message:
        "Perfect! Let me suggest some elegant outfits for a special occasion:",
      suggestions: [
        {
          description: "Date Night Chic",
          items: [
            "Black Midi Skirt",
            "Silk Blouse",
            "Vintage Cardigan",
            "Heels",
          ],
          occasion: "Date night",
          ecoScore: 90,
        },
      ],
    };
  }

  if (
    lowerMessage.includes("work") ||
    lowerMessage.includes("office") ||
    lowerMessage.includes("professional")
  ) {
    return {
      message:
        "I've got some professional looks that will make you stand out at work:",
      suggestions: [
        {
          description: "Business Casual",
          items: [
            "Linen Shirt Dress",
            "Blazer",
            "Loafers",
            "Structured Bag",
          ],
          occasion: "Work meeting",
          ecoScore: 89,
        },
      ],
    };
  }

  if (
    lowerMessage.includes("summer") ||
    lowerMessage.includes("warm") ||
    lowerMessage.includes("beach")
  ) {
    return {
      message:
        "Summer is the perfect time to refresh your wardrobe. Here are my top suggestions:",
      suggestions: [
        {
          description: "Summer Fresh Look",
          items: [
            "Linen Shirt",
            "Shorts",
            "Sandals",
            "Sun Hat",
            "Cotton Bag",
          ],
          occasion: "Summer outing",
          ecoScore: 94,
        },
      ],
    };
  }

  // Default response
  return {
    message:
      "I'd love to help you create the perfect outfit! Tell me more about:\n\n• What's the occasion? (casual, work, date night, special event)\n• What season or weather?\n• What's your style preference? (minimalist, cottagecore, vintage, trendy)\n• Any colors or items you want to feature?\n\nThis will help me give you personalized suggestions! 🌟",
  };
}
