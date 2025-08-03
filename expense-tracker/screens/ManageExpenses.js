import { useNavigation, useRoute } from "@react-navigation/native";
import { useLayoutEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import IconButton from "../components/UI/IconButton";
import { GlobalStyles } from "../constants/styles";
import { useExpenses } from "../store/expenses-context";
import ExpenseForm from "../components/ManageExpense/ExpenseForm";
import {
  updateExpense as firebaseUpdate,
  addExpense as firebaseAdd,
  deleteExpense as firebaseDelete,
} from "../util/http";
import LoadingOverlay from "../components/UI/LoadingOverlay";
import ErrorOverlay from "../components/UI/ErrorOverlay";

export default function ManageExpenses() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(false);
  const route = useRoute();
  const navigation = useNavigation();
  const { deleteExpense, addExpense, updateExpense, expenses } = useExpenses();
  const expenseId = route.params?.expenseId;
  const isEditing = !!expenseId;
  useLayoutEffect(() => {
    navigation.setOptions({
      title: isEditing ? "Edit Expense" : "Add Expense",
    });
  }, [isEditing, navigation]);
  async function deleteExpenseHandler() {
    deleteExpense(expenseId);
    setIsSubmitting(true);
    try {
      await firebaseDelete(expenseId);
      navigation.goBack();
    } catch (err) {
      setError("Could not delete the item - Please try again later");
    }
    setIsSubmitting(false);
    navigation.goBack();
  }
  function cancelHandler() {
    navigation.goBack();
  }
  const selectedExpense = expenses.find((ex) => ex.id === expenseId);
  async function confirmHandler(data) {
    setIsSubmitting(true);
    if (isEditing) {
      updateExpense({ id: expenseId, data });
      try {
        await firebaseUpdate(expenseId, data);
        navigation.goBack();
      } catch (err) {
        setError("Could not update the item - Please try again later");
      }
    } else {
      try {
        let id = await firebaseAdd(data);
        addExpense({ id, ...data });
        navigation.goBack();
      } catch (err) {
        setError("Could not add the item - Please try again later");
      }
    }
    setIsSubmitting(false);
  }
  function errorHandler() {
    setError(null);
  }
  if (error) return <ErrorOverlay message={error} onConfirm={errorHandler} />;
  if (isSubmitting) return <LoadingOverlay />;
  return (
    <View style={styles.container}>
      <ExpenseForm
        onCancel={cancelHandler}
        onSubmit={confirmHandler}
        submitButtonLabel={isEditing ? "Edit" : "Add"}
        defaultValues={selectedExpense}
      />

      {isEditing && (
        <View style={styles.deleteContainer}>
          <IconButton
            icon="delete"
            color={GlobalStyles.colors.error500}
            size={36}
            onPress={deleteExpenseHandler}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: GlobalStyles.colors.primary800,
  },
  deleteContainer: {
    marginTop: 16,
    paddingTop: 8,
    borderTopWidth: 2,
    borderColor: GlobalStyles.colors.primary200,
    alignItems: "center",
  },
});
