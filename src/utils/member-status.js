export const STATUS_OPTIONS = [
  { value: "caught", label: "Capturado" },
  { value: "wanted", label: "Quero capturar" },
];

export function getStatusLabel(status) {
  const option = STATUS_OPTIONS.find((item) => item.value === status);
  return option ? option.label : status;
}
