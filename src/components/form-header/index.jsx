import * as S from "./style";

const FormHeader = ({ image, color, title, subtitle }) => {
  return (
    <S.Container>
      <S.Glow $color={color}>
        <S.Picture source={image} resizeMode="contain" />
      </S.Glow>
      <S.Title>{title}</S.Title>
      <S.Subtitle>{subtitle}</S.Subtitle>
    </S.Container>
  );
};

export default FormHeader;
