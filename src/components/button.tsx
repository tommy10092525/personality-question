import styles from "./button.module.css"

import { Check, Eraser, Minus } from "lucide-react";
import type { Answered } from "../constants";

type Props = {
  active: boolean;
  onClick: () => void;
};

export const Button = ({ onClick, active }: Props) => {
  return (
    <button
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
        active={!!answered && answered.v === 1}
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 1, id: idx + 1 });
        }}
      />
      <Button
        active={!!answered && answered.v === 2}
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 2, id: idx + 1 });
        }}
      />
      <Button
        active={!!answered && answered.v === 3}
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 3, id: idx + 1 });
        }}
      />
      <Button
        active={!!answered && answered.v === 4}
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 4, id: idx + 1 });
        }}
      />
      <Button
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
      className={styles.eraser}
    >
      <Eraser/>
    </button>
  );
};
