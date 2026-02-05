import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.analyze.create.path, async (req, res) => {
    try {
      const { resumeText } = api.analyze.create.input.parse(req.body);

      const prompt = `
        You are an expert resume analyzer. Analyze the following resume text and provide a detailed critique.
        Return the response in the following JSON format ONLY:
        {
          "score": number (0-100),
          "strengths": string[],
          "weaknesses": string[],
          "suggestions": string[],
          "keywords": string[]
        }

        Resume Text:
        ${resumeText}
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const analysisContent = response.choices[0].message.content;
      if (!analysisContent) {
        throw new Error("No analysis content returned from AI");
      }

      let analysisJson;
      try {
        analysisJson = JSON.parse(analysisContent);
      } catch (e) {
        throw new Error("Failed to parse AI response as JSON");
      }

      const analysis = await storage.createAnalysis({
        resumeText,
        analysisJson,
      });

      res.status(200).json(analysis);
    } catch (err) {
      console.error("Analysis error:", err);
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
        });
      }
      res.status(500).json({ message: "Failed to analyze resume" });
    }
  });

  app.get(api.analyze.get.path, async (req, res) => {
    try {
      const analysis = await storage.getAnalysis(Number(req.params.id));
      if (!analysis) {
        return res.status(404).json({ message: 'Analysis not found' });
      }
      res.json(analysis);
    } catch (err) {
      console.error("Get analysis error:", err);
      res.status(500).json({ message: "Failed to retrieve analysis" });
    }
  });

  return httpServer;
}
