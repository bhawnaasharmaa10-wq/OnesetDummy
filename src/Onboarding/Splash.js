import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../res';

export function Splash() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Social</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: Colors.primary,
    fontSize: 54,
    fontFamily: 'Times New Roman',
  },
});
