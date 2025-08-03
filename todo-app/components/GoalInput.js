import {
  Button,
  Modal,
  StyleSheet,
  TextInput,
  View,
  Image,
} from "react-native";
import { useState } from "react";

export default function GoalInput({ onAddGoal, onCloseModal }) {
  const [enteredGoalText, setEnteredGoalText] = useState("");
  function goalInputHandler(enteredText) {
    setEnteredGoalText(enteredText);
  }
  function handlePress() {
    onAddGoal(enteredGoalText);
    setEnteredGoalText("");
  }

  return (
    <Modal animationType="slide">
      <View style={styles.inputContainer}>
        <Image
          source={require("../assets/images/goal.png")}
          style={styles.image}
        />
        <TextInput
          placeholder="Your course goal!"
          style={styles.textInput}
          onChangeText={goalInputHandler}
          value={enteredGoalText}
        />
        <View style={styles.btnsContainer}>
          <View style={styles.button}>
            <Button title="Add Goal" onPress={handlePress} color="#7A7A73" />
          </View>
          <View style={styles.button}>
            <Button title="Cancel" onPress={onCloseModal} color="#f31282" />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    // flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    padding: 16,
    backgroundColor: "#311b6b",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#e4d0ff",
    backgroundColor: "#e4d0ff",
    width: "100%",
    padding: 16,
    borderRadius: 6,
  },
  btnsContainer: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: "2",
    justifyContent: "center",
  },
  button: {
    width: 100,
    // borderColor: "red",
    // borderWidth: 1,
  },
  image: {
    width: 100,
    height: 100,
    margin: 20,
  },
});
