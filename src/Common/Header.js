import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Colors, AppImages } from '../res';
import { useNavigation } from '@react-navigation/native';
import { DrawerActions } from '@react-navigation/native';

const Header = ({ title }) => {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
                    <Image source={AppImages.drawer} style={{ width: 78, height: 35 }} />
                </TouchableOpacity>
                <Text style={styles.title}>{title}</Text>

                <View style={{ flexDirection: 'row', gap: 15 }}>
                    <TouchableOpacity>
                        <Image source={AppImages.help} style={{ width: 25, height: 25 }} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
                        <Image source={AppImages.notifications} style={{ width: 25, height: 25 }} />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default Header;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
    },
    title: {
        color: Colors.secondary,
        fontSize: 20,
        fontWeight: '600',
    },
});
