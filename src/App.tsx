import { useState } from "react";
import { questions } from "./constants";

const App = () => {
  /** 回答を評価値-1で初期化 */
  const [answered, setAnswered] = useState<{ v: number; id: number }[]>(
    Array.from({ length: questions.length }).map((_, idx) => {
      return { id: idx + 1, v: -1 };
    }),
  );

  /** IDと評価値から答えを更新する関数 */
  const handleInsertAnswer = ({ id, v }: { id: number; v: number }) => {
    setAnswered((prev) => {
      const next = prev.map((answer) => {
        if (answer.id === id) {
          return { ...answer, v };
        } else {
          return { ...answer };
        }
      });
      return next;
    });
  };

  /** IDから回答を削除する関数 */
  const handleDeleteAnswer=({id}:{id:number})=>{
    setAnswered(prev=>{
      const next=prev.map(answer=>{
        if(answer.id===id){
          return {...answer,v:-1}
        }else{
          return {...answer}
        }
      })
      return next
    })
  }

  console.log(answered);

  return (
    <div>
      {questions.map((q, id) => {
        return (
          <div key={id}>
            <h2>
              Q.{id + 1} {q.text}
            </h2>
            <div>
              <button
                onClick={() => {
                  handleInsertAnswer({ id, v: 1 });
                }}
              >
                まったく当てはまらない
              </button>
              <button onClick={() => {}}>あまりあてはまらない</button>
              <button onClick={() => {}}>どちらともいえない</button>
              <button onClick={() => {}}>ややあてはまる</button>
              <button onClick={() => {}}>かなりあてはまる</button>
              <button onClick={()=>{
                handleDeleteAnswer({id})
              }}></button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default App;
