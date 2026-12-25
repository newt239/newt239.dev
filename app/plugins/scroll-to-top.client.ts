export default defineNuxtPlugin((nuxtApp) => {
  let isPopstate = false;
  let restoresScroll = false;

  window.addEventListener(
    "popstate",
    () => {
      isPopstate = true;
    },
    { capture: true }
  );

  nuxtApp.$router.afterEach(() => {
    restoresScroll = isPopstate;
    isPopstate = false;
  });

  nuxtApp.hook("page:transition:finish", () => {
    if (restoresScroll || nuxtApp.$router.currentRoute.value.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  });
});
