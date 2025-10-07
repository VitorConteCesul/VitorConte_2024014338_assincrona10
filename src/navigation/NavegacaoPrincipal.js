import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TelaInicio from "../telas/Inicio/TelaInicio";

const Stack = createNativeStackNavigator();

export function NavegacaoPrincipal() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Inicio" component={TelaInicio} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}