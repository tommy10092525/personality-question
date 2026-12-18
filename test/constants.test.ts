import {test,describe,expect} from "vitest"
import {questions,QuestionType,questionTypes,resultMap} from "../src/constants"

describe("定数系",()=>{
  test("questionsは1行以上ある",()=>{
    expect(questions.length).greaterThanOrEqual(1)
  })
  test("questionsにすべてのカテゴリを含んでいる",()=>{
    const set=new Set<QuestionType>()
    for(const q of questions){
      set.add(q.questionType)
    }
    expect(Array.from(set).length).toBe(questionTypes.length)
  })
})

describe("Resultmap",()=>{
  test("resultは6行である",()=>{
    expect(resultMap.length).toBe(6)
  })
  test("resultmapの二つの指標は等しくない",()=>{
    resultMap.map(item=>{
      expect(item.key[0]).not.toBe(item.key[1])
    })
  })
  test("resultmapに各指標が3回ずつ含まれている",()=>{
    const mp=new Map<QuestionType,number>([["協調性",0],["社交性",0],["誠実性",0],["開放性",0]])
    resultMap.map(item=>{
      let key=item.key[0]
      let value=mp.get(key)
      if(typeof value==="undefined") throw new Error("keyに対応する値がありません")
      mp.set(item.key[0],value+1)

      key=item.key[1]
      value=mp.get(key)
      if(typeof value==="undefined") throw new Error("keyに対応する値がありません")
      mp.set(item.key[1],value+1)
    })
    Array.from(mp.values()).map(value=>{
      expect(value).toBe(3)
    })
  })
})