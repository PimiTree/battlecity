export const debounce = <Params extends Record<string, any>|string|number>(callback: (params: Params) => void, delay:number = 100) => {
  let t: number;
  return (params:Params) => {
    clearTimeout(t);
    t = setTimeout(() => callback(params), delay);
  };
};