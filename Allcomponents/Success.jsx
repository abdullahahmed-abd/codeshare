import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet, Alert } from "react-native";
import api from "../service/api";; // <-- yahi file jo tumne banayi

const Success = ({ route }) => {
  const { uuid } = route.params; // Login ke baad ya PayMoney ke baad bhejna hoga
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const res = await api.post("/wallet", {
          requestType: "LATEST_TRANSACTION",
        });
        console.log("Latest Transaction Response =>", res.data);
        setTransaction(res.data);
      } catch (err) {
        console.error("Error fetching transaction:", err);
        Alert.alert("Error", "Failed to fetch latest transaction");
      } finally {
        setLoading(false);
      }
    };

    fetchTransaction();
  }, [uuid]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transaction Status</Text>
      <Text style={styles.text}>Status: {transaction?.status}</Text>
      <Text style={styles.text}>Message: {transaction?.message}</Text>

      {/* Agar backend se aur details aati hain to unko bhi show kar do */}
      {transaction?.amount && (
        <Text style={styles.text}>Amount: {transaction.amount}</Text>
      )}
      {transaction?.transactionId && (
        <Text style={styles.text}>Transaction ID: {transaction.transactionId}</Text>
      )}
    </View>
  );
};

export default Success;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15, color: "black" },
  text: { fontSize: 16, marginBottom: 10, color: "black" },
});
