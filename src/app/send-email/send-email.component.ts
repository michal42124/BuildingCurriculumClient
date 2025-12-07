import { Component, OnInit } from '@angular/core';
import { Action, eActionType } from 'src/models/Action';
import { Editor, Toolbar, toHTML } from 'ngx-editor';
import { ActionService } from '../services/action.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-send-email',
  templateUrl: './send-email.component.html',
  styleUrls: ['./send-email.component.css']
})
export class SendEmailComponent implements OnInit{
newAction:Action
editor: Editor;
json:any
  toolbar: Toolbar = [
    // default value
    ['bold', 'italic'],
    ['underline', 'strike'],
    ['code', 'blockquote'],
    ['ordered_list', 'bullet_list'],
    [{ heading: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }],
    ['link', 'image'],
    // or, set options for link:
    //[{ link: { showOpenInNewTab: false } }, 'image'],
    ['text_color', 'background_color'],
    ['align_left', 'align_center', 'align_right', 'align_justify'],
    ['horizontal_rule', 'format_clear'],
  ];
  colorPresets = ['red', '#FF0000', 'rgb(255, 0, 0)'];

constructor(public actionService:ActionService,public router:Router) {

}
  ngOnInit(): void {
   this.newAction=new Action(0,null,1,eActionType.SendEmail)
   this.editor = new Editor();
  }


  save(){
    this.newAction.mailBody=toHTML(this.json)
    this.actionService.addAction(this.newAction).subscribe(d=>
      {
        this.actionService.newAction=d
        alert("הפעולה נשמרה בהצלחה!")
        this.router.navigate(['task-scheduling'])
      }
    )}


}
