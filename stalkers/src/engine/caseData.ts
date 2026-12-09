import allPeople from "@/content/people.json"
import allAccounts from "@/content/accounts.json"
import allPosts from "@/content/posts.json"
import allFiles from "@/content/files.json"
import allPlaces from "@/content/places.json"
import allVehicles from "@/content/vehicles.json"

import exampleCase from "@/content/example_case.json"

import {
  CaseData,
  Person,
  Account,
  Post,
  MediaFile,
  Place,
  Vehicle
} from "./types"

// Take the items from the list in the case
function take<T extends { id: string }>(all: T[], ids: string[]): T[] {
  return all.filter((item) => ids.includes(item.id));
}

export const caseData: CaseData = {
  people: take(allPeople as Person[], exampleCase.people),
  accounts: take(allAccounts as Account[], exampleCase.accounts),
  posts: take(allPosts as Post[], exampleCase.posts),
  files: take(allFiles as MediaFile[], exampleCase.files),
  places: take(allPlaces as Place[], exampleCase.places),
  vehicles: take(allVehicles as Vehicle[], exampleCase.vehicles),
  startEvidence: take(allFiles as MediaFile[], exampleCase.startEvidence),
  
  answer: exampleCase.answer,
};
