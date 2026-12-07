// Status de um Pokémon do time. O valor salvo fica em inglês e o texto da tela em português.
export const STATUS_OPTIONS = [
  { value: "caught", label: "Capturado" },
  { value: "wanted", label: "Quero capturar" },
];

// Texto em português de um status (ex: "caught" vira "Capturado")
export function getStatusLabel(status) {
  const option = STATUS_OPTIONS.find((item) => item.value === status);
  return option ? option.label : status;
}
