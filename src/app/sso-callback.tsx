import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { AuthenticateWithRedirectCallback } from "@clerk/react";

export default function SSOCallback() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#6C4EF5" />
      <AuthenticateWithRedirectCallback
        signInForceRedirectUrl="/"
        signUpForceRedirectUrl="/"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
});
