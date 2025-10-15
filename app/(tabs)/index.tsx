import Counter from "@/components/Counter";
import Random from "@/components/Random";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ListApp from "@/components/ListApp";
import FavoriteUserList from "@/components/FavoriteUserList";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { FontAwesome5 } from "@expo/vector-icons";
import { Text } from "react-native";
import PositionForm from "@/components/PositionForm";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <FontAwesome5 name="home" size={80} color="#3182CE" />
        <Text style={styles.title}>Trang chủ</Text>
        <Text style={styles.subtitle}>
          Chào mừng bạn đến với ứng dụng quản lý!
        </Text>
        <Text style={styles.instructions}>
          Chọn một tab bên dưới để bắt đầu.
        </Text>
      </View>

      {/* <Counter /> */}
      {/* <Random /> */}
      {/* <ListApp /> */}
      {/* <FavoriteUserList /> */}
      {/* <LanguageSwitcher /> */}
      {/* <PositionForm /> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2D3748",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 18,
    color: "#4A5568",
    textAlign: "center",
    marginTop: 10,
  },
  instructions: {
    fontSize: 16,
    color: "#718096",
    textAlign: "center",
    marginTop: 40,
    fontStyle: "italic",
  },
});
