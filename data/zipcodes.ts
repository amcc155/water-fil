export type WaterSource = 'city' | 'well' | 'mixed';
export type ZipRecord = {
  zip: string;
  city: string;
  county: string;
  served: boolean;
  waterSource: WaterSource;
  hardnessGPG: number;
  hardnessLabel: string;
  chlorineType: 'chlorine' | 'chloramine';
  notes: string;
  sourceUrl: string;
  lastVerified: string;
};

// TODO: All hardness/source values below are placeholders. Verify each entry against the utility's current Consumer Confidence Report or a local lab test before launch. Never present these estimates as verified production data.
const hardnessLabels = (gpg: number) => gpg < 3 ? 'Soft' : gpg < 7 ? 'Slightly hard' : gpg < 14 ? 'Hard' : gpg < 20 ? 'Very hard' : 'Extreme';
type Seed = [string, string, string, boolean, WaterSource, number, 'chlorine' | 'chloramine'];
const entries: Seed[] = [
  ['30303','Atlanta','Fulton',true,'city',2,'chloramine'], ['30305','Atlanta','Fulton',true,'city',2,'chloramine'], ['30306','Atlanta','Fulton',true,'city',2,'chloramine'], ['30307','Atlanta','DeKalb',true,'city',2,'chloramine'], ['30308','Atlanta','Fulton',true,'city',2,'chloramine'], ['30309','Atlanta','Fulton',true,'city',2,'chloramine'], ['30310','Atlanta','Fulton',true,'city',2,'chloramine'], ['30311','Atlanta','Fulton',true,'city',2,'chloramine'], ['30312','Atlanta','Fulton',true,'city',2,'chloramine'], ['30315','Atlanta','Fulton',true,'city',2,'chloramine'], ['30318','Atlanta','Fulton',true,'city',2,'chloramine'], ['30319','Brookhaven','DeKalb',true,'city',2,'chloramine'], ['30324','Atlanta','Fulton',true,'city',2,'chloramine'], ['30327','Atlanta','Fulton',true,'mixed',5,'chloramine'], ['30328','Sandy Springs','Fulton',true,'city',2,'chloramine'], ['30329','Atlanta','DeKalb',true,'city',2,'chloramine'], ['30339','Atlanta','Cobb',true,'city',3,'chloramine'], ['30341','Chamblee','DeKalb',true,'city',2,'chloramine'], ['30342','Atlanta','Fulton',true,'city',2,'chloramine'], ['30350','Sandy Springs','Fulton',true,'mixed',4,'chloramine'],
  ['30004','Alpharetta','Fulton',true,'mixed',5,'chloramine'], ['30005','Alpharetta','Fulton',true,'city',3,'chloramine'], ['30009','Alpharetta','Fulton',true,'city',3,'chloramine'], ['30022','Alpharetta','Fulton',true,'city',3,'chloramine'], ['30024','Suwanee','Gwinnett',true,'city',4,'chloramine'], ['30040','Cumming','Forsyth',true,'mixed',6,'chloramine'], ['30060','Marietta','Cobb',true,'city',3,'chloramine'], ['30062','Marietta','Cobb',true,'city',3,'chloramine'], ['30067','Marietta','Cobb',true,'city',3,'chloramine'], ['30071','Norcross','Gwinnett',true,'city',4,'chloramine'], ['30080','Smyrna','Cobb',true,'city',3,'chloramine'], ['30092','Peachtree Corners','Gwinnett',true,'city',4,'chloramine'], ['30114','Canton','Cherokee',true,'mixed',7,'chlorine'], ['30188','Woodstock','Cherokee',true,'mixed',6,'chlorine'], ['30253','Mcdonough','Henry',true,'mixed',6,'chlorine'], ['30265','Newnan','Coweta',true,'mixed',6,'chlorine'], ['30269','Peachtree City','Fayette',true,'city',4,'chlorine'], ['30274','Riverdale','Clayton',true,'city',3,'chlorine']
];

export const zipCodes: ZipRecord[] = entries.map(([zip, city, county, served, waterSource, hardnessGPG, chlorineType]) => ({
  zip, city, county, served, waterSource, hardnessGPG, hardnessLabel: hardnessLabels(hardnessGPG), chlorineType,
  notes: 'PLACEHOLDER water profile. Confirm with the local utility or a certified lab before relying on this result.',
  sourceUrl: '', lastVerified: 'Not verified — placeholder data'
}));

export function getZip(zip: string) { return zipCodes.find((item) => item.zip === zip); }
