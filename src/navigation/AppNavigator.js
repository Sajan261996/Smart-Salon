import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Splash from '../pages/Splash';
import Login from '../pages/Login';
import Location from '../pages/Location';
import ServiceType from '../pages/ServiceType';
import Home from '../pages/Home';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const isAuthenticated = false; // STUB ONLY

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <>
          <Stack.Screen name="Splash" component={Splash} />
          <Stack.Screen name="Login" component={Login} />
        </>
      ) : (
        <>
          <Stack.Screen name="Location" component={Location} />
          <Stack.Screen name="ServiceType" component={ServiceType} />
          <Stack.Screen name="Home" component={Home} />
        </>
      )}
    </Stack.Navigator>
  );
}
