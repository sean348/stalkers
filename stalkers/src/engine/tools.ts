import data from "../content/example_case.json"
import { useGameStore } from "@/state/gameStore";
import { caseData } from "./caseData";
import { Account, Post } from "./types";

// ==============================================================================================================
// EXAMPLE tool profile search
// ==============================================================================================================

export function profileSearch( username: string ): Account | null {
  
  // game state tracker
  const game = useGameStore.getState();

  game.addTime(15); // add time taken for user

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
export function getPosts(accountId: string): Post[] {
  return caseData.posts.filter((p) => p.accountId === accountId);
}
