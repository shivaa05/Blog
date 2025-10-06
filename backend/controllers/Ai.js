import { ChatGroq } from "@langchain/groq";
import { PromptTemplate } from "@langchain/core/prompts";

const model = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  temperature: 0.7, // increase creativity
});

export const aiCall = async (req, res) => {
  try {
    const { idea } = req.body;
    console.log("object")
    console.log("object: ",idea)

    if (!idea) {
      return res
        .status(400)
        .json({ success: false, message: "Blog idea is required" });
    }

    // Prompt Template
    const template = `
You are a professional blog writer.

The user will provide a blog idea.
Your task:
1. Generate a detailed blog with all points covered based on the idea of user.
2. Do not add special characters like heading, new line etc.
3. instead of '\n' use "<br/> <br/>"
4. Output must be in **plain text** with headings and paragraphs, no JSON, no lists.

Blog Idea: {idea}

Now generate the blog content:
`;

    const blogPrompt = new PromptTemplate({
      template,
      inputVariables: ["idea"],
    });

    // Format prompt
    const formatted = await blogPrompt.format({ idea });

    // Call model
    const response = await model.invoke(formatted);

    // Return plain text response directly
    const formattedContent = response.content.replace(/\n/g, "<br/>");

    console.log(formattedContent)
    return res.json({
      success: true,
      content: formattedContent,
    });
  } catch (error) {
    console.error("AI Call Error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};
