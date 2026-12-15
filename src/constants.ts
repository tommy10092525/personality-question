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


export const questionTypes=["学業" , "遊び" , "バイト" , "就活"] as const

export type QuestionType=typeof questionTypes[number]

export type Question = {
  text: string;
  questionType:QuestionType
};

export type Answered = Question & { id: number; v: number | null };

const study = [
  "資格toeic院進の勉強をしている",
  "図書館によく行く。",
  "ニュースはよく見る方だ",
  "新書や学術雑誌を読むことがある。",
];

const gakuchika = [
  "自分の強みを知っている。",
  "インターンシップに興味がある。",
  "授業のグループディスカッションでは主導することが多い。",
];

const asobi = [
  "食堂で1人でご飯を食べることはない。",
  "課題は効率より友達とやることを優先する。",
  "課題を捨てたことがある。",
  "2限は起きれないものだ。",
];

export const questions = [
  {
    text: "大学生活で一番大事なのはきちんと授業に行くことだ...",
    questionType: "学業",
  },
  {
    text: "大学生のうちからバイトをして社会勉強をした方が良い",
    questionType: "バイト",
  },
  {
    text: "楽単を多く取っている",
    questionType: "学業",
  },
  {
    text: "就職できるか不安だ",
    questionType: "就活",
  },
  {
    text: "気づいたらバイトばかりしている",
    questionType: "バイト",
  },
  {
    text: "誘われたら授業をサボって遊びに行く",
    questionType: "遊び",
  },
  {
    text: "落単をしたことがある",
    questionType: "学業",
  },
  {
    text: "オールカラオケをしたことがある",
    questionType: "遊び",
  },
  {
    text: "大学に友達が多い",
    questionType: "遊び",
  },
  {
    text: "授業はいつも友達と受けている",
    questionType: "遊び",
  },
] satisfies Question[];

study.map((i) => {
  questions.push({
    questionType: "学業",
    text: i,
  });
});

gakuchika.map((i) => {
  questions.push({
    questionType: "就活",
    text: i,
  });
});

asobi.map((i) => {
  questions.push({
    questionType: "遊び",
    text: i,
  });
});

export const questionSet = new Set<QuestionType>(questionTypes);

/** 集計結果をMapオブジェクトで返す。 */
export const calculateTotal = (answered: Answered[]) => {
  const total = new Map<QuestionType, number>();
  questionSet.forEach((key) => {
    total.set(key, 0);
  });

  answered.map((item) => {
    /** keyに0が含まれていると仮定 */
    const value = total.get(item.questionType) as number;
    if (item.v !== null) {
      total.set(item.questionType, value + item.v);
    }
  });
  return total;
};
