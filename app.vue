<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore()

// Try to restore auth on app load
onMounted(async () => {
  if (authStore.token) {
    try {
      await authStore.fetchMe()
    } catch (e: any) {
      // Hanya token yang ditolak server yang mengeluarkan pengguna; sambungan putus tidak.
      if (e?.response?.status === 401 || e?.response?.status === 403) authStore.logout()
    }
  }
})
</script>
