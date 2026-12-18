<template>
  <div class="min-h-screen flex flex-col bg-white text-slate-800">
    <Navbar />

    <main class="flex-1">
      <RouterView />
    </main>

    <Footer />
    <BookingModal />
    <LightboxModal />

    <!-- Global Toast Notification -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="translate-y-4 opacity-0"
        enter-to-class="translate-y-0 opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="translate-y-0 opacity-100"
        leave-to-class="translate-y-4 opacity-0"
      >
        <div
          v-if="store.toast.show"
          class="fixed bottom-5 right-5 z-50 max-w-sm bg-[#0B3B68] text-white px-5 py-3.5 rounded-2xl shadow-xl border border-white/10 text-sm font-semibold flex items-center gap-2.5"
        >
          <span class="w-2.5 h-2.5 rounded-full bg-[#F7C948] shrink-0" />
          <span>{{ store.toast.message }}</span>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import BookingModal from './components/BookingModal.vue'
import LightboxModal from './components/LightboxModal.vue'
import { store, initStoreData } from './services/tripnusaStore'

onMounted(() => {
  initStoreData()
})
</script>
