import React from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../redux/store";
import { setListMode, setGridMode } from "../redux/slices/display.slice";

export default function ListApp() {
  const dispatch = useDispatch();
  const mode = useSelector((state: RootState) => state.display.mode);
  const allState = useSelector((state) => state);
  console.log("👉 Redux state hiện tại:", allState);


  const numbers = [1, 2, 3, 4, 5, 6];

  return (
    <View style={styles.container}>
      {/* --- Chuyển chế độ hiển thị --- */}
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[styles.button, mode === "list" && styles.activeButton]}
          onPress={() => dispatch(setListMode())}
        >
          <Text
            style={[styles.buttonText, mode === "list" && styles.activeText]}
          >
            List mode
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, mode === "grid" && styles.activeButton]}
          onPress={() => dispatch(setGridMode())}
        >
          <Text
            style={[styles.buttonText, mode === "grid" && styles.activeText]}
          >
            Grid mode
          </Text>
        </TouchableOpacity>
      </View>

      {/* --- Danh sách số --- */}
      <FlatList
        key={mode}
        data={numbers}
        numColumns={mode === "grid" ? 2 : 1}
        renderItem={({ item }) => (
          <View
            style={[
              styles.item,
              mode === "grid" ? styles.gridItem : styles.listItem,
            ]}
          >
            <Text style={styles.itemText}>{item}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flex: 1,
  },
  toggleContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 16,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: "#eee",
    marginHorizontal: 8,
  },
  activeButton: {
    backgroundColor: "#007bff",
  },
  buttonText: {
    color: "#333",
    fontWeight: "500",
  },
  activeText: {
    color: "#fff",
  },
  item: {
    backgroundColor: "tomato",
    padding: 20,
    margin: 5,
    borderRadius: 10,
    alignItems: "center",
  },
  listItem: {
    width: "100%",
  },
  gridItem: {
    flex: 1,
  },
  itemText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});
