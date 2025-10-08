import React from 'react';
import { Image, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../UserFlow/HomeScreen';
import MyMatches from '../UserFlow/MyMatches';
import { AppImages, Colors } from '../res';

const Tab = createBottomTabNavigator();

export function BottomTab() {
    return (
        <Tab.Navigator
            tabBar={(props) => <CustomTabBar {...props} />}
            screenOptions={{ headerShown: false }}>
            <Tab.Screen name="Social" component={HomeScreen} />
            <Tab.Screen name="My Profile" component={MyMatches} />
        </Tab.Navigator>
    );
}

function CustomTabBar({ state, descriptors, navigation }) {
    return (
        <View style={styles.tabBarContainer}>
            {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const label = route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    if (!isFocused) {
                        navigation.navigate(route.name);
                    }
                };
                const iconSource = label === "Social" ? AppImages.aiteam : AppImages.mymatches;
                return (
                    <TouchableOpacity
                        key={label}
                        onPress={onPress}
                        style={[styles.tabItem, isFocused && styles.activeTab]}
                        activeOpacity={0.9}>
                        <Image
                            source={iconSource}
                            style={[styles.icon, { tintColor: isFocused ? Colors.secondary : Colors.darkgrey }]}
                        />
                        <Text style={[styles.label,
                        { color: isFocused ? Colors.secondary : Colors.darkgrey }]}>
                            {label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    tabBarContainer: {
        flexDirection: 'row',
        backgroundColor: Colors.secondary,
        marginBottom: 30,
        marginHorizontal: 10,
        height: 55,
        borderRadius: 50,
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    tabItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 45,
        borderRadius: 50,
    },
    activeTab: {
        backgroundColor: Colors.primary,
    },
    icon: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
    },
});
