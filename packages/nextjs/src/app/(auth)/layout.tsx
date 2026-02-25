import { redirect } from "next/navigation";
import { getJwtFromCookie, verifyJwt } from "@/shared/server/jwt";
import { DashboardLayout } from "@/components/layout/dashboard";

export default async function GuestLayout(props: React.PropsWithChildren) {
  let jwt: null | string = null;

  try {
    jwt = await getJwtFromCookie();
    await verifyJwt(jwt);
  } catch (error) {
    console.error(error);

    jwt = null;
  }

  if (typeof jwt !== "string") {
    //Redirect can not be catched
    redirect("/login");
  }

  return <DashboardLayout>{props.children}</DashboardLayout>;
}
