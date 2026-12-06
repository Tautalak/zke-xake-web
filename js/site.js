// Small site-wide behaviour: header shadow on scroll and its height for sticky offsets.
const head = document.querySelector(".masthead");
if (head) {
  const set = () => document.documentElement.style.setProperty("--head-h", head.offsetHeight + "px");
  const onScroll = () => head.classList.toggle("scrolled", scrollY > 8);
  set();
  onScroll();
  addEventListener("resize", set);
  head.addEventListener("transitionend", set);
  addEventListener("scroll", onScroll, { passive: true });
}
