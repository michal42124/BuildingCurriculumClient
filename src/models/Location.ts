import { Address } from "./Address";

export class Location {
    constructor(
        public idLocation: number | null = null,
        public nameLocation: string | null = null,
        public building: string | null = null,
        public floor: string | null = null,
        public wing: string | null = null,
        public address:Address |null=null,
        public addressID:number |null=null
    ) { }
}
