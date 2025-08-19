import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from "react-native";
import { WebView } from "react-native-webview";

const Addmoney = () => {
  const [uuid, setUserId] = useState("b1194163-fcaa-4e21-b42e-af4a558424a0"  );
  const [amount, setAmount] = useState("");
  const [transactionType, setTransactionType] = useState("CREDIT"); // default
  const [sourceWalletId, setSourceWalletId] = useState("XYZ");
  const [targetWalletId, setTargetWalletId] = useState("70068efb-3ac8-4a0b-9615-914ccd5d0e36");
  const [requestType, setRequestType] = useState("TRANSFER_MONEY");
  const [paymentUrl, setPaymentUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const getPaymentUrl = async () => {
    try {
      setLoading(true);

      // Backend ko POST karo with user inputs
      const response = await fetch(
        "https://ad2c1292da23.ngrok-free.app/api/sunduk-service/wallet",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            uuid,
            amount,
            transactionType,
            sourceWalletId,
            targetWalletId,
            requestType,
          }),
        }
      );

      //  Backend ne jo CheckOutUrl header me bheja use nikaalo
      const checkoutUrl = response.headers.get("CheckOutUrl");
      console.log("Checkout URL from header =>", checkoutUrl);

      if (checkoutUrl) {
        setPaymentUrl(checkoutUrl);
      } else {
        Alert.alert("Error", "Checkout URL header me nahi mili ");
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  // Agar URL mil gaya to WebView load karo
  if (paymentUrl) {
    return (
      <WebView
        source={{ uri: paymentUrl }}
        startInLoadingState={true}
        renderLoading={() => (
          <ActivityIndicator size="large" style={styles.loader} />
        )}
      />
    );
  }

  // Input form + button
  return (
    <View style={styles.container}>
      <Text>User ID:</Text>
      <TextInput
        style={styles.input}
        value={uuid}
        onChangeText={setUserId}
        placeholder="Enter User ID"
      />

      <Text>Amount:</Text>
      <TextInput
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
        placeholder="Enter Amount"
        keyboardType="numeric"
      />

      <Text>Transaction Type (CREDIT / DEBIT):</Text>
      <TextInput
        style={styles.input}
        value={transactionType}
        onChangeText={setTransactionType}
        placeholder="CREDIT or DEBIT"
      />

      <Text>Source Wallet ID:</Text>
      <TextInput
        style={styles.input}
        value={sourceWalletId}
        onChangeText={setSourceWalletId}
        placeholder="Enter Source Wallet ID"
      />

      <Text>Target Wallet ID:</Text>
      <TextInput
        style={styles.input}
        value={targetWalletId}
        onChangeText={setTargetWalletId}
        placeholder="Enter Target Wallet ID"
      />

      <Text>Request Type:</Text>
      <TextInput
        style={styles.input}
        value={requestType}
        onChangeText={setRequestType}
        placeholder="TRANSFER_MONEY"
      />

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button title="Add money" onPress={getPaymentUrl} />
      )}
    </View>
  );
};

export default Addmoney;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    color: "black",
  },
  loader: { flex: 1, justifyContent: "center" },
});
