import { useState } from "react";
import { StyleSheet, View, FlatList, Button } from "react-native";
import GoalItem from "./components/GoalItem";
import GoalInput from "./components/GoalInput";
import { StatusBar } from "expo-status-bar";
export default function App() {
  const [goals, setGoals] = useState([]);
  const [modalIsVisible, setModalIsVisible] = useState(false);

  function startAddGoalHandler() {
    setModalIsVisible(true);
  }
  function closeModalHandler() {
    setModalIsVisible(false);
  }

  function addGoaldHandler(nexGoal) {
    setGoals((prev) => [
      ...prev,
      { id: Math.random().toFixed(5).toString(), goal: nexGoal },
    ]);
    setModalIsVisible(false);
  }
  function removeGoalHandler(idx) {
    setGoals((prev) => prev.filter((g) => g.id !== idx));
  }
  return (
    <>
      <StatusBar style="dark" />
      <View style={styles.appContainer}>
        <Button
          title="Add New Goal"
          color="#5e08cc"
          onPress={startAddGoalHandler}
        />
        {modalIsVisible && (
          <GoalInput
            onAddGoal={addGoaldHandler}
            onCloseModal={closeModalHandler}
          />
        )}
        <View style={styles.goalsContainer}>
          <FlatList
            alwaysBounceVertical={false}
            data={goals}
            renderItem={(itemData) => (
              <GoalItem itemData={itemData} onDeleteItem={removeGoalHandler} />
            )}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    paddingTop: 50,
    paddingHorizontal: 16,
    flex: 1,
    backgroundColor: "#DDDAD0",
  },

  goalsContainer: {
    flex: 6,
  },
});
