export function scrollToSection(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;

  const headerOffset = 76;
  const elementTop = target.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = Math.max(0, elementTop - headerOffset);

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  });
}

