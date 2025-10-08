import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Profile from '../Drawer/Profile';
import Setting from '../Drawer/Setting';

const Drawer = createDrawerNavigator();

const DrawerStack = () => {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
            }}>
            <Drawer.Screen name="Profile" component={Profile} />
            <Drawer.Screen name="Setting" component={Setting} />
        </Drawer.Navigator>
    );
};

export default DrawerStack;