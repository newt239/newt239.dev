export default defineNuxtPlugin((nuxtApp) => {
  let isPopstate = false;

  window.addEventListener("popstate", () => {
    isPopstate = true;
  });

  nuxtApp.hook("page:transition:finish", () => {
    if (isPopstate || nuxtApp.$router.currentRoute.value.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  });

  nuxtApp.hook("page:finish", () => {
    isPopstate = false;
  });
});
