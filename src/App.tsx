import { useState } from "react";
import { questions, type Question } from "./constants";

const App = () => {
  const [answered, setAnswered] = useState<
    (Question & { answer: number; id: number })[]
  >([]);
  console.log(answered);
  return (
    <div>
      {questions.map((q, id) => {
        return (
          <>
            <h2>
              Q.{id + 1} {q.text}
            </h2>
            <div>
              <button
                onClick={() => {
                  setAnswered((prev) => {
                    return [...prev, { ...q, answer: 1, id }];
                  });
                }}
              >
                まったく当てはまらない
              </button>
              <button onClick={() => {}}>あまりあてはまらない</button>
              <button onClick={() => {}}>どちらともいえない</button>
              <button onClick={() => {}}>ややあてはまる</button>
              <button onClick={() => {}}>かなりあてはまる</button>
            </div>
          </>
        );
      })}
    </div>
  );
};

export default App;
