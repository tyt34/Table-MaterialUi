export const getVisiblePages = (
  currentPage: number,
  totalPages: number,
) => {
  const delta = 2
  const pages: number[] = []

  // Определяем границы диапазона
  let start = Math.max(currentPage - delta, 1)
  let end = Math.min(currentPage + delta, totalPages)

  // Если диапазон меньше 5 страниц, смещаем границы
  const desiredLength = Math.min(5, totalPages)
  const currentLength = end - start + 1

  if (currentLength < desiredLength) {
    const extra = desiredLength - currentLength
    // Сдвигаем влево
    start = Math.max(start - extra, 1)
    // Если после сдвига всё ещё меньше, сдвигаем вправо
    end = Math.min(start + desiredLength - 1, totalPages)
  }

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  return pages
}
