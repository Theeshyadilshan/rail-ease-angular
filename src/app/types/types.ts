export interface Location {
  id: string;
  place: string;
}
export interface Routes {
  id: string;
  from: {
    id: string;
    departureTime: string;
  };
  to: {
    id: string;
    arriveTime: string;
  };
  distance: string;
}
export interface TrainRoutes {
  id: string;
  routes: [Routes];
}
export interface Response<T>{
  data:T;
  message:string;
}
