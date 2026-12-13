import { Check, Eraser } from "lucide-react";
import type { Answered } from "../constants";

type Props = {
  active: boolean;
  baseStyle: string;
  onClick: () => void;
};

export const Button = ({ baseStyle: baseColor, onClick, active }: Props) => {
  return (
    <button
      className={`${baseColor} transition-all py-2 px-3 shadow-lg shadow-gray-300 rounded-md text-white`}
      onClick={() => {
        onClick();
      }}
    >
      {active ? <Check className="size-6" /> : <div className="size-6" />}
    </button>
  );
};

export const ButtonGroup = ({
  answered: answered,
  idx,
  handleInsertAnswer,
}: {
  answered: Answered;
  idx: number;
  handleInsertAnswer: (answer: Answered) => void;
}) => {
  return (
    <div className="rounded-md p-1 border border-gray-500/50">
      <Button
        active={answered.v === 1}
        baseStyle="bg-orange-400"
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 1, id: idx + 1 });
        }}
      />
      <Button
        active={answered.v === 2}
        baseStyle="bg-yellow-400"
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 2, id: idx + 1 });
        }}
      />
      <Button
        active={answered.v === 3}
        baseStyle="bg-lime-400"
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 3, id: idx + 1 });
        }}
      />
      <Button
        active={answered.v === 4}
        baseStyle="bg-green-400"
        onClick={() => {
          handleInsertAnswer({ ...answered, v: 4, id: idx + 1 });
        }}
      />
      <Button
        active={answered.v === 5}
        baseStyle="bg-blue-400"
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
      className="rounded-md bg-gray-800 text-white p-2"
      onClick={onClick}
    >
      <Eraser className="size-4" />
    </button>
  );
};
