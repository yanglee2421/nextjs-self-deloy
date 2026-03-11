import { DashboardLayout } from '@/components/layout/dashboard'
import { ErrorService } from '@/shared/error'
import { RouteHelper } from '@/shared/server'
import { NavigateService } from '@/shared/server/navigate'
import React from 'react'

const { cookieSessionService, userService } = RouteHelper.instance

export default async function AuthLayout(props: React.PropsWithChildren) {
  let userId

  try {
    ;({ user_id: userId } = await cookieSessionService.verifySession(true))
  } catch {
    NavigateService.navigateToLogin()
  }

  const users = await userService.read(userId)
  const user = ErrorService.atOneOrThrow(users, NavigateService.navigateToLogin)

  return <DashboardLayout user={user}>{props.children}</DashboardLayout>
}
