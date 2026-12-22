import type { Metadata } from "next";

import { ActivitiesScreen } from "../../../modules/activities";

export const metadata: Metadata = { title: "Activities" };

export default function Page() {
  return <ActivitiesScreen />;
}
