import ThemedButton from "@/presentation/shared/ThemedButton";
import ThemedText from "@/presentation/shared/ThemedText";
import ThemedView from "@/presentation/shared/ThemedView";
import { router } from "expo-router";
import React from "react";

const ModalScreen2 = () => {
  return (
    <ThemedView className="justify-center items-center" bgColor="#A52182">
      <ThemedText type="h1">Hola soy otro modal</ThemedText>

      <ThemedButton onPress={() => router.dismiss()}>Cerrar</ThemedButton>
    </ThemedView>
  );
};

export default ModalScreen2;
