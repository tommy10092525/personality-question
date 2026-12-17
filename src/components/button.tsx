import styles from "./button.module.css"

import { Check, Eraser, Minus } from "lucide-react";
import type { Answered } from "../constants";

type Props = {
  active: boolean;
  onClick: () => void;
  className:string
};
console.log(styles)
export const Button = ({ onClick, active,className }: Props) => {
  return (
    <button
      className={className}
      onClick={() => {
        onClick();
      }}
    >
      {active ? <Check /> : <Minus />}
    </button>
  );
};

export const ButtonGroup = ({
  answered: answered,
  idx,
  handleInsertAnswer,
}: {
  answered: Answered|undefined;
  idx: number;
  handleInsertAnswer: (answer: Answered) => void;
}) => {
  return (
    <div>
      <Button
        className={styles.c1}
        active={!!answered && answered.v === 1}
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 1, id: idx + 1 });
        }}
      />
      <Button
        className={styles.c2}
        active={!!answered && answered.v === 2}
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 2, id: idx + 1 });
        }}
      />
      <Button
        className={styles.c3}
        active={!!answered && answered.v === 3}
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 3, id: idx + 1 });
        }}
      />
      <Button
        className={styles.c4}
        active={!!answered && answered.v === 4}
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 4, id: idx + 1 });
        }}
      />
      <Button
        className={styles.c5}
        active={!!answered && answered.v === 5}
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 5, id: idx + 1 });
        }}
      />
    </div>
  );
};

export const DeleteAnswerButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <button
      onClick={onClick}
      className="eraser"
    >
      <Eraser/>
    </button>
  );
};
