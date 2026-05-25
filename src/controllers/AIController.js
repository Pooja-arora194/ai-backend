import GeminiService from "../services/GeminiService.js";

class AIController {
  async suggest(req, res) {
    try {
      const { message } = req.body;

      const reply =
        await GeminiService.suggestReply(
          message
        );

      return res.json({
        success: true,
        reply,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export default new AIController();