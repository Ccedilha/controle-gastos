export const CATEGORIAS = [
  { id: "alimentacao", label: "Alimentação", emoji: "🍽️", cor: "#f97316" },
  { id: "transporte",  label: "Transporte",  emoji: "🚌", cor: "#3b82f6" },
  { id: "lazer",       label: "Lazer",       emoji: "🎮", cor: "#a855f7" },
  { id: "saude",       label: "Saúde",       emoji: "💊", cor: "#22c55e" },
  { id: "educacao",    label: "Educação",    emoji: "📚", cor: "#eab308" },
  { id: "casa",        label: "Casa",        emoji: "🏠", cor: "#ec4899" },
  { id: "outros",      label: "Outros",      emoji: "📦", cor: "#6b7280" },
]

export const getCat = (id) =>
  CATEGORIAS.find((c) => c.id === id) || CATEGORIAS[6]