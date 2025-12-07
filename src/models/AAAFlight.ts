import { AAAPackage } from "./AAAPackage";

export class Address{
    constructor(
        public  iDAddress:number |null=null,
        public  cityID:number |null=null,
        public  streetID:number |null=null,
        public  houseNumber:number |null=null,
        public  apartmentNumber:number |null=null,
        public  poBox:number |null=null,
        public  zipCode:number |null=null,
        public  neighborhoodID:number |null=null,
        public  comment:number|null=null
    )
    {}
}

export class AAAFlight{
    /**
     *
     */
    constructor(
        public idFlight:Number|null=null,
        public nameFlight:string|null=null,
        public maxWeight:number|null=null,
        public packages:AAAPackage[]
    ) {

    }
}