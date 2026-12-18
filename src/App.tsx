import "./App.css"

import { useReducer } from "react";
import { calculateTotal, questions, type Answered } from "./constants";
import { reducer } from "./reducer";

import { ButtonGroup, DeleteAnswerButton } from "./components/button";
import { Summary } from "./components/summary";

const App = () => {
  const [answered, dispatch] = useReducer(
    reducer,
    questions.map((q, idx) => {
      return {
        ...q,
        v: null,
        id: idx + 1,
      };
    }),
  );

  /** IDと評価値から答えを更新する関数 */
  const handleInsertAnswer = (answered: Answered) => {
    dispatch({
      type: "INSERT",
      payload: {
        ...answered,
      },
    });
  };

  /** IDから回答を削除する関数 */
  const handleDeleteAnswer = (id: number) => {
    dispatch({
      type: "DELETE",
      payload: {
        id,
      },
    });
  };

  const total = calculateTotal(answered);
  const isFinished = !answered.find((a) => a.v === null);

  return (
    <div>
      <div>
        {questions.map((q, idx) => {
          return (
            <div key={idx}>
              <h2>
                Q.{idx + 1} {q.text}
              </h2>
              <div className="flex">
                <p><div className="p1">あてはまる</div></p>
                <ButtonGroup
                  answered={answered.at(idx)}
                  idx={idx}
                  handleInsertAnswer={handleInsertAnswer}
                />
                <p><div className="p2">あてはまらない</div></p>
                <DeleteAnswerButton
                  onClick={() => {
                    handleDeleteAnswer(idx + 1);
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      {isFinished && <Summary total={total} />}
    </div>
  );
};

export default App;
