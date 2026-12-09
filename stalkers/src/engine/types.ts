export type Person = { 
  id: string;
  name: string;
  
  // fakename: string; - do we want this?
  // TOOD: beyond MVP - need the following?
  phone?: string;
  email?: string;
  homeId?: string;
};

export type Account = {
  id: string;
  personId: string;
  platform: "social_media" | "forum" | "community_group_chat";
  username: string;
  bio: string;
  bioLinkId?: string;
  // TODO: Beyond MVP
  // isPrivate: boolean;
};

export type Post = {
  id: string;
  accountId: string;
  date: string;
  description?: string; // describes what's in the post e.g. "car in front of warehouse"
  caption: string;
  similarToFileId?: string;
  fileId?: string;
};

export type MediaFile = {
  id: string;
  postId?: string;
  placeId?: string;
  isOriginal: boolean;
  description?: string;
  takenAt?: string;
  similarToFileId?: string;
}

export type Place = {
  id: string;
  name?: string;
  line1: string;
  road: string;
  postcode: string;
  ownerId?: string;
};

export type Vehicle = {
  id: string;
  make: string;
  personId: string; // owner
  plate: string;
  colour: string;
  logbookIssued: string;
};

// TODO: beyond MVP
/* export type Company = {
    id: string;
    name: string;
    workers: [];
    // ownsPlacesIds: [];
}; */

export type CaseData = {
  people: Person[];
  accounts: Account[];
  posts: Post[];
  places: Place[];
  files: MediaFile[];
  vehicles: Vehicle[];
  startEvidence: MediaFile[];
  // notificatons for phone?
  answer: { leaderId: string; placeId: string }
};
