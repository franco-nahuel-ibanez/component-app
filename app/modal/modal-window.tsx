import ThemedButton from "@/presentation/shared/ThemedButton";
import ThemedText from "@/presentation/shared/ThemedText";
import ThemedView from "@/presentation/shared/ThemedView";
import { router } from "expo-router";
import React from "react";

const ModalScreen = () => {
  return (
    <ThemedView className="justify-center items-center" bgColor="#A52182">
      <ThemedText type="h1">Hola soy un modal</ThemedText>

      <ThemedButton
        className="m-4"
        onPress={() => router.push("/modal/modal-window-2")}
      >
        Otro Modal
      </ThemedButton>

      <ThemedButton className="m-4" onPress={() => router.dismiss()}>
        Cerrar
      </ThemedButton>
    </ThemedView>
  );
};

export default ModalScreen;
