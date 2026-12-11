import type { Metadata } from "next";
import { SuggestionList } from "./suggestion-list";
import { SuggestionsBanner } from "./suggestions-banner";

export const metadata: Metadata = { title: "What to make" };

export default function SuggestionsPage() {
  return (
    <>
      <SuggestionsBanner />
      <SuggestionList />
    </>
  );
}
