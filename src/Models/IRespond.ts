export interface IRespond<TRes> {
  isSuccess: boolean;
  data: TRes;
  error: string;
  msg: string;
}
