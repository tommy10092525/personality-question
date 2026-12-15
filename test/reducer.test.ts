import {reducer} from "../src/reducer"
import {test,describe, expect} from "vitest" 

describe("reducer",()=>{
  test("INSERTは長さを変えず対象のIDのVを変えます",()=>{
    const list=[
      {id:1,v:1},
      {id:2,v:1},
      {id:3,v:1},
    ]
    const result=reducer(list,{type:"INSERT",payload:{
      id:2,v:3
    }})
    expect(result.length).toBe(3)
    expect(result.at(1)?.v).toBe(3)
  })

  test("DELETEは長さを変えず対象のIDのvをnullにします",()=>{
    const list=[
      {id:1,v:1},
      {id:2,v:1},
      {id:3,v:1},
    ]
    const result=reducer(list,{type:"DELETE",payload:{
      id:2
    }})
    expect(result.length).toBe(3)
    expect(result.at(1)?.v).toBeNull()
  })
})