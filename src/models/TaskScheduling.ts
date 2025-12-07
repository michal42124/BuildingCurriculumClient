import { Data } from "@angular/router";

export class TaskScheduling{
    constructor(public ShippingDate:Data,
                public beforeORafter:number=0,
                public eventID:number=0,
                public TimeTypeID:number=0,
                public amountOfTime:number=0,


                ){
    }
} 