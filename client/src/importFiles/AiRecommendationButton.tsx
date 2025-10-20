import { useChatCompletionMutation } from "../aiHooks";
import { z } from "zod";

const musicMetadataSchema = z.object({
  artist: z.string(),
  recording: z.string(),
});

export const AiRecommendationButton = ({
  filePath,
  onRecommendation,
}: {
  filePath: string;
  onRecommendation: (artist: string, recording: string) => void;
}) => {
  const completionMutation = useChatCompletionMutation();

  const handleGetRecommendation = async () => {
    const res = await completionMutation.mutateAsync({
      model: "gpt-oss-20b",
      messages: [
        {
          role: "system",
          content:
            "You are a music metadata expert. Given a file path, extract the artist name and song/recording name. Respond with a JSON object with 'artist' and 'recording' fields.",
        },
        {
          role: "user",
          content: `Extract the artist and recording name from this file path: ${filePath}`,
        },
      ],
      response_format: {
        type: "json_object",
      },
    });
    const content = res.choices[0]?.message?.content;
    console.log(content);
    const parsed = musicMetadataSchema.parse(JSON.parse(content));
    onRecommendation(parsed.artist, parsed.recording);
  };

  return (
    <button
      onClick={handleGetRecommendation}
      disabled={completionMutation.isPending}
      className="px-3 py-1 text-sm bg-purple-500 text-white rounded hover:bg-purple-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      title="Get AI recommendation"
    >
      {completionMutation.isPending ? "Thinking..." : "AI Suggest"}
    </button>
  );
};
