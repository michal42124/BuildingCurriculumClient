import { Component, OnInit, ViewChild } from '@angular/core';
import { BuildingCurriculum } from 'src/models/BuildingCurriculum';
import { BuildingCurriculumContents } from 'src/models/BuildingCurriculumContents';
import { BuildingCurriculumDay } from 'src/models/BuildingCurriculumDay';
import { BuildingCurriculumPurposeStudies } from 'src/models/BuildingCurriculumPurposeStudies';
import { BuildingCurriculumTime } from 'src/models/BuildingCurriculumTime';
import { BuildingCurriculumTypeLearn } from 'src/models/BuildingCurriculumTypeLearn';
import { BuildingCurriculumService } from 'src/services/building-curriculum.service';
import { PurposeStudiesService } from '../services/purpose-studies.service';
import { LearningStyleService } from '../services/learning-style.service';
import { Location } from 'src/models/Location';
import { LearningContentsService } from '../services/learning-contents.service';
import { PurposeStudies } from 'src/models/PurposeStudies';
import { LearningStyle } from 'src/models/LearningStyle';
import { LearningContents } from 'src/models/LearningContents';
import { LocationService } from '../services/location.service';
import { DaysService } from '../services/days.service';
import { DatePipe } from '@angular/common'
import { RegistrantRestrictions } from 'src/models/RegistrantRestrictions';
import { HttpClient } from '@angular/common/http';
import { RegistrantCities } from 'src/models/RegistrantCities';
import { RegistrantDocuments } from 'src/models/RegistrantDocuments';
import { RegistrantRestrictionsService } from '../services/registrant-restrictions.service';
import { RegistrantCitiesService } from '../services/registrant-cities.service';
import { RegistrantDocumentsService } from '../services/registrant-documents.service';
class Time {
  constructor(public selectedTimeStart: Date, public selectedTimeEnd: Date) { }
}


@Component({
  selector: 'app-program-settings',
  templateUrl: './program-settings.component.html',
  styleUrls: ['./program-settings.component.css']
})
export class ProgramSettingsComponent implements OnInit {
  choose: { name: string } = null;
  chooses: Array<{ name: string }> = [
    { name: "כן" },
    { name: "לא" }
  ];

  // selectedDocuments: any[]
  selectedCity: any | undefined;
  cities: any[] | undefined;
  selectedPurpose: any | undefined;
  purposes: any[] | undefined;
  selectedContent: any | undefined;
  content: any[] | undefined;
  selectedRoom: Location;
  rooms: Location[] = [];
  // isNewLocation: boolean = false;
  selectedKind: any | undefined;
  kinds: any[] | undefined;
  selectedKindDiscount: any
  KindDiscount: any[] = ['אחוזים', 'שקלים']
  valueDiscount: number
  captionOnDiscount: string
  contents: any[] | undefined;
  percentPurpose: number;
  contentPercent: number;
  kindPercent: number;

  listAllPurposeStudies: any[] = []
  listAllPurposeStudiesOptions: any[] = [];
  listAllLearningStyle: any[] = []
  listAllLearningStyleOptions: any[] = [];
  listAllLearningContents: any[] = []
  listAllLearningContentsOptions: any[] = [];



  value: any;
  days: any[]


  buildingCurriculum: BuildingCurriculum = new BuildingCurriculum(0, null, null, null, null, null, null, null, null, null, null, null, null, [], [], [], [], [])
  //registrant restrictions
  registrantRestrictions: RegistrantRestrictions = new RegistrantRestrictions(null, null, null, null, null)
  registrantDocumentsArr: any[] = [{ registrantDocuments: new RegistrantDocuments(0, null, 0), selectedDocuments: [] }]
  selectedGender: any[];
  gender!: any[]
  registrantCities: any[]
  selectedRegistrantCities: any[]
  citiesToSend: RegistrantCities[] = []
  docToSend: RegistrantDocuments[] = []
  documents!: any[]
 
  timeArr: BuildingCurriculumTime[] = [new BuildingCurriculumTime(0, 1, null, null)]
  

  minValue: number = 0;
  maxValue: number = 100;
  sliderValues: number[] = [20, 80];
  purposeStudiesArr: any[] = [{ purposeStudies: new PurposeStudies(0, null, 0), buildingCurriculumPurposeStudies: new BuildingCurriculumPurposeStudies(1, null, null, 1) }]
  learningStyleArr: any[] = [{ learningStyle: new LearningStyle(0, null), buildingCurriculumTypeLearn: new BuildingCurriculumTypeLearn(0, 1, null, 1) }]
  learningContentsArr: any[] = [{ learningContents: new LearningContents(0, null, null), buildingCurriculumContents: new BuildingCurriculumContents(0, null, 1, null, null, 1) }]


  @ViewChild('locationModal') locationModal: any
  constructor(public http: HttpClient, public dp: DatePipe, public registrantRestrictionsSer: RegistrantRestrictionsService, public registrantCitiesSer: RegistrantCitiesService, public registrantDocumentsSer: RegistrantDocumentsService, public buildingCurriculumSer: BuildingCurriculumService, public daysSer: DaysService, public locationSer: LocationService, public purposeStudiesService: PurposeStudiesService, public learningStyleService: LearningStyleService, public learningContentsService: LearningContentsService) { }

  ngOnInit() {
    this.selectedGender = []
    this.gender = [
      { name: 'זכר', value: 'male' },
      { name: 'נקבה', value: 'female' }
    ];
    this.documents = [
      { name: 'word', value: 1 },
      { name: 'pdf', value: 2 },
      { name: 'excel', value: 3 },
      { name: 'jpg', value: 4 },

    ]
    this.daysSer.getAllDays().subscribe(succ => {
      this.days = succ
      console.log("days", this.days);

    }, err => {
      alert("error occured")
    })
    this.getCities()
    this.getPurposeStudies()
    this.getLearningContents()
    this.getLearningStyle()

    this.locationSer.getAllLocation().subscribe(succ => {
      this.rooms = succ
    },
      err => {
        alert("error...")
      })
    //ככה מקבליפ את כל האופציות לסלקט מהשרת
    // this.yourService.getOptions().subscribe((response: any[]) => {
    //   this.options = response;
  }

  setCaption() {
    if (this.selectedKindDiscount === "אחוזים")
      this.captionOnDiscount = 'אחוזים'
    else
      this.captionOnDiscount = 'שקלים'
  }

  getPurposeStudies() {
    this.purposeStudiesService.getAllPurposeStudies().subscribe(data => {
      this.listAllPurposeStudies = data;
      this.listAllPurposeStudiesOptions = this.listAllPurposeStudies.map(item => {
        console.log("item", item);
        return {
          name: item.purposeStudiesName,
          code: item.idPurposeStudies
        }
      })
      console.log("listAllPurposeStudies", this.listAllPurposeStudies);
      console.log("listAllPurposeStudiesOptions", this.listAllPurposeStudiesOptions);
    })
  }

  getLearningStyle() {
    this.learningStyleService.getAllLearningStyle().subscribe(data => {
      this.listAllLearningStyle = data;
      this.listAllLearningStyleOptions = this.listAllLearningStyle.map(item => {
        console.log("item", item);
        return {
          name: item.name,
          code: item.idLearningStyle
        }
      })
      console.log("listAllLearningStyle", this.listAllLearningStyle);
      console.log("listAllLearningStyleOptions", this.listAllLearningStyleOptions);
    })
  }

  getLearningContents() {
    this.learningContentsService.getAllLearningContents().subscribe(data => {
      this.listAllLearningContents = data;
      this.listAllLearningContentsOptions = this.listAllLearningContents.map(item => {
        console.log("item", item);
        return {
          name: item.learningContentsName,
          code: item.idLearningContents
        }
      })
      console.log("listAllLearningContents", this.listAllLearningContents);
      console.log("listAllLearningContentsOptions", this.listAllLearningContentsOptions);
    })
  }

  addKind() {
    this.learningStyleArr[this.learningStyleArr.length - 1].buildingCurriculumTypeLearn.idLearningStyle = this.learningStyleArr[this.learningStyleArr.length - 1].learningStyle.name.code
    this.learningStyleArr.push({ learningStyle: new LearningStyle(0, null), buildingCurriculumTypeLearn: new BuildingCurriculumTypeLearn(0, 1, null, 1) })
    console.log("learningStyleArr", this.learningStyleArr);
    // this.buildingCurriculum.APP_BuildingCurriculumTypeLearn.push(new BuildingCurriculumTypeLearn(0, 0, this.kindPercent))
    // this.kindPercent = null;
    // this.selectedKind = null;
    // צריך להוסיף פה מפתח זר

  }

  addPurpose() {
    this.purposeStudiesArr[this.purposeStudiesArr.length - 1].buildingCurriculumPurposeStudies.IdPurposeLearn = this.purposeStudiesArr[this.purposeStudiesArr.length - 1].purposeStudies.purposeStudiesName.code
    this.purposeStudiesArr.push({ purposeStudies: new PurposeStudies(0, null, 0), buildingCurriculumPurposeStudies: new BuildingCurriculumPurposeStudies(1, null, null, 1) })
    console.log("purposeStudiesArr", this.purposeStudiesArr);
    // this.buildingCurriculum.APP_BuildingCurriculumPurposeStudies.push(new BuildingCurriculumPurposeStudies(0, 0, this.percentPurpose, 0))
    // this.percentPurpose = null;
    // this.selectedPurpose = null;
    // צריך להוסיף פה מפתח זר
  }

  addContent() {
    this.learningContentsArr[this.learningContentsArr.length - 1].buildingCurriculumContents.idLearningContents = this.learningContentsArr[this.learningContentsArr.length - 1].learningContents.LearningContentsName.code
    this.learningContentsArr.push({ learningContents: new LearningContents(0, null, null), buildingCurriculumContents: new BuildingCurriculumContents(0, null, 1, null, null, 1) })
    console.log("LearningContentsArr", this.learningContentsArr);

    // this.buildingCurriculum.APP_BuildingCurriculumContents.push(new BuildingCurriculumContents(0, this.selectedContent, 0, this.contentPercent, 0))
    // this.contentPercent = null;
    // this.selectedContent = null;
    // לשאול על זה
    // public MinimumContentHours:number
  }

  addTime() {

    this.timeArr.push(new BuildingCurriculumTime(0, 1, null, null))
    console.log("time arr", this.timeArr);
  }

  addRegistrantDoc() {
    console.log("gender", this.selectedGender)
    this.registrantDocumentsArr.push({ registrantDocuments: new RegistrantDocuments(0, null, 0), selectedDocuments: [] })
    console.log("doc arr", this.registrantDocumentsArr);



  }

  saveTheLocation() {
    this.locationSer.addLocation(this.locationSer.newLocation).subscribe(succ => {
      this.locationSer.newLocation = succ
      this.rooms.push(this.locationSer.newLocation)
      this.selectedRoom = this.rooms[this.rooms.length - 1]
      alert("המיקום נוסף בהצלחה!!")
    },
      err => {
        alert("error....")
      });

  }

  getCities(): void {
    const data = {
      resource_id: 'b7cf8f14-64a2-4b33-8d4b-edb286fdbd37',
      limit: 1500
    };
    this.http.get('https://data.gov.il/api/action/datastore_search', { params: data })
      .subscribe((response: any) => {
        console.log("vgvg", response);

        this.registrantCities = response.result.records
          .map(item => ({ label: item['שם_ישוב'], value: item['_id'] }))
        console.log(this.registrantCities);
      }, (error) => {
        console.error('Error fetching data', error);
      });
  }

  save(form) {
    // this.buildingCurriculum.buildingCurriculumContents=this.buildingCurriculumContents;
    //days

    if (this.value) {
      const selectedDaysArray: BuildingCurriculumDay[] = this.value.map((item) => (
        {
          buildingCurriculumID: 0,
          t_Days: item
        }
      ));
      this.buildingCurriculum.APP_BuildingCurriculumDays = selectedDaysArray;
    }

    //discount
    if (this.selectedKindDiscount === "אחוזים")
      this.buildingCurriculum.percentageDiscount = this.valueDiscount
    else
      this.buildingCurriculum.sumDiscount = this.valueDiscount

    ///loction
    if (this.selectedRoom != null)
      this.buildingCurriculum.locationID = this.selectedRoom.idLocation
    else
      this.buildingCurriculum.locationID = this.locationSer.newLocation.idLocation

    //Time
    if (this.timeArr[this.timeArr.length - 1].startTime === null && this.timeArr[this.timeArr.length - 1].endTime === null)
      this.timeArr.splice(this.timeArr.length - 2, 1)
    this.timeArr.forEach(time => {
      time.startTime = this.dp.transform(time.startTime, 'HH:mm:ss')
      time.endTime = this.dp.transform(time.endTime, 'HH:mm:ss')
    })
    this.buildingCurriculum.APP_BuildingCurriculumTimes = this.timeArr

    //content
    if (this.learningContentsArr[0].learningContents.LearningContentsName.name != null) {
      this.learningContentsArr[this.learningContentsArr.length - 1].buildingCurriculumContents.idLearningContents = this.learningContentsArr[this.learningContentsArr.length - 1].learningContents.LearningContentsName.code
      this.learningContentsArr.forEach(lc => {
        this.buildingCurriculum.APP_BuildingCurriculumContents.push(lc.buildingCurriculumContents)
      })
    }
    console.log("learn content arr in save", this.learningContentsArr);

    //  this.buildingCurriculum.APP_BuildingCurriculumContents = this.learningContentsArr

    //purposeStudies
    if (this.purposeStudiesArr[0].purposeStudies.purposeStudiesName != null) {
      this.purposeStudiesArr[this.purposeStudiesArr.length - 1].buildingCurriculumPurposeStudies.IdPurposeLearn = this.purposeStudiesArr[this.purposeStudiesArr.length - 1].purposeStudies.purposeStudiesName.code
      this.purposeStudiesArr.forEach(ps => {
        this.buildingCurriculum.APP_BuildingCurriculumPurposeStudies.push(ps.buildingCurriculumPurposeStudies)
      })
    }

    //learnType
    if (this.learningStyleArr[0].learningStyle.name != null) {
      this.learningStyleArr[this.learningStyleArr.length - 1].buildingCurriculumTypeLearn.idLearningStyle = this.learningStyleArr[this.learningStyleArr.length - 1].learningStyle.name.code
      this.learningStyleArr.forEach(ls => {
        this.buildingCurriculum.APP_BuildingCurriculumTypeLearn.push(ls.buildingCurriculumTypeLearn)
      })
    }
    // this.buildingCurriculum.APP_BuildingCurriculumTypeLearn = this.learningStyleArr

    // if (this.kindPercent != null && this.kindPercent != 0)
    //  this.buildingCurriculum.APP_BuildingCurriculumTypeLearn.push(new BuildingCurriculumTypeLearn(0, 0, this.kindPercent))
    // if (this.percentPurpose != null && this.percentPurpose != 0)
    // this.buildingCurriculum.APP_BuildingCurriculumPurposeStudies.push(new BuildingCurriculumPurposeStudies(0, 0, this.percentPurpose, 0))
    //if (this.selectedContent != null && this.selectedContent != 0)
    //    this.buildingCurriculum.APP_BuildingCurriculumContents.push(new BuildingCurriculumContents(0, this.selectedContent, 0, this.contentPercent, 0))
    // if ((this.selectedTimeStart != null || this.selectedTimeEnd != null) && (this.selectedTimeStart != new Date() || this.selectedTimeEnd != new Date()))
    //   this.buildingCurriculum.APP_BuildingCurriculumTimes.push(new BuildingCurriculumTime(0, 0, this.selectedTimeStart, this.selectedTimeEnd))
    console.log(this.buildingCurriculum);
    this.buildingCurriculumSer.addBuildingCurriculum(this.buildingCurriculum).subscribe(succ => {
      alert("yay buildingCurriculum")
      this.buildingCurriculum = succ
      console.log("buildingCurriculum", succ);

      //registrant
      this.registrantRestrictions.buildingCurriculumId = this.buildingCurriculum.buildingCurriculumID
      this.selectedGender.forEach(g => {
        if (g.name === 'זכר')
          this.registrantRestrictions.man = true
        if (g.name === 'נקבה')
          this.registrantRestrictions.woman = true
      })

      this.registrantRestrictionsSer.addRegistrantRestrictions(this.registrantRestrictions).subscribe(succ => {
        alert("yay registrantRestrictions ")
        console.log("registrantRestrictions", succ);
      }, err => {
        alert("noooooo registrantRestrictions")
      })

      //registrantCity
      this.selectedRegistrantCities.forEach(c => {
        this.citiesToSend.push(new RegistrantCities(this.buildingCurriculum.buildingCurriculumID, c.value))

      })
      console.log("cities send", this.citiesToSend)
      this.registrantCitiesSer.addRegistrantCities(this.citiesToSend).subscribe(succ => {
        alert("yay registrantCity ")
        console.log("registrantCity", succ);
      }, err => {
        alert("noooooo registrantCity")
      })

      //registrantDoc
      this.registrantDocumentsArr.forEach(d => {
        d.selectedDocuments.forEach(sd => {
          this.docToSend.push(new RegistrantDocuments(this.buildingCurriculum.buildingCurriculumID, d.registrantDocuments.docName, sd.value))
        })
      })
      console.log("doc send", this.docToSend);
      this.registrantDocumentsSer.addRegistrantDocuments(this.docToSend).subscribe(succ => {
        alert("yay registrantDoc ")
        console.log("registrantDoc", succ);
      }, err => {
        alert("noooooo registrantDoc")
      })
    }, err => {
      alert("noooooo buildingCurriculum")
    })


  }
}
