import { useGameStore } from "@/state/gameStore";
import { caseData } from "./caseData";
import { Account, Post, Place, Vehicle, MediaFile } from "./types";

// ==============================================================================================================
// Reverse image search
// ==============================================================================================================
export function reverseImageSearch (fileId: string): Post[] {

  // game state tracker 
  const game = useGameStore.getState();

  // add time to user count down timer
  game.addTime(15);

  // find the file
  const matchingFiles = caseData.files.filter(
    (file) => file.id === fileId || file.similarToFileId === fileId);

  // find all posts by fileId
  const posts = caseData.posts.filter(
    (post) => matchingFiles.find((file) => file.id === post.fileId)
  );

  // add posts to found items in game state
  posts.forEach((post) => game.find(post.id));

  return posts;
}

// ==============================================================================================================
// Accounts search
// ==============================================================================================================
export function accountSearch (username: string ): Account | null {
  
  // game state tracker
  const game = useGameStore.getState();

  // add time to user count down timer
  game.addTime(15);

  // find account - ignore spaces and capitals
  const search = username.trim().toLocaleLowerCase();
  const account = caseData.accounts.find (
    (a) => a.username.toLocaleLowerCase() === search
  );

  // return if nothing found
  if (!account) return null;

  // mark it if found
  game.find(account.id);

  return account;
}

// helperr: get all posts for account
export function getPosts(accountId?: string): Post[] {
  return caseData.posts.filter((p) => p.accountId === accountId);
}


// ==============================================================================================================
// Maps search
// ==============================================================================================================
export function mapsSearch (road: string): Place[] {

  // game state tracker
  const game = useGameStore.getState();

  // add time to user count down timer
  game.addTime(15);

  // find places from road name
  const places = caseData.places.filter(
    (p) => p.road === road
  );

  // add places to found items in game state
  places.forEach((place) => game.find(place.id));

  return places;
}

// ==============================================================================================================
// Vehicles search
// ==============================================================================================================
export function vehiclesSearch (plate: string): Vehicle | null {

  // game state tracker
  const game = useGameStore.getState();

  // add time to user count down timer
  game.addTime(15);

  // find vehicle by plate string
  const vehicle = caseData.vehicles.find(
    (v) => v.plate === plate
  );

  // if no vehicle, return nothing
  if (!vehicle) return null;

  // add to the list of found items in game state
  game.find(vehicle.id);

  return vehicle;
}


// ==============================================================================================================
// File search
// ==============================================================================================================
export function fileSearch (fileId: string): MediaFile | null {

  // game state tracker
  const game = useGameStore.getState();

  // add time to user count down timer
  game.addTime(15);

  // find file from fileId
  const file = caseData.files.find(
    (f) => f.id === fileId
  );

  // if no file, return nothing
  if (!file) return null;

  // add to game state list of found user items
  game.find(file.id);

  return file;
}

// ==============================================================================================================
// Property search
// ==============================================================================================================
export function propertySearch (address: string): Place[] {

  // game state tracker
  const game = useGameStore.getState();

  // add time to user count down timer
  game.addTime(15);

  const search = address.trim().toLocaleLowerCase();

  // find places wehere the first line or postcode matches 
  const places = caseData.places.filter(
    (place) => place.line1.toLocaleLowerCase().includes(search) || place.postcode.toLocaleLowerCase().includes(search));

  // add places to found items in game store
  places.forEach((place) => game.find(place.id));

  return places;
}