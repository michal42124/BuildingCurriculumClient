export class ScheduleEvent{
    constructor(public id:number| null = null,
                public event:string| null = null,
                public color:string| null = null,
                public trash:boolean| null = null,
                public edit:boolean| null = null,
                public showPdropDown:boolean| null = null,
                public isClicked:boolean| null = null

                ){
    }
}