// １大学生活で一番大事なのはきちんと授業に行くことだ
// 2 大学生のうちからバイトをして社会勉強をした方が良い
// 3 楽単を多く取っている
// 4 就職できるか不安だ
// 5 気づいたらバイトばかりしている
// 6 誘われたら授業をサボって遊びに行く
// 7 落単をしたことがある
// 8 オールカラオケをしたことがある
// 9 大学に友達が多い
// 10 授業はいつも友達と受けている

// 4指標に基づいて定義
export const questionTypes = ["誠実性", "社交性", "協調性", "開放性"] as const;

export type QuestionType = (typeof questionTypes)[number];

export type Question = {
  text: string;
  questionType: QuestionType;
};

export type Answered = { id: number; v: number | null };

// 4指標それぞれについて定数を定義する
const seijitsu = [
  "誠実1",
  "誠実2",
  "誠実3"
];

const shakou = [
  "社交1",
  "社交2"
];

const kyouchou = [
  "協調1",
  "協調2"
];

const kaihou=[
  "解放1",
  "解放2"
]

export const questions :Question[] = ([
  seijitsu.map((item) => ({ questionType: "誠実性", text: item }) as const),
  shakou.map((item) => ({ questionType: "社交性", text: item }) as const),
  kyouchou.map((item) => ({ questionType: "協調性", text: item }) as const),
  kaihou.map((item)=>({questionType:"開放性",text:item} as const))
]).flat(1);

export const questionSet = new Set<QuestionType>(questionTypes);

/** 集計結果をMapオブジェクトで返す。 */
export const calculateTotal = (answered: Answered[]) => {
  const total = new Map<QuestionType, number>();
  questionSet.forEach((key) => {
    total.set(key, 0);
  });

  answered.map((item) => {
    /** keyに0が含まれていると仮定 */
    const questionType=questions[item.id-1].questionType
    const value = total.get(questionType) as number;
    if (item.v !== null) {
      total.set(questionType, value + item.v);
    }
  });
  return total;
};

// resultMapの正しさはテストで担保する
export const resultMap: { key: [QuestionType, QuestionType]; text: string }[] =
  [
    {
      key: ["協調性", "社交性"],
      text: "協調性と社交性が高い人",
    },
    {
      key: ["協調性", "誠実性"],
      text: "協調性と誠実性が高い人",
    },
    {
      key: ["協調性", "開放性"],
      text: "協調性と開放性が高い人",
    },
    {
      key: ["社交性", "誠実性"],
      text: "社交性と誠実性が高い人",
    },
    {
      key: ["社交性", "開放性"],
      text: "社交性と開放性が高い人",
    },
    {
      key: ["誠実性", "開放性"],
      text: "誠実性と開放性が高い人",
    },
  ];
