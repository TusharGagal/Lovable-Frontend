import { useState } from "react";
import "./App.css";
import { getChatResponse } from "./api/chat";
import { WelcomeScreen } from "./components/welcomeScreen";

function App() {
  const [response, setResponse] = useState("");
  async function handleWelcomeSubmit(prompt: string) {
    setResponse("Generating response...");
    const result = await getChatResponse(prompt);
    setResponse(result);
    // console.log("Chat Response:", result);
  }

  return (
    <div>
      <WelcomeScreen onSubmit={handleWelcomeSubmit} response={response} />
    </div>
  );
}

export default App;
