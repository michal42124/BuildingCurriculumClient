export class  Action{
/**
 *
 */
constructor(
        public idAction?:number,
        public actionName?:string,
        public idActionType?:number,
        public actionType?:eActionType,
        public fromDisplayName?:string,
        public ccList?:string,
        public bccList?:string,
        public mailSubject?:string,
        public mailBody?:string,
        public closedAttachment?:string,
        public closedPrivateAttachment?:string,
        public openPrivateAttachment?:string,
        public schoolId?:number,
        public yearbookId?:number,
        public userCreated?:number,
        public userUpdated?:number,
        public dateCreated?:Date,
        public dateUpdated?:Date
) {


}
}

export enum eActionType{
  SendEmail,
  SendCall,
  VoiceSpace,
  UploadMessage
}
