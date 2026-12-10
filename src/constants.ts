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

export type Question = {
  text: string;
  questinType: "学業" | "遊び" | "バイト" | "就活";
};

export const questions: Question[] = [
  {
    text: "大学生活で一番大事なのはきちんと授業に行くことだ",
    questinType: "学業",
  },
  {
    text: "大学生のうちからバイトをして社会勉強をした方が良い",
    questinType: "バイト",
  },
  {
    text: "楽単を多く取っている",
    questinType: "学業",
  },
  {
    text: "就職できるか不安だ",
    questinType: "就活",
  },
  {
    text: "気づいたらバイトばかりしている",
    questinType: "バイト",
  },
  {
    text: "誘われたら授業をサボって遊びに行く",
    questinType: "遊び",
  },
  {
    text: "落単をしたことがある",
    questinType: "学業",
  },
  {
    text: "オールカラオケをしたことがある",
    questinType: "遊び",
  },
  {
    text: "大学に友達が多い",
    questinType: "遊び",
  },
  {
    text: "授業はいつも友達と受けている",
    questinType: "遊び",
  },
];
