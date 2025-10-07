import React from "react";
import styled from "styled-components/native";

interface BotaoProps {
  texto: string;
  aoPressionar: () => void;
}

const Botao = styled.TouchableOpacity`
  background-color: #2563eb;
  padding: 14px 20px;
  border-radius: 8px;
`;

const TextoBotao = styled.Text`
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
  text-align: center;
`;

const BotaoSimples: React.FC<BotaoProps> = ({ texto, aoPressionar }) => {
  return (
    <Botao onPress={aoPressionar} activeOpacity={0.8}>
      <TextoBotao>{texto}</TextoBotao>
    </Botao>
  );
};

export default BotaoSimples;
