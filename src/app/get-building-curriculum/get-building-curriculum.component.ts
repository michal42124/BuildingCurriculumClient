import { Component } from '@angular/core';
import { BuildingCurriculum } from 'src/models/BuildingCurriculum';
import { BuildingCurriculumService } from 'src/services/building-curriculum.service';

@Component({
  selector: 'app-get-building-curriculum',
  templateUrl: './get-building-curriculum.component.html',
  styleUrls: ['./get-building-curriculum.component.css']
})
export class GetBuildingCurriculumComponent {
  buildingC: BuildingCurriculum = new BuildingCurriculum(null, null, null, null, null, null, null, null, null, null, null, null, null);

  id: number

  constructor(public buildingCurroculumSer: BuildingCurriculumService) {
  }
  getBuildingC() {
    this.buildingCurroculumSer.getBuildingCurriculumById(this.id).subscribe(succ => {
      console.log(succ);
      this.buildingC = succ;
      console.log(this.buildingC);
      
    })
  }
}
