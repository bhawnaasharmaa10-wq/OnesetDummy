import React from 'react';
import { View, StyleSheet, TextInput } from 'react-native';

export function CommonInput({
  value,
  onChangeText,
  placeholder,
  style,
  keyboardType = 'default',
  secureTextEntry = false,
}) {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        style={[styles.input, style]}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 330,
    height: 70,
    justifyContent: 'center',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 2,
  },
  input: {
    fontSize: 16,
  },
});
