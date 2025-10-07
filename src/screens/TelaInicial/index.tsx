import React from "react";
import { Alert } from "react-native";
import { Container, Titulo, Subtitulo } from "./styles";
import Button from "../../components/Button";

const TelaInicial: React.FC = () => {
  return (
    <Container>
      <Titulo>Hello, World!</Titulo>
      <Subtitulo>Você está em um ambiente de homologação</Subtitulo>

      <Button
        texto="Clique aqui"
        aoPressionar={() => Alert.alert("Botão pressionado!")}
      />
    </Container>
  );
};

export default TelaInicial;
