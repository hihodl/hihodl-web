/**
 * `/groups/<id>` is the path the backend names as the web's own for a group
 * (groups-splitwise-grade.md §6, `groupWebPath`). The thread lives under
 * Payments, so this only forwards there, keeping the host's prefix.
 */

import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { appPrefixFor } from "@/lib/app/paths";

export default async function GroupShortPath(props: { params: Promise<{ groupId: string }> }) {
 const params = await props.params;
 if (!/^[A-Za-z0-9_-]{1,64}$/.test(params.groupId)) notFound();
 redirect(`${appPrefixFor((await headers()).get("host"))}/payments/groups/${params.groupId}`);
}
