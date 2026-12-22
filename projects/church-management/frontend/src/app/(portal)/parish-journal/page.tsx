import type { Metadata } from "next";

import { ParishJournalScreen } from "../../../modules/parish_journal";

export const metadata: Metadata = { title: "Parish Journal" };

export default function Page() {
  return <ParishJournalScreen />;
}
