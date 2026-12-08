import { typeColor, typeLabel } from "@/theme";
import * as S from "./style";

const TypeBadge = ({ type }) => {
  return (
    <S.Badge $color={typeColor[type]}>
      <S.Label>{typeLabel[type]}</S.Label>
    </S.Badge>
  );
};

export default TypeBadge;
