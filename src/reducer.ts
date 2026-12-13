import type { Answered } from "./constants";

type ActionType<Mp>={
  [K in keyof Mp]: Mp[K] extends undefined
    ? { type: K }
    : { type: K; payload: Mp[K] };
}[keyof Mp];

type ActionMap = {
  INSERT: Answered;
  DELETE: {id:number};
  RESET:undefined
};

type Action = ActionType<ActionMap>

export const reducer = (state: Answered[], action: Action) => {
  switch (action.type) {
    case "INSERT":
      return state.map((answered) => {
        if (answered.id === action.payload.id) {
          return { ...answered, v: action.payload.v };
        } else {
          return { ...answered };
        }
      });
    case "DELETE":
      return state.map((answered) => {
        if (action.payload.id === answered.id) {
          return { ...answered, v: null };
        } else {
          return { ...answered };
        }
      });
    case "RESET":
      return state.map(item=>({...item,v:null}))
    default:
      throw new Error("登録されていないActionです。")
  }
};
