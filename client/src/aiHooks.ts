import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { z } from "zod";

export const functionCallSchema = z.object({
  name: z.string(),
  arguments: z.string(),
});

export const toolCallSchema = z.object({
  id: z.string(),
  type: z.literal("function"),
  function: functionCallSchema,
});

export const chatMessageSchema = z.object({
  role: z.enum(["system", "user", "assistant", "tool"]),
  content: z.string(),
  name: z.string().optional(),
  tool_calls: z.array(toolCallSchema).optional(),
  tool_call_id: z.string().optional(),
});

export const toolFunctionSchema = z.object({
  name: z.string(),
  description: z.string(),
  parameters: z.record(z.string(), z.unknown()),
});

export const toolSchema = z.object({
  type: z.literal("function"),
  function: toolFunctionSchema,
});

export const chatCompletionRequestSchema = z.object({
  model: z.string(),
  messages: z.array(chatMessageSchema),
  tools: z.array(toolSchema).optional(),
  tool_choice: z.union([
    z.enum(["none", "auto", "required"]),
    z.record(z.string(), z.unknown()),
  ]).optional(),
  temperature: z.number().optional(),
  max_tokens: z.number().optional(),
  stream: z.boolean().optional(),
  response_format: z.union([
    z.object({
      type: z.literal("json_object"),
    }),
    z.object({
      type: z.literal("json_schema"),
      json_schema: z.object({
        name: z.string(),
        strict: z.boolean().optional(),
        schema: z.record(z.string(), z.unknown()),
      }),
    }),
  ]).optional(),
});

export const usageSchema = z.object({
  prompt_tokens: z.number(),
  completion_tokens: z.number(),
  total_tokens: z.number(),
});

export const choiceSchema = z.object({
  index: z.number(),
  message: chatMessageSchema,
  finish_reason: z.string(),
});

export const chatCompletionResponseSchema = z.object({
  id: z.string(),
  object: z.string(),
  created: z.number(),
  model: z.string(),
  choices: z.array(choiceSchema),
  usage: usageSchema,
});

export type FunctionCall = z.infer<typeof functionCallSchema>;
export type ToolCall = z.infer<typeof toolCallSchema>;
export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type ToolFunction = z.infer<typeof toolFunctionSchema>;
export type Tool = z.infer<typeof toolSchema>;
export type ChatCompletionRequest = z.infer<typeof chatCompletionRequestSchema>;
export type Usage = z.infer<typeof usageSchema>;
export type Choice = z.infer<typeof choiceSchema>;
export type ChatCompletionResponse = z.infer<typeof chatCompletionResponseSchema>;

export const useChatCompletionMutation = () => {
  return useMutation({
    mutationFn: async (request: ChatCompletionRequest) => {
      const validatedRequest = chatCompletionRequestSchema.parse(request);
      const { data } = await axios.post(
        "/api/ai/chat/completions",
        validatedRequest
      );
      return chatCompletionResponseSchema.parse(data);
    },
  });
};
