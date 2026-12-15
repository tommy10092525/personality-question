import {test,describe,expect} from "vitest"
import {questions,questionTypes} from "../src/constants"

describe("定数系",()=>{
  test("questionsは1行以上ある",()=>{
    expect(questions.length).greaterThanOrEqual(1)
  })
  test("questionsにすべてのカテゴリを含んでいる",()=>{
    const set=new Set<typeof questions[number]["questionType"]>()
    for(const q of questions){
      set.add(q.questionType)
    }
    expect(Array.from(set).length).toBe(questionTypes.length)
  })
})