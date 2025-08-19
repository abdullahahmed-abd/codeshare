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
import CookieManager from "@react-native-cookies/cookies";

const Paymoney = () => {
  const [uuid, setUserId] = useState("b1194163-fcaa-4e21-b42e-af4a558424a0");
  const [amount, setAmount] = useState("");
  const [transactionType, setTransactionType] = useState("DEBIT");
  const [sourceWalletId, setSourceWalletId] = useState(
    "70068efb-3ac8-4a0b-9615-914ccd5d0e36"
  );
  const [targetWalletId, setTargetWalletId] = useState("XYZ");
  const [requestType, setRequestType] = useState("TRANSFER_MONEY");
  const [paymentUrl, setPaymentUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const backendUrl = "https://ad2c1292da23.ngrok-free.app";

  const getPaymentUrl = async () => {
    try {
      setLoading(true);

      // 🔹 Hit backend API
      const res = await fetch(`${backendUrl}/api/sunduk-service/wallet`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // cookies ke liye zaroori
        body: JSON.stringify({
          uuid,
          amount,
          transactionType,
          sourceWalletId,
          targetWalletId,
          requestType,
        }),
      });

      // 🔹 Step 1: Cookie try karo
      const cookies = await CookieManager.get(backendUrl);
      console.log("All cookies =>", cookies);

      if (cookies?.stripe_checkout_url?.value) {
        console.log(
          "Checkout URL from Cookie =>",
          cookies.stripe_checkout_url.value
        );
        setPaymentUrl(cookies.stripe_checkout_url.value);
        return;
      }

      // 🔹 Step 2: Agar cookie nahi mili to JSON response me dekho
      const data = await res.json();
      if (data.checkoutUrl) {
        console.log("Checkout URL from JSON =>", data.checkoutUrl);
        setPaymentUrl(data.checkoutUrl);
      } else {
        Alert.alert("Error", "Checkout URL not found in cookie or response");
      }
    } catch (error) {
      console.error("Error in getPaymentUrl:", error);
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  //  Agar URL mil gaya to WebView me open karo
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
        <Button title="Pay money" onPress={getPaymentUrl} />
      )}
    </View>
  );
};

export default Paymoney;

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
