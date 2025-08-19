/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar, StyleSheet, useColorScheme, View , Text} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePage from './Allcomponents/HomePage';
import Wallet from './Allcomponents/Wallet';
import UserProfileScreen from './Allcomponents/Userprofile';
import LoginScreen from './Allcomponents/Login/Login';
import Landingpage from './Allcomponents/Landingpage';
import CurrencyConverter from './Allcomponents/CurrencyConverter';
import Addmoney from './Allcomponents/Addmoney';
import Paymoney from './Allcomponents/Paymoney';
import Success from './Allcomponents/Success';

const Stack = createNativeStackNavigator();

const linking = {
  prefixes: ['islamicbank://'],
  config: {
    screens: {
      Landingpage: {
        path: 'login-success',
      },
      Success:{
        path:"payment-success"
      }
      
      
    },
  },
};


function App() {

  return (
    <NavigationContainer linking={linking}>
       <Stack.Navigator initialRouteName="Wallet" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="HomePage" component={HomePage} />
        <Stack.Screen name="Wallet" component={Wallet} />
        <Stack.Screen name="Addmoney" component={Addmoney} />
        <Stack.Screen name="Paymoney" component={Paymoney} />
        <Stack.Screen name="userprofile" component={UserProfileScreen} />
        <Stack.Screen name="Loginscreen" component={LoginScreen} />
        <Stack.Screen name="Landingpage" component={Landingpage} />
        <Stack.Screen name="CurrencyConverter" component={CurrencyConverter} />
        <Stack.Screen name="Success" component={Success} />

       </Stack.Navigator>
    </NavigationContainer>
  );
}


export default App;
