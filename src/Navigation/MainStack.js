import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Splash } from '../Onboarding/Splash';
import { Login } from '../Onboarding/Login';
import HomeScreen from '../UserFlow/HomeScreen';
import { BottomTab } from './BottomTab';
import DrawerStack from './DrawerStack';
import Notifications from '../UserFlow/Notifications';

const Stack = createNativeStackNavigator();

export function MainStack() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {showSplash ? (
        <Stack.Screen name="Splash" component={Splash} />
      ) : (
        <>
          <Stack.Screen
            name="BottomTabs"
            component={BottomTab}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="DrawerStack" component={DrawerStack} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Notifications" component={Notifications} />
          <Stack.Screen name="Home" component={HomeScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
