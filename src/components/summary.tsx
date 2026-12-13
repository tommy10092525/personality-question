import type { QuestionType } from "../constants";

export const Summary = ({
  total,
}: {
  total: Map<QuestionType, number>;
}) => {
  const keys=total.keys()
  return (
    <>
      <h3>集計結果</h3>
      <ul>
        {[...keys].map((key) => {
          return (
            <li key={key}>
              {key}:{total.get(key)}
            </li>
          );
        })}
      </ul>
    </>
  );
};
