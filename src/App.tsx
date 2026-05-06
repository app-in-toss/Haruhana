import { useEffect } from "react";
import "./App.css";

function App() {
  useEffect(() => {
    fetch(
      "https://apps-in-toss-api.toss.im/api-partner/v1/apps-in-toss/user/oauth2/generate-token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
      .then(async (res) => {
        console.log("status:", res.status);
        const data = await res.json();
        console.log("data:", data);
      })
      .catch((err) => {
        console.error("error:", err);
      });
  }, []);

  return <div>check console</div>;
}

export default App;
