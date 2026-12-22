import type { Metadata } from "next";

import { UsersScreen } from "../../../modules/users";

export const metadata: Metadata = { title: "Users & Roles" };

export default function Page() {
  return <UsersScreen />;
}
