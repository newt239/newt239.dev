export default defineNuxtPlugin((nuxtApp) => {
  let isPopstate = false;

  window.addEventListener("popstate", () => {
    isPopstate = true;
  });

  // Nuxt 既定の scrollBehavior は新ページのデータ取得後に走り、それまで旧ページの位置で表示されるため、退場の完了時点で戻す
  nuxtApp.hook("page:transition:finish", () => {
    if (isPopstate || nuxtApp.$router.currentRoute.value.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  });

  nuxtApp.hook("page:finish", () => {
    isPopstate = false;
  });
});
