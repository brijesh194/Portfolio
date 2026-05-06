import { useEffect, useState } from "react";
import "../styles/codecard.css";

const codeText = `
const coder = {
  name: 'Abu Said',
  skills: ['React', 'NextJS', 'Redux', 'Express', 'MongoDB'],
  hardWorker: true,
  quickLearner: true,
  problemSolver: true,
  hireable: function () {
    return (
      this.hardWorker &&
      this.problemSolver &&
      this.skills.length >= 5
    );
  }
};
`;

export default function CodeCard() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < codeText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + codeText[index]);
        setIndex(index + 1);
      }, 35); // typing speed

      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <div className="code-card">
      <div className="window">
        <span className="red"></span>
        <span className="yellow"></span>
        <span className="green"></span>
      </div>

      <pre>
        <code>
          {text}
          <span className="cursor">|</span>
        </code>
      </pre>
    </div>
  );
}
