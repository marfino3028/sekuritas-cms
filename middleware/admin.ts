export default defineNuxtRouteMiddleware(() => {
  const authStore = useAuthStore()

  if (process.client) {
    authStore.initFromStorage()
  }

  if (!authStore.isAuthenticated) {
    return navigateTo('/login')
  }

  if (!authStore.user || !(STAFF_ROLES as readonly string[]).includes(authStore.user.role)) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden: Insufficient permissions'
    })
  }
})
